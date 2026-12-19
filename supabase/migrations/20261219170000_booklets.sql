-- Paper-only learners need neither an auth account nor a phone number.
create table public.paper_learners (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.classrooms(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 32),
  unique(room_id,nickname),
  unique(room_id,id)
);
create table public.booklets (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.classrooms(id) on delete cascade,
  student_id uuid,
  paper_id uuid,
  check (num_nonnulls(student_id,paper_id)=1),
  foreign key(room_id,student_id) references public.class_members(classroom_id,student_id) on delete cascade,
  foreign key(room_id,paper_id) references public.paper_learners(room_id,id) on delete cascade,
  week_no integer not null check (week_no>0),
  topics text[] not null,
  approved_at timestamptz not null default now(),
  answers integer[],
  verified_at timestamptz
);
create unique index booklet_week on public.booklets(room_id,coalesce(student_id,paper_id),week_no);
create index student_booklets on public.booklets(student_id,verified_at);
alter table public.paper_learners enable row level security;
alter table public.booklets enable row level security;
revoke all on public.paper_learners,public.booklets from public,anon,authenticated;

create function public.book_record(b public.booklets) returns jsonb
language sql stable set search_path='' as $$
  select jsonb_build_object('id',b.id,'week',b.week_no,'topics',b.topics,'answers',b.answers,
    'time',floor(extract(epoch from b.verified_at)*1000))
$$;
revoke all on function public.book_record(public.booklets) from public,anon,authenticated;

create function public.my_booklets(expected_user uuid) returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
  if auth.uid() is null or expected_user is distinct from auth.uid() then raise insufficient_privilege; end if;
  return (select coalesce(jsonb_agg(public.book_record(b) order by verified_at),'[]')
    from public.booklets b where student_id=auth.uid() and verified_at is not null);
end;
$$;

create function public.book_desk(expected_user uuid, room uuid, operation text default 'read',
  learner uuid default null, nickname text default null, week integer default null,
  focus text[] default null, book uuid default null, choices integer[] default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  previous public.booklets;
  student uuid;
  paper uuid;
  skills text[] := array['parts','factor','division','equal','simplify','compare'];
begin
  if auth.uid() is null or auth.uid() is distinct from expected_user or operation is null
      or operation not in ('read','add','approve','verify') then raise insufficient_privilege; end if;
  perform 1 from public.classrooms c where c.id=room and c.teacher_id=auth.uid() for update;
  if not found then raise insufficient_privilege; end if;
  if operation='add' then
    insert into public.paper_learners(room_id,nickname) values(room,btrim(nickname))
      on conflict do nothing;
  elsif operation in ('approve','verify') then
    select student_id into student from public.class_members where classroom_id=room and student_id=learner;
    select id into paper from public.paper_learners where room_id=room and id=learner;
    if num_nonnulls(student,paper)<>1 then raise insufficient_privilege; end if;
    select * into previous from public.booklets where room_id=room and coalesce(student_id,paper_id)=learner
      order by week_no desc limit 1;
    if operation='approve' then
      if week is distinct from coalesce(previous.week_no,0)+1
        or (previous.id is not null and previous.verified_at is null)
        or array_ndims(focus) is distinct from 1 or cardinality(focus)<>3 or not focus <@ skills
        or (select count(distinct v) from unnest(focus) v)<>3 then raise exception 'invalid_draft'; end if;
      insert into public.booklets(room_id,student_id,paper_id,week_no,topics) values(room,student,paper,week,focus);
    else
      -- -1 explicitly means unanswered. Unknown scans must be resolved by the teacher.
      if previous.id is null or previous.id is distinct from book or previous.verified_at is not null
        or array_ndims(choices) is distinct from 1 or cardinality(choices)<>6
        or not choices <@ array[-1,0,1,2] or array_position(choices,null) is not null then
        raise exception 'invalid_review'; end if;
      update public.booklets set answers=choices, verified_at=clock_timestamp() where id=book;
    end if;
  end if;
  return (with roster as (
    select p.id,p.display_name as name,false as paper_only,coalesce(s.reviewed,s.snapshot) as marks
      from public.class_members m join public.profiles p on p.id=m.student_id
      left join public.skill_maps s on s.classroom_id=m.classroom_id and s.student_id=m.student_id
      where m.classroom_id=room
    union all select l.id,l.nickname,true,null from public.paper_learners l where l.room_id=room
  )
  select coalesce(jsonb_agg(jsonb_build_object('id',r.id,'name',r.name,'paper',r.paper_only,'marks',r.marks,
    'books',(select coalesce(jsonb_agg(public.book_record(b) order by b.week_no),'[]') from public.booklets b
      where b.room_id=room and coalesce(b.student_id,b.paper_id)=r.id)) order by r.name,r.id),'[]')
    from roster r);
end;
$$;
revoke all on function public.book_desk(uuid,uuid,text,uuid,text,integer,text[],uuid,integer[]),public.my_booklets(uuid) from public,anon;
grant execute on function public.book_desk(uuid,uuid,text,uuid,text,integer,text[],uuid,integer[]),public.my_booklets(uuid) to authenticated;
