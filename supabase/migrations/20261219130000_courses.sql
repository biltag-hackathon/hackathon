create table public.courses (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  created_at timestamptz not null default now()
);
create index courses_by_teacher on public.courses(teacher_id,created_at desc);

create table public.course_topics (
  course_id uuid not null references public.courses(id) on delete cascade,
  position integer not null check (position between 1 and 20),
  title text not null check (char_length(title) between 1 and 100),
  body text not null check (char_length(body) between 1 and 5000),
  primary key(course_id, position)
);

create table public.course_assignments (
  course_id uuid not null references public.courses(id) on delete cascade,
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key(course_id, classroom_id)
);
create index courses_by_class on public.course_assignments(classroom_id);
alter table public.courses enable row level security;
alter table public.course_topics enable row level security;
alter table public.course_assignments enable row level security;
revoke all on public.courses, public.course_topics, public.course_assignments from public, anon, authenticated;

-- Reusing a course only adds assignments. Its published content stays the same.
create function public.assign_course(expected_user uuid, lesson_id uuid, room_ids uuid[])
returns void language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
begin
  if expected_user is distinct from caller or not exists (
    select 1 from public.courses c join public.profiles p on p.id=c.teacher_id
    where c.id=lesson_id and c.teacher_id=caller and p.role='teacher'
  ) then raise insufficient_privilege; end if;
  if coalesce(cardinality(room_ids),0)=0 then raise exception 'missing_class'; end if;
  if exists (
    select 1 from unnest(room_ids) as targets(id)
    where not exists (select 1 from public.classrooms r where r.id=targets.id and r.teacher_id=caller)
  ) then raise insufficient_privilege; end if;
  insert into public.course_assignments(course_id,classroom_id)
    select distinct lesson_id, target from unnest(room_ids) target order by target
    on conflict do nothing;
end;
$$;

create function public.create_course(expected_user uuid, lesson_title text, topics jsonb, room_ids uuid[])
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
  new_id uuid;
  clean_title text := btrim(regexp_replace(lesson_title,'[[:space:]]+',' ','g'));
begin
  if expected_user is distinct from caller or not exists (
    select 1 from public.profiles where id=caller and role='teacher'
  ) then raise insufficient_privilege; end if;
  if clean_title is null or char_length(clean_title) not between 1 and 100 or
     jsonb_typeof(topics) is distinct from 'array' or jsonb_array_length(topics) not between 1 and 20 then
    raise exception 'invalid_course';
  end if;
  if exists (
    select 1 from jsonb_array_elements(topics) t
    where jsonb_typeof(t->'title') is distinct from 'string'
       or jsonb_typeof(t->'body') is distinct from 'string'
       or t->>'title' !~ '[^[:space:]]' or t->>'body' !~ '[^[:space:]]'
  ) then raise exception 'invalid_topic'; end if;
  insert into public.courses(teacher_id,title) values(caller,clean_title) returning id into new_id;
  insert into public.course_topics(course_id,position,title,body)
    select new_id,ord,btrim(item->>'title'),btrim(item->>'body')
    from jsonb_array_elements(topics) with ordinality as elements(item,ord);
  if cardinality(room_ids)>0 then
    perform public.assign_course(caller,new_id,room_ids);
  end if;
  return new_id;
end;
$$;

-- Return only the classrooms visible to this account, including for a shared course.
create function public.my_courses(expected_user uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
  is_teacher boolean;
begin
  select role='teacher' into is_teacher from public.profiles where id=caller;
  if is_teacher is null or expected_user is distinct from caller then raise insufficient_privilege; end if;
  return jsonb_build_object(
    'rooms', (select coalesce(jsonb_agg(jsonb_build_object('id',r.id,'name',r.name) order by r.name,r.id),'[]')
      from public.classrooms r where is_teacher and r.teacher_id=caller),
    'courses', (
      with visible as (
        select a.course_id,r.id,r.name,a.assigned_at
        from public.course_assignments a join public.classrooms r on r.id=a.classroom_id
        where (is_teacher and r.teacher_id=caller) or (not is_teacher and exists (
          select 1 from public.class_members m where m.student_id=caller and m.classroom_id=r.id
        ))
      )
      select coalesce(jsonb_agg(jsonb_build_object(
        'id',c.id,'title',c.title,'teacher',p.display_name,
        'rooms',(select coalesce(jsonb_agg(jsonb_build_object('id',v.id,'name',v.name) order by v.name,v.id),'[]')
          from visible v where v.course_id=c.id),
        'topics',(select jsonb_agg(jsonb_build_object('title',t.title,'body',t.body) order by t.position)
          from public.course_topics t where t.course_id=c.id)
      ) order by coalesce((select max(v.assigned_at) from visible v where v.course_id=c.id),c.created_at) desc,c.id),'[]')
      from public.courses c join public.profiles p on p.id=c.teacher_id
      where (is_teacher and c.teacher_id=caller)
        or (not is_teacher and exists(select 1 from visible v where v.course_id=c.id))
    )
  );
end;
$$;
revoke all on function public.create_course(uuid,text,jsonb,uuid[]), public.assign_course(uuid,uuid,uuid[]), public.my_courses(uuid) from public,anon;
grant execute on function public.create_course(uuid,text,jsonb,uuid[]), public.assign_course(uuid,uuid,uuid[]), public.my_courses(uuid) to authenticated;
