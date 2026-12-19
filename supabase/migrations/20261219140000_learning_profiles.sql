-- A learner's choices stay separate from identity and measured quiz scores.
create table public.learning_profiles (
  student_id uuid primary key references public.profiles(id) on delete cascade,
  settings jsonb not null,
  revision integer not null default 1,
  shared_class uuid references public.classrooms(id) on delete set null,
  updated_at timestamptz not null default now(),
  constraint profile_fields check (
    jsonb_typeof(settings)='object'
    and settings ?& array['grade','goal','minutes','interests','devices','network','reading']
    and settings - array['grade','goal','minutes','interests','devices','network','reading']='{}'
    and settings->'grade' in ('1','2','3','4','5','6','7','8','9','10','11','12')
    and settings->'goal' in ('"learn"','"review"','"practice"','"exam"')
    and settings->'minutes' in ('5','10','15','20','30','45','60')
    and settings->'network' in ('"regular"','"limited"','"school"','"none"')
    and jsonb_typeof(settings->'interests')='array'
    and settings->'interests' <@ '["sports","music","games","art","space","nature","cooking","tech"]'
    and jsonb_array_length(settings->'interests')<=8
    and jsonb_typeof(settings->'devices')='array'
    and settings->'devices' <@ '["phone","tablet","computer","basic","shared","none"]'
    and jsonb_array_length(settings->'devices') between 1 and 6
    and (not (settings->'devices' ? 'none') or settings->'devices'='["none"]')
    and jsonb_typeof(settings->'reading')='array'
    and settings->'reading' <@ '["large","spacing","focus"]'
    and jsonb_array_length(settings->'reading')<=3
  )
);
alter table public.learning_profiles enable row level security;
revoke all on public.learning_profiles from public, anon, authenticated;

-- A stale write returns the remote version without overwriting it.
create function public.learning_profile(expected_user uuid, base_revision integer default null,
  changes jsonb default null, share_with uuid default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  caller uuid := auth.uid();
  current_row public.learning_profiles;
  conflict boolean := false;
begin
  if caller is distinct from expected_user or not exists (
    select 1 from public.profiles where id=caller and role='student'
  ) then raise insufficient_privilege; end if;
  if changes is not null then
    perform 1 from public.profiles where id=caller for update;
  end if;
  select * into current_row from public.learning_profiles where student_id=caller;
  if changes is not null then
    if changes=current_row.settings and share_with is not distinct from current_row.shared_class then
      null; -- Retry after an acknowledgement was lost.
    elsif base_revision is distinct from coalesce(current_row.revision,0) then
      conflict:=true;
    else
      if share_with is not null and not exists (
        select 1 from public.class_members where student_id=caller and classroom_id=share_with
      ) then raise insufficient_privilege; end if;
      insert into public.learning_profiles as lp(student_id,settings,shared_class)
      values(caller,changes,share_with)
      on conflict(student_id) do update set settings=excluded.settings,shared_class=excluded.shared_class,
        revision=lp.revision+1,updated_at=now()
      returning * into current_row;
    end if;
  end if;
  return jsonb_build_object('settings',current_row.settings,'revision',coalesce(current_row.revision,0),
    'sharedClass',current_row.shared_class,'conflict',conflict);
end;
$$;

-- Only the chosen class teacher can see or change the three study-plan fields.
create function public.shared_plans(expected_user uuid)
returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
  if auth.uid() is distinct from expected_user or not exists (
    select 1 from public.profiles where id=auth.uid() and role='teacher'
  ) then raise insufficient_privilege; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object(
    'id',s.student_id,'classId',c.id,'name',p.display_name,'revision',s.revision,
    'grade',s.settings->'grade','goal',s.settings->'goal','minutes',s.settings->'minutes'
    ) order by p.display_name,s.student_id),'[]')
    from public.learning_profiles s join public.classrooms c on c.id=s.shared_class
    join public.class_members m on m.student_id=s.student_id and m.classroom_id=c.id
    join public.profiles p on p.id=s.student_id where c.teacher_id=auth.uid());
end;
$$;

create function public.update_shared_plan(expected_user uuid, learner uuid, room uuid,
  base_revision integer, grade integer, goal text, minutes integer)
returns void language plpgsql security definer set search_path='' as $$
begin
  if auth.uid() is distinct from expected_user or not exists (
    select 1 from public.profiles where id=auth.uid() and role='teacher'
  ) then raise insufficient_privilege; end if;
  perform 1 from public.profiles where id=learner for update;
  update public.learning_profiles s set
    settings=s.settings||jsonb_build_object('grade',grade,'goal',goal,'minutes',minutes),
    revision=s.revision+1,updated_at=now()
  where s.student_id=learner and s.shared_class=room and s.revision=base_revision
    and exists(select 1 from public.classrooms c join public.class_members m on c.id=m.classroom_id
      where c.teacher_id=auth.uid() and c.id=room and m.student_id=learner);
  if not found then raise exception 'plan_not_available'; end if;
end;
$$;
revoke all on function public.learning_profile(uuid,integer,jsonb,uuid), public.shared_plans(uuid),
 public.update_shared_plan(uuid,uuid,uuid,integer,integer,text,integer) from public,anon;
grant execute on function public.learning_profile(uuid,integer,jsonb,uuid), public.shared_plans(uuid),
 public.update_shared_plan(uuid,uuid,uuid,integer,integer,text,integer) to authenticated;
