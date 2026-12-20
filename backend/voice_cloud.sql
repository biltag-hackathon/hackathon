-- Apply only to the dedicated voice pilot database as its administrator.
begin;
create schema if not exists esitai_voice;
revoke all on schema esitai_voice from public, anon, authenticated;
set local search_path = esitai_voice, pg_catalog;
create table if not exists registry(id integer primary key check(id=1), sealed text not null);
create table if not exists jobs(
  id text primary key, owner text not null, kind text not null check(kind='call'),
  due bigint, topic text, state text, sim integer, body text, remote text, created bigint not null
);
create table if not exists trial_turns(
  job text primary key references jobs(id) on delete cascade,
  token_hash text unique not null, step text not null, turn integer not null, expires bigint not null
);
create table if not exists blocked(owner text, kind text, primary key(owner,kind));
create table if not exists callbacks(
  key text primary key, response text not null,
  expires timestamptz not null default now() + interval '15 minutes'
);
create table if not exists conversations(
  sid text primary key, owner text not null, sealed text not null,
  expires timestamptz not null default now() + interval '11 minutes'
);
create table if not exists events(
  owner text, id text, created bigint, record text,
  rowid bigint generated always as identity, primary key(owner,id)
);
revoke all on all tables in schema esitai_voice from public, anon, authenticated;
grant usage on schema esitai_voice to esitai_voice_app;
grant select on registry to esitai_voice_app;
grant select,insert,update,delete on jobs,trial_turns,callbacks,conversations to esitai_voice_app;
grant select,insert on blocked,events to esitai_voice_app;
grant usage on all sequences in schema esitai_voice to esitai_voice_app;
commit;
