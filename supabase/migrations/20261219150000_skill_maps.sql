-- Explicit, revocable snapshot. No answers or conversation text leave the device.
create table public.skill_maps (
  student_id uuid primary key references public.learning_profiles(student_id) on delete cascade,
  classroom_id uuid not null references public.classrooms(id) on delete cascade,
  snapshot jsonb not null,
  reviewed jsonb,
  version uuid not null default gen_random_uuid()
);
alter table public.skill_maps enable row level security;
revoke all on public.skill_maps from public,anon,authenticated;

create function public.clear_skill_map() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if tg_op='DELETE' then
    delete from public.skill_maps where student_id=old.student_id and classroom_id=old.classroom_id;
  else
    delete from public.skill_maps where student_id=old.student_id;
  end if;
  return new;
end;
$$;
revoke all on function public.clear_skill_map() from public,anon,authenticated;
create trigger on_plan_share_change after update of shared_class on public.learning_profiles
  for each row when (old.shared_class is distinct from new.shared_class)
  execute function public.clear_skill_map();
create trigger on_class_exit after delete on public.class_members for each row
  when (old.student_id is not null) execute function public.clear_skill_map();

create function public.skill_map(expected_user uuid, learner uuid, room uuid,
  operation text default 'read', marks jsonb default null, base_version uuid default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  caller uuid := auth.uid();
  own boolean := caller=learner;
  current_map public.skill_maps;
  fields text[] := array['parts','factor','division','equal','simplify','compare'];
begin
  if caller is null or caller is distinct from expected_user or operation is null
    or operation not in ('read','share','remove','review') then raise insufficient_privilege; end if;
  perform 1 from public.learning_profiles p
    join public.class_members m on p.student_id=m.student_id and p.shared_class=m.classroom_id
    join public.classrooms c on c.id=m.classroom_id
    where p.student_id=learner and p.shared_class=room
      and ((own and operation<>'review') or (not own and c.teacher_id=caller and operation in ('read','review')))
    for update of p,m;
  if not found then raise insufficient_privilege; end if;
  select * into current_map from public.skill_maps where student_id=learner and classroom_id=room;
  if operation<>'read' and current_map.version is distinct from base_version then
    raise exception 'stale_map';
  end if;
  if operation='remove' then
    delete from public.skill_maps where student_id=learner;
    return null;
  elsif operation in ('share','review') then
    if marks is null or jsonb_typeof(marks)<>'object' or not (marks ?& fields)
      or marks-fields<>'{}' or exists (select 1 from jsonb_each(marks) e
      where e.value not in ('"unknown"','"checking"','"shown"','"support"')) then
      raise exception 'invalid_map';
    end if;
    if operation='share' then
      insert into public.skill_maps(student_id,classroom_id,snapshot) values(learner,room,marks)
        on conflict(student_id) do update set snapshot=excluded.snapshot,reviewed=null,version=gen_random_uuid()
        returning * into current_map;
    else
      update public.skill_maps set reviewed=marks,version=gen_random_uuid()
        where student_id=learner and classroom_id=room returning * into current_map;
      if not found then raise insufficient_privilege; end if;
    end if;
  end if;
  if current_map.student_id is null then return null; end if;
  return jsonb_build_object('snapshot',current_map.snapshot,'reviewed',current_map.reviewed,'version',current_map.version);
end;
$$;
revoke all on function public.skill_map(uuid,uuid,uuid,text,jsonb,uuid) from public,anon;
grant execute on function public.skill_map(uuid,uuid,uuid,text,jsonb,uuid) to authenticated;
