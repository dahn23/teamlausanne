-- db/260 — 01.12.2026
-- Le prof confirme son après-midi, et l'écran dit pourquoi quand il ne peut pas.
--
-- Trois défauts d'un seul tenant, trouvés parce qu'un prof affirmait avoir
-- saisi ses heures alors que etudes_day_validation était vide pour tout
-- novembre :
--
-- 1. La garde « marquez d'abord tous les jeunes » souffrait du même mal que
--    etudes_day_complete avant db/259 : elle interrogeait le groupe TEL QU'IL
--    EST AUJOURD'HUI. Deux élèves inscrites en cours de saison, sans aucune
--    ligne de présence, interdisaient donc à TOUS les profs de se déclarer
--    présents sur TOUTES les journées de la saison. Même règle que db/259 :
--    un jeune ne compte qu'à partir de son entrée dans la filière.
--
-- 2. Le message ne disait pas QUI manquait. « Marquez d'abord tous les
--    jeunes » devant une grille qui paraît pleine n'aide personne : les deux
--    colonnes vides étaient celles de jeunes que le prof ne connaissait pas
--    encore. Les noms sont maintenant dans le message.
--
-- 3. Un admin ne pouvait pas pointer la présence d'un prof. La fonction
--    écrivait toujours pour l'appelant (v_person), donc un admin se validait
--    LUI-MÊME. D'où p_prof : réservé à is_head, et seul moyen de rattraper un
--    prof qui a oublié — le pendant du can_fix_attendance des coachs.

drop function if exists public.set_etudes_presence(uuid, text, numeric);

create or replace function public.set_etudes_presence(
  p_day uuid, p_status text, p_hours numeric, p_prof uuid default null)
returns void
language plpgsql security definer
set search_path to 'public'
as $function$
declare
  v_uid uuid := auth.uid();
  v_moi uuid;
  v_person uuid;
  v_head boolean;
  v_day date; v_season uuid;
  v_manque text;
  v_now timestamp := (now() at time zone 'Europe/Zurich');
begin
  if v_uid is null then raise exception 'Non authentifié.'; end if;
  select person_id into v_moi from profiles where user_id = v_uid;
  v_head := is_head(v_uid);
  -- p_prof : pointer pour quelqu'un d'autre, réservé à la direction.
  v_person := coalesce(p_prof, v_moi);
  if v_person is distinct from v_moi and not v_head then
    raise exception 'Vous ne pouvez pointer que votre propre présence.';
  end if;
  if not v_head and not exists (
      select 1 from etudes_day_profs where day_id = p_day and prof_person_id = v_person) then
    raise exception 'Vous n''êtes pas prof assigné à cette journée.';
  end if;

  if p_status = 'neutral' then
    delete from etudes_day_validation where day_id = p_day and prof_person_id = v_person;
    return;
  end if;
  if p_status not in ('present', 'absent') then raise exception 'Statut invalide.'; end if;

  if p_status = 'present' and not v_head then
    select d.day, d.season_id into v_day, v_season from etudes_days d where d.id = p_day;
    -- Le groupe DU JOUR : un jeune entré dans la filière après cette date ne
    -- prouve rien sur le travail du prof (cf. db/259).
    select string_agg(pe.first_name || ' ' || coalesce(left(pe.last_name, 1) || '.', ''), ', '
                      order by pe.first_name)
      into v_manque
      from role_periods rp join people pe on pe.id = rp.person_id
     where rp.season_id = v_season and rp.role = 'sport-etudes'
       and v_day >= (rp.created_at at time zone 'Europe/Zurich')::date
       and not exists (select 1 from etudes_attendance a
                        where a.day_id = p_day and a.youth_person_id = rp.person_id
                          and a.status is not null);
    if v_manque is not null then
      raise exception 'Il manque la présence de % — marquez-les avant de vous déclarer présent.', v_manque;
    end if;
    if v_now < (v_day + time '12:50') then
      raise exception 'La validation de présence ouvre à 12h50 le jour même.';
    end if;
  end if;

  insert into etudes_day_validation(day_id, prof_person_id, status, hours, validated_at)
  values (p_day, v_person, p_status,
          case when p_status = 'present' then coalesce(p_hours, 4) end, now())
  on conflict (day_id, prof_person_id) do update
    set status = excluded.status, hours = excluded.hours, validated_at = now();
end;
$function$;

grant execute on function public.set_etudes_presence(uuid, text, numeric, uuid) to authenticated;
