-- Account kind is chosen at registration. It does not grant access to a class.
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 2 and 60),
  role text not null check (role in ('student', 'teacher'))
);
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated, public;
grant select on public.profiles to authenticated;
create policy read_own_profile on public.profiles for select to authenticated
  using (id = (select auth.uid()));

create function public.create_profile() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name, role)
  values (new.id, btrim(new.raw_user_meta_data ->> 'display_name'), new.raw_user_meta_data ->> 'role');
  return new;
end;
$$;
revoke all on function public.create_profile() from public, anon, authenticated;
create trigger create_profile_on_signup after insert on auth.users
  for each row execute function public.create_profile();

create table public.lesson_scores (
  owner_id uuid not null references public.profiles(id) on delete cascade,
  lesson text not null check (lesson in ('parts','equal','compare')),
  best smallint not null check (best between 0 and 3),
  primary key (owner_id, lesson)
);
alter table public.lesson_scores enable row level security;
revoke all on public.lesson_scores from public, anon, authenticated;
grant select on public.lesson_scores to authenticated;
create policy read_own_scores on public.lesson_scores for select to authenticated
  using (owner_id = (select auth.uid()));

-- Bind a pending offline write to its original user, including during account changes.
create function public.sync_scores(expected_user uuid, scores jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
begin
  if caller is null or expected_user is distinct from caller or not exists
    (select 1 from public.profiles where id=caller and role='student') then
    raise insufficient_privilege;
  end if;
  if jsonb_typeof(scores) is distinct from 'object' or exists (
    select 1 from jsonb_each(scores) where jsonb_typeof(value) <> 'number' or value::text !~ '^[0-3]$'
  ) then
    raise exception 'Invalid score';
  end if;
  insert into public.lesson_scores as previous (owner_id,lesson,best)
    select caller, key, value::smallint from jsonb_each_text(scores) order by key
    on conflict (owner_id,lesson) do update set best=excluded.best where previous.best < excluded.best;
  return (select coalesce(jsonb_object_agg(lesson,best),'{}'::jsonb)
          from public.lesson_scores where owner_id=caller);
end;
$$;
revoke all on function public.sync_scores(uuid,jsonb) from public, anon;
grant execute on function public.sync_scores(uuid,jsonb) to authenticated;
