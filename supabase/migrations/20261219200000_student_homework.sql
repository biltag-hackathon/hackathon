-- Null preserves class-wide assignments. Removing a member also removes
-- that member's individual assignments without making them public.
alter table public.course_assignments
  add column student_id uuid,
  add constraint assignment_member foreign key (classroom_id,student_id)
    references public.class_members(classroom_id,student_id) on delete cascade;

create function public.assign_student_homework(
  expected_user uuid, room uuid, recipient uuid, title text, body text
) returns uuid language plpgsql security definer set search_path='' as $$
declare
  caller uuid := auth.uid();
  lesson uuid;
begin
  if expected_user is distinct from caller or not exists (
    select 1 from public.classrooms c
      join public.class_members m on m.classroom_id=c.id
      join public.profiles p on p.id=m.student_id
    where c.id=room and c.teacher_id=caller and m.student_id=recipient and p.role='student'
  ) then raise insufficient_privilege; end if;
  if title is null or title !~ '[^[:space:]]' or char_length(title)>90
     or body is null or body !~ '[^[:space:]]' or char_length(body)>2000 then
    raise exception 'invalid_homework';
  end if;
  lesson:=public.create_course(caller,'Ödev · '||btrim(title),
    jsonb_build_array(jsonb_build_object('title','Çalışma yönergesi','body',body)),array[]::uuid[]);
  insert into public.course_assignments(course_id,classroom_id,student_id)
    values (lesson,room,recipient);
  return lesson;
end;
$$;
revoke all on function public.assign_student_homework(uuid,uuid,uuid,text,text) from public,anon;
grant execute on function public.assign_student_homework(uuid,uuid,uuid,text,text) to authenticated;

-- Both the mobile and web libraries use this function through my_courses.
create or replace function public.visible_course_library(expected_user uuid) returns jsonb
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
        where (is_teacher and r.teacher_id=caller) or (not is_teacher
          and (a.student_id is null or a.student_id=caller) and exists (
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
