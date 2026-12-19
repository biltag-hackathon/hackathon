-- Students may also share a summary of the questions they answered over SMS.
drop function public.radar_share(uuid,uuid,text,text[],jsonb,uuid,integer);

create function public.radar_share(expected_user uuid, room uuid, operation text default 'read',
  fields text[] default '{}', pairs jsonb default '[]', base_version uuid default null,
  revision integer default null, sms jsonb default null)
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
      or cardinality(fields) not between 1 and 5 or array_position(fields,null) is not null
      or not fields <@ array['scores','access','reading','methods','sms'] then raise exception 'invalid_share'; end if;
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
    if 'sms'=any(fields) then
      -- SMS question summary: answered, first-try correct and misconception counts only.
      if jsonb_typeof(sms) is distinct from 'object' or (select count(*) from jsonb_object_keys(sms))<>3
        or sms->>'answered' !~ '^(0|[1-9][0-9]{0,2})$' or sms->>'firstTry' !~ '^(0|[1-9][0-9]{0,2})$'
        or (sms->>'firstTry')::int>(sms->>'answered')::int
        or jsonb_typeof(sms->'mistakes') is distinct from 'object' or exists
          (select 1 from jsonb_each(sms->'mistakes') m
           where m.key !~ '^Y0[0-9]$' or m.value::text !~ '^[1-9][0-9]{0,2}$') then
        raise exception 'invalid_sms'; end if;
      data:=data||jsonb_build_object('sms',sms);
    end if;
    insert into public.radar_shares(student_id,room_id,summary) values(caller,room,data)
    on conflict(student_id) do update set room_id=excluded.room_id, summary=excluded.summary,
      version=gen_random_uuid(),shared_at=now() returning * into existing;
  end if;
  if existing.version is null then return null; end if;
  return jsonb_build_object('summary',existing.summary,'version',existing.version,'at',existing.shared_at);
end;
$$;
revoke all on function public.radar_share(uuid,uuid,text,text[],jsonb,uuid,integer,jsonb) from public,anon;
grant execute on function public.radar_share(uuid,uuid,text,text[],jsonb,uuid,integer,jsonb) to authenticated;
