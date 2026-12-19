-- The original file and individual learner preferences are not part of a course.
alter table public.courses add column material jsonb;

create function public.create_material_course(expected_user uuid, lesson_title text, topics jsonb,
  room_ids uuid[], material jsonb)
returns uuid language plpgsql security definer set search_path='' as $$
declare
  course uuid;
begin
  if jsonb_typeof(material) is distinct from 'object'
    or not (material ?& array['goal','notes','refs'])
    or material - array['goal','notes','refs'] <> '{}'
    or jsonb_typeof(material->'goal') is distinct from 'string'
    or char_length(material->>'goal') not between 1 and 180
    or material->>'goal' !~ '[^[:space:]]'
    or jsonb_typeof(material->'notes') is distinct from 'array'
    or jsonb_typeof(material->'refs') is distinct from 'array'
    or jsonb_array_length(material->'notes') <> 3
    or jsonb_array_length(material->'refs') <> jsonb_array_length(topics)
    or exists (select 1 from jsonb_array_elements(material->'notes') n
      where jsonb_typeof(n) <> 'string' or char_length(n#>>'{}')>400)
    or exists (select 1 from jsonb_array_elements(material->'refs') r
      where jsonb_typeof(r) <> 'string' or char_length(r#>>'{}') not between 1 and 60)
    then raise exception 'invalid_material';
  end if;
  -- Existing role, topic and room checks apply in this same transaction.
  course := public.create_course(expected_user,lesson_title,topics,room_ids);
  update public.courses c set material=create_material_course.material where id=course;
  return course;
end;
$$;
revoke all on function public.create_material_course(uuid,text,jsonb,uuid[],jsonb) from public,anon;
grant execute on function public.create_material_course(uuid,text,jsonb,uuid[],jsonb) to authenticated;

-- Retain the existing visibility checks and course order, including older lessons.
alter function public.my_courses(uuid) rename to visible_course_library;
revoke all on function public.visible_course_library(uuid) from public,anon,authenticated;
create function public.my_courses(expected_user uuid) returns jsonb
language sql stable security definer set search_path='' as $$
  with library as materialized (select public.visible_course_library(expected_user) as data)
  select jsonb_set(data,'{courses}', coalesce((
    select jsonb_agg(case when c.material is null then item
      else item || jsonb_build_object('material',c.material) end order by seq)
    from jsonb_array_elements(data->'courses') with ordinality rows(item,seq)
    join public.courses c on c.id=(item->>'id')::uuid
  ),'[]'::jsonb)) from library
$$;
revoke all on function public.my_courses(uuid) from public,anon;
grant execute on function public.my_courses(uuid) to authenticated;
