"""Postgres state for the private four-line Vercel voice pilot only."""

import copy
import json
import os
import time
from contextlib import contextmanager, nullcontext
from contextvars import ContextVar
from dataclasses import asdict

import psycopg
from cryptography.fernet import Fernet
from fastapi import HTTPException

_request = ContextVar("voice_request", default=None)
_active = ContextVar("voice_db", default=None)
_line = ContextVar("voice_connection", default=None)


@contextmanager
def request_scope():
    token = _request.set({})
    try:
        yield
    finally:
        _request.reset(token)


def seal(value):
    return (
        Fernet(os.environ["ESITAI_VOICE_KEY"])
        .encrypt(json.dumps(value, ensure_ascii=False).encode())
        .decode()
    )


def unseal(ciphertext):
    return json.loads(Fernet(os.environ["ESITAI_VOICE_KEY"]).decrypt(ciphertext))


class Row(dict):
    # Existing channel code reads both named fields and single-column results.
    def __getitem__(self, key):
        if isinstance(key, int):
            return tuple(self.values())[key]
        return super().__getitem__(key)


def rows(cursor):
    fields = [field.name for field in cursor.description or ()]
    return lambda values: Row(zip(fields, values))


class Database:
    def __init__(self, connection):
        self.connection = connection
        self.registry = None

    def execute(self, sql, params=()):
        # Channel statements are static. Only the values go to the DB driver.
        if sql.startswith("insert or ignore into "):
            sql = sql.replace("insert or ignore into ", "insert into ", 1)
            sql += " on conflict do nothing"
        return self.connection.execute(
            sql.replace("%", "%%").replace("?", "%s"), params
        )


@contextmanager
def call_connection():
    """One TLS connection per webhook, separate transactions around provider I/O."""
    with psycopg.connect(
        os.environ["ESITAI_VOICE_DSN"],
        autocommit=True,
        prepare_threshold=None,
        connect_timeout=4,
        row_factory=rows,
    ) as conn:
        token = _line.set(conn)
        try:
            yield conn
        finally:
            _line.reset(token)


@contextmanager
def connect():
    conn = _line.get()
    scope = call_connection() if conn is None else nullcontext(conn)
    with scope as conn, conn.transaction():
        conn.execute(
            "set local search_path = pg_catalog, esitai_voice;"
            "set local statement_timeout = '3500ms';"
            "set local lock_timeout = '2500ms'"
        )
        yield conn


@contextmanager
def transaction():
    with connect() as conn:
        # Equivalent to the pilot's BEGIN IMMEDIATE, across concurrent instances.
        # No provider calls are made inside these short critical sections.
        conn.execute("select pg_advisory_xact_lock(42968013)")
        db = Database(conn)
        token = _active.set(db)
        try:
            db.execute("delete from callbacks where expires < now()")
            db.execute("delete from conversations where expires < now()")
            db.execute(
                "delete from trial_turns where expires <= ?", (int(time.time()),)
            )
            db.execute(
                "delete from jobs where created < ?", (int(time.time()) - 86400,)
            )
            yield db
        finally:
            _active.reset(token)


def registry():
    cache = _request.get()
    db = _active.get()
    if db is None and cache is not None and "registry" in cache:
        return cache["registry"]
    if db is None:
        with transaction():
            return registry()
    if db.registry is not None:
        return db.registry
    record = db.execute("select sealed from registry where id=1").fetchone()
    if not record:
        raise HTTPException(503)
    value = unseal(record[0])
    db.registry = value
    if cache is not None:
        cache["registry"] = value
    return value


@contextmanager
def conversation(engine, sid, pilot, tutor_cls):
    """Restore one call on any instance. No raw transcript, PIN or Future is saved."""
    from asistan.telefon_asistani import Arama

    phone = copy.copy(engine)
    phone.aramalar = {}
    owner = pilot["owner"]
    with connect() as conn:
        conn.execute("select pg_advisory_xact_lock(hashtextextended(%s, 912))", (sid,))
        stored = conn.execute(
            "select sealed from conversations where sid=%s and owner=%s and expires>now()",
            (sid, owner),
        ).fetchone()
        if stored:
            state = unseal(stored[0])
            call = Arama(**state["call"])
            call.tutor = tutor_cls(pilot)
            for field, value in state["tutor"].items():
                setattr(call.tutor, field, value)
            phone.aramalar[sid] = call
        yield phone
        call = phone.aramalar.get(sid)
        if not call:
            conn.execute(
                "delete from conversations where sid=%s and owner=%s", (sid, owner)
            )
            return
        data = asdict(call)
        data.pop("gecmis", None)
        tutor = {
            field: getattr(call.tutor, field)
            for field in ("code", "last", "rest", "homework", "homework_hint", "asking")
        }
        conn.execute(
            """insert into conversations (sid,owner,sealed) values (%s,%s,%s)
            on conflict (sid) do update set sealed=excluded.sealed
            where conversations.owner=excluded.owner""",
            (sid, owner, seal({"call": data, "tutor": tutor})),
        )
