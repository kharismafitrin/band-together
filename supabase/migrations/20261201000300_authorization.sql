begin;
create function private.is_group_member(g uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.study_group_members m join public.profiles p on p.id=m.player_id join public.study_groups s on s.id=m.group_id where m.group_id=g and m.player_id=auth.uid() and m.status='ACTIVE' and p.is_active and s.is_active);
$$;
create function private.is_active_player() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.study_group_members m where m.player_id=auth.uid() and private.is_group_member(m.group_id));
$$;
revoke all on function private.is_group_member(uuid), private.is_active_player() from public,anon,authenticated;
grant usage on schema private to authenticated;
grant execute on function private.is_group_member(uuid), private.is_active_player() to authenticated;
create policy own_profile on public.profiles for select to authenticated using(id=auth.uid() and private.is_active_player());
create policy member_group on public.study_groups for select to authenticated using(private.is_group_member(id));
create policy own_membership on public.study_group_members for select to authenticated using(player_id=auth.uid() and private.is_group_member(group_id));
create policy member_settings on public.study_group_settings for select to authenticated using(private.is_group_member(group_id));
create policy own_sessions on public.study_sessions for select to authenticated using(player_id=auth.uid() and private.is_active_player());
create policy own_progress on public.skill_progress for select to authenticated using(player_id=auth.uid() and private.is_active_player());
create policy member_quests on public.quests for select to authenticated using(is_active and private.is_group_member(group_id));
create policy own_quests on public.player_quests for select to authenticated using(player_id=auth.uid() and exists(select 1 from public.quests q where q.id=quest_id and private.is_group_member(q.group_id)));
create policy published_packages on public.test_packages for select to authenticated using(status='PUBLISHED' and private.is_active_player());
create policy published_passages on public.test_passages for select to authenticated using(exists(select 1 from public.test_packages p where p.id=package_id));
create policy published_questions on public.test_questions for select to authenticated using(exists(select 1 from public.test_packages p where p.id=package_id));
create policy own_attempts on public.test_attempts for select to authenticated using(player_id=auth.uid() and private.is_active_player());
create policy own_answers on public.test_answers for select to authenticated using(exists(select 1 from public.test_attempts a where a.id=attempt_id));
create policy own_assessments on public.assessments for select to authenticated using(exists(select 1 from public.test_attempts a where a.id=attempt_id));
grant select on public.profiles,public.study_groups,public.study_group_members,public.study_group_settings,public.study_sessions,public.skill_progress,public.quests,public.player_quests,public.test_packages,public.test_passages,public.test_questions,public.test_attempts,public.test_answers,public.assessments to authenticated;
create function public.get_current_player() returns jsonb language sql stable security invoker set search_path='' as $$ select to_jsonb(p) from public.profiles p where p.id=auth.uid(); $$;
revoke all on function public.get_current_player() from public,anon,authenticated;
grant execute on function public.get_current_player() to authenticated;
commit;
