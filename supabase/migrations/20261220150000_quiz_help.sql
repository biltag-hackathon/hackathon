-- How much the AI helper may help in in-app tests, chosen by the teacher per class.
--   yok   : no AI help during tests
--   ipucu : hints only; the answer is never given before the student answers
--   cevap : hints may walk through the full solution
-- quiz_hints caps the AI turns per question.
alter table public.classrooms
  add column quiz_help text not null default 'ipucu' check (quiz_help in ('yok','ipucu','cevap')),
  add column quiz_hints smallint not null default 2 check (quiz_hints between 1 and 3);

create function public.set_quiz_help(expected_user uuid, room uuid, help text, hints integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
begin
  if expected_user is distinct from caller then raise insufficient_privilege; end if;
  if help is null or help not in ('yok','ipucu','cevap') or hints is null or hints not between 1 and 3 then
    raise exception 'invalid_help';
  end if;
  update public.classrooms set quiz_help=help, quiz_hints=hints
    where id=room and teacher_id=caller;
  if not found then raise insufficient_privilege; end if;
  return jsonb_build_object('help',help,'hints',hints);
end;
$$;

-- The rule that applies to the caller: the strictest of all their classes.
-- Students without a class get hints only, two per question.
create function public.my_quiz_help(expected_user uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
  result jsonb;
begin
  if expected_user is distinct from caller then raise insufficient_privilege; end if;
  select jsonb_build_object(
      'help', (array['yok','ipucu','cevap'])[min(array_position(array['yok','ipucu','cevap'], c.quiz_help))],
      'hints', min(c.quiz_hints),
      'source', 'class')
    into result
    from public.class_members m join public.classrooms c on c.id=m.classroom_id
    where m.student_id=caller
    having count(*) > 0;
  return coalesce(result, jsonb_build_object('help','ipucu','hints',2,'source','default'));
end;
$$;

-- Teachers see each class's rule next to its code.
create or replace function public.my_classrooms(expected_user uuid)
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
      'id',c.id,'name',c.name,'code',c.join_code,'help',c.quiz_help,'hints',c.quiz_hints,'members',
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

revoke all on function public.set_quiz_help(uuid,uuid,text,integer), public.my_quiz_help(uuid) from public, anon;
grant execute on function public.set_quiz_help(uuid,uuid,text,integer), public.my_quiz_help(uuid) to authenticated;
