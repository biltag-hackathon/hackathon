create table public.classrooms (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 64),
  join_code text not null unique check (join_code ~ '^[A-HJ-NP-Z2-9]{8}$'),
  created_at timestamptz not null default now()
);
create index classrooms_teacher on public.classrooms(teacher_id, created_at desc);

create table public.class_members (
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (classroom_id, student_id)
);
create index class_members_student on public.class_members(student_id, joined_at desc);

-- Only the scoped functions below may expose codes, rosters or memberships.
alter table public.classrooms enable row level security;
alter table public.class_members enable row level security;
revoke all on public.classrooms, public.class_members from public, anon, authenticated;

create function public.create_classroom(expected_user uuid, class_name text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
  cleaned text := btrim(regexp_replace(class_name, '[[:space:]]+', ' ', 'g'));
  code text;
  result uuid;
begin
  if expected_user is distinct from caller or not exists
    (select 1 from public.profiles where id=caller and role='teacher') then
    raise insufficient_privilege;
  end if;
  if cleaned is null or char_length(cleaned) not between 1 and 64 then
    raise exception 'invalid_name';
  end if;
  -- One independent five-bit symbol per byte. O, I, 0 and 1 are omitted.
  for attempt in 1..5 loop
    select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
                        1 + (get_byte(extensions.gen_random_bytes(1),0) % 32),1),'')
      into code from generate_series(1,8);
    insert into public.classrooms(teacher_id,name,join_code) values(caller,cleaned,code)
      on conflict (join_code) do nothing returning id into result;
    if found then return result; end if;
  end loop;
  raise exception 'code_generation_failed';
end;
$$;

create function public.join_classroom(expected_user uuid, class_code text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
  target uuid;
  code text := upper(regexp_replace(class_code, '[[:space:]-]', '', 'g') collate "C");
begin
  if expected_user is distinct from caller or not exists
    (select 1 from public.profiles where id=caller and role='student') then
    raise insufficient_privilege;
  end if;
  select id into target from public.classrooms where join_code=code;
  if not found then raise exception 'invalid_code'; end if;
  insert into public.class_members(classroom_id,student_id) values(target,caller)
    on conflict do nothing;
  return jsonb_build_object('id',target,'joined',found);
end;
$$;

create function public.my_classrooms(expected_user uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
  kind text;
begin
  select role into kind from public.profiles where id=caller;
  if kind is null or expected_user is distinct from caller then
    raise insufficient_privilege;
  end if;
  if kind='teacher' then
    return (select coalesce(jsonb_agg(jsonb_build_object(
      'id',c.id,'name',c.name,'code',c.join_code,'members',
      (select coalesce(jsonb_agg(p.display_name order by p.display_name, m.student_id),'[]')
       from public.class_members m join public.profiles p on p.id=m.student_id
       where m.classroom_id=c.id)
    ) order by c.created_at desc,c.id),'[]') from public.classrooms c where c.teacher_id=caller);
  end if;
  return (select coalesce(jsonb_agg(jsonb_build_object(
    'id',c.id,'name',c.name,'teacher',p.display_name
  ) order by m.joined_at desc,c.id),'[]')
  from public.class_members m join public.classrooms c on c.id=m.classroom_id
  join public.profiles p on p.id=c.teacher_id where m.student_id=caller);
end;
$$;

revoke all on function public.create_classroom(uuid,text), public.join_classroom(uuid,text),
  public.my_classrooms(uuid) from public, anon;
grant execute on function public.create_classroom(uuid,text), public.join_classroom(uuid,text),
  public.my_classrooms(uuid) to authenticated;
