-- Independent, revocable snapshot. Sharing a plan or skill map does not opt in.
create table public.radar_shares (
  student_id uuid primary key,
  room_id uuid not null,
  foreign key(room_id,student_id) references public.class_members(classroom_id,student_id) on delete cascade,
  summary jsonb not null,
  version uuid not null default gen_random_uuid(),
  shared_at timestamptz not null default now()
);
create table public.radar_assignments (
  owner_id uuid not null references public.profiles(id) on delete cascade,
  token uuid not null,
  room_id uuid not null references public.classrooms(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  primary key(owner_id,token)
);
alter table public.radar_shares enable row level security;
alter table public.radar_assignments enable row level security;
revoke all on public.radar_shares,public.radar_assignments from public,anon,authenticated;

create function public.clear_radar() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if tg_op='DELETE' or old.shared_class is distinct from new.shared_class then
    delete from public.radar_shares where student_id=old.student_id;
  end if;
  return new;
end;
$$;
revoke all on function public.clear_radar() from public,anon,authenticated;
create trigger on_radar_plan_change after update of shared_class or delete on public.learning_profiles
  for each row execute function public.clear_radar();

create function public.radar_share(expected_user uuid, room uuid, operation text default 'read',
  fields text[] default '{}', pairs jsonb default '[]', base_version uuid default null,
  revision integer default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  caller uuid:=auth.uid();
  prefs public.learning_profiles;
  existing public.radar_shares;
  data jsonb:='{}';
  item jsonb;
begin
  if caller is null or caller is distinct from expected_user or operation is null
     or operation not in ('read','share','remove') then raise insufficient_privilege; end if;
  select p.* into prefs from public.learning_profiles p
    join public.class_members m on m.student_id=p.student_id and m.classroom_id=p.shared_class
    where p.student_id=caller and p.shared_class=room for update of p,m;
  if not found then raise insufficient_privilege; end if;
  select * into existing from public.radar_shares where student_id=caller and room_id=room;
  if operation<>'read' and existing.version is distinct from base_version then raise exception 'stale_share'; end if;
  if operation='remove' then
    delete from public.radar_shares where student_id=caller;
    return null;
  elsif operation='share' then
    if prefs.revision is distinct from revision or array_ndims(fields) is distinct from 1
      or cardinality(fields) not between 1 and 4 or array_position(fields,null) is not null
      or not fields <@ array['scores','access','reading','methods'] then raise exception 'invalid_share'; end if;
    if 'scores'=any(fields) then
      -- Only the immediately preceding score snapshot survives a consecutive opt-in.
      if existing.summary ? 'scores' then
        data:=jsonb_build_object('prior',jsonb_build_object('scores',existing.summary->'scores','at',existing.shared_at));
      end if;
      data:=data||jsonb_build_object('scores',(select coalesce(jsonb_object_agg(lesson,best),'{}')
        from public.lesson_scores where owner_id=caller));
    end if;
    if 'access'=any(fields) then
      data:=data||jsonb_build_object('access',jsonb_build_object(
        'network',prefs.settings->'network','devices',prefs.settings->'devices'));
    end if;
    if 'reading'=any(fields) then data:=data||jsonb_build_object('reading',prefs.settings->'reading'); end if;
    if 'methods'=any(fields) then
      -- Per method: number of completed pairs and total correct before and after.
      if jsonb_typeof(pairs) is distinct from 'array' or jsonb_array_length(pairs)<>2 then
        raise exception 'invalid_methods'; end if;
      for item in select value from jsonb_array_elements(pairs) loop
        if jsonb_typeof(item) is distinct from 'array' or jsonb_array_length(item)<>3 or exists
          (select 1 from jsonb_array_elements(item) e where e::text !~ '^(0|[1-9][0-9]?)$') then
          raise exception 'invalid_methods'; end if;
        if (item->>0)::int>30 or greatest((item->>1)::int,(item->>2)::int)>2*(item->>0)::int then
          raise exception 'invalid_methods'; end if;
      end loop;
      data:=data||jsonb_build_object('methods',pairs);
    end if;
    insert into public.radar_shares(student_id,room_id,summary) values(caller,room,data)
    on conflict(student_id) do update set room_id=excluded.room_id, summary=excluded.summary,
      version=gen_random_uuid(),shared_at=now() returning * into existing;
  end if;
  if existing.version is null then return null; end if;
  return jsonb_build_object('summary',existing.summary,'version',existing.version,'at',existing.shared_at);
end;
$$;

-- Keep the same class, paper-only enrolment and optional skill-map boundaries as the booklet desk.
create function public.teacher_radar(expected_user uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
  caller uuid:=auth.uid();
  c record;
  roster jsonb;
  data jsonb:='[]';
begin
  if caller is null or caller is distinct from expected_user or not exists
    (select 1 from public.profiles where id=caller and role='teacher') then raise insufficient_privilege; end if;
  for c in select id,name from public.classrooms where teacher_id=caller order by created_at desc,id loop
    select coalesce(jsonb_agg(e.value||jsonb_build_object('summary',s.summary,'at',s.shared_at) order by e.ord),'[]')
      into roster from jsonb_array_elements(public.book_desk(caller,c.id)) with ordinality as e(value,ord)
      left join public.radar_shares s on s.room_id=c.id and s.student_id=(e.value->>'id')::uuid
      and e.value->>'paper'='false';
    data:=data||jsonb_build_array(jsonb_build_object('id',c.id,'name',c.name,'pupils',roster,
      'courses',(select count(*) from public.course_assignments where classroom_id=c.id)));
  end loop;
  return jsonb_build_object('updated',now(),'rooms',data);
end;
$$;

-- Retries after a lost acknowledgement reuse the same course.
create function public.radar_homework(expected_user uuid, room uuid, token uuid, title text, body text)
returns uuid language plpgsql security definer set search_path='' as $$
declare
  caller uuid:=auth.uid();
  previous public.radar_assignments;
  created uuid;
begin
  if caller is null or caller is distinct from expected_user or token is null then raise insufficient_privilege; end if;
  perform 1 from public.classrooms c where c.id=room and c.teacher_id=caller for update;
  if not found then raise insufficient_privilege; end if;
  select * into previous from public.radar_assignments a where a.owner_id=caller and a.token=radar_homework.token;
  if found then
    if previous.room_id<>room or not exists (select 1 from public.courses c join public.course_topics t on t.course_id=c.id
      where c.id=previous.course_id and c.title='Ödev · '||btrim(regexp_replace(radar_homework.title,'[[:space:]]+',' ','g')) and t.body=btrim(radar_homework.body))
      then raise exception 'changed_draft'; end if;
    return previous.course_id;
  end if;
  if title is null or btrim(title)='' or char_length(title)>90 or body is null or char_length(body)>2000 then
    raise exception 'invalid_homework'; end if;
  created:=public.create_course(caller,'Ödev · '||btrim(title),
    jsonb_build_array(jsonb_build_object('title','Çalışma yönergesi','body',body)),array[room]);
  insert into public.radar_assignments values(caller,token,room,created);
  return created;
end;
$$;
revoke all on function public.radar_share(uuid,uuid,text,text[],jsonb,uuid,integer),
 public.teacher_radar(uuid),public.radar_homework(uuid,uuid,uuid,text,text) from public,anon;
grant execute on function public.radar_share(uuid,uuid,text,text[],jsonb,uuid,integer),
 public.teacher_radar(uuid),public.radar_homework(uuid,uuid,uuid,text,text) to authenticated;
