-- The private experiment notebook stays on the device. Only individual submissions are shared.
create table public.lab_submissions (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null,
  student_id uuid not null,
  foreign key (classroom_id,student_id) references public.class_members(classroom_id,student_id) on delete cascade,
  lab text not null check (lab in ('fall','solution','leaf','circuit')),
  axis int not null check(axis between 0 and 1),
  baseline int[] not null,
  comparison int[] not null,
  pre boolean not null,
  post boolean not null,
  sent timestamptz not null default now(),
  unique(classroom_id,student_id,lab,axis)
);
alter table public.lab_submissions enable row level security;
revoke all on public.lab_submissions from public,anon,authenticated;

create function public.lab_reports(expected_user uuid, operation text default 'read', room uuid default null,
  experiment text default null, variable int default null, first_values int[] default null,
  second_values int[] default null, before_ok boolean default null, after_ok boolean default null,
  submission uuid default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  caller uuid:=auth.uid();
  kind text;
  point int[];
begin
  select role into kind from public.profiles where id=caller;
  if caller is null or caller is distinct from expected_user or kind is null or
    operation is null or operation not in ('read','send','remove') or
    (kind='teacher' and operation<>'read') then raise insufficient_privilege; end if;
  if operation='send' then
    perform 1 from public.class_members m where m.classroom_id=room and m.student_id=caller for update;
    if not found then raise insufficient_privilege; end if;
    if variable is null or variable not in (0,1) or experiment is null or
      experiment not in ('fall','solution','leaf','circuit') or before_ok is null or after_ok is null
      or array_ndims(first_values) is distinct from 1 or array_ndims(second_values) is distinct from 1
      or cardinality(first_values)<>2 or cardinality(second_values)<>2 then raise exception 'invalid_lab'; end if;
    foreach point slice 1 in array array[first_values,second_values] loop
      if point[1] is null or point[2] is null or point[1] not between 0 and (case when experiment='leaf' then 3 else 2 end)
        or point[2] not between 0 and (case when experiment='fall' then 1 else 2 end)
        or (experiment='leaf' and variable=1 and point[1]=0) then raise exception 'invalid_setting'; end if;
    end loop;
    if first_values[1+variable]=second_values[1+variable] or first_values[2-variable]<>second_values[2-variable]
      then raise exception 'invalid_comparison'; end if;
    insert into public.lab_submissions(classroom_id,student_id,lab,axis,baseline,comparison,pre,post)
      values(room,caller,experiment,variable,first_values,second_values,before_ok,after_ok)
      on conflict(classroom_id,student_id,lab,axis) do update set baseline=excluded.baseline,
        comparison=excluded.comparison,pre=excluded.pre,post=excluded.post,sent=now(),id=gen_random_uuid();
  elsif operation='remove' then
    delete from public.lab_submissions where id=submission and student_id=caller;
    if not found then raise insufficient_privilege; end if;
  end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id',s.id,'name',p.display_name,'course',c.name,
    'lab',s.lab,'axis',s.axis,'first',s.baseline,'second',s.comparison,
    'pre',s.pre,'post',s.post,'sent',s.sent) order by s.sent desc),'[]')
    from public.lab_submissions s join public.classrooms c on c.id=s.classroom_id
    join public.profiles p on p.id=s.student_id
    where (kind='teacher' and c.teacher_id=caller) or (kind='student' and s.student_id=caller));
end;
$$;
revoke all on function public.lab_reports(uuid,text,uuid,text,int,int[],int[],boolean,boolean,uuid) from public,anon;
grant execute on function public.lab_reports(uuid,text,uuid,text,int,int[],int[],boolean,boolean,uuid) to authenticated;
