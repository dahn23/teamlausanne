-- db/261 — 01.12.2026
-- Une journée d'études n'attend que les jeunes qui FONT l'étude.
--
-- La garde des deux chemins de validation (etudes_day_complete, et le refus
-- « marquez d'abord tous les jeunes » de set_etudes_presence) réclamait une
-- ligne de présence pour CHAQUE jeune de la filière sport-études. Or sur
-- treize sport-études, trois seulement vont à l'étude : les dix autres sont
-- « pas prévu » les 109 jours de la saison. Exiger leur ligne n'apprend rien
-- sur le travail du prof, et il suffit qu'un nouveau sport-études arrive sans
-- que personne ne lui pose ses 109 « pas prévu » pour bloquer TOUS les profs
-- sur TOUTES les journées — c'est exactement ce qui s'est produit en
-- novembre 2026.
--
-- La grille du prof, elle, avait déjà la bonne définition depuis le
-- 22.10.2026 : elle n'affiche en colonnes que les jeunes qui viennent en
-- étude (« 3 élèves sur 11 », dit son commentaire). La garde demandait donc
-- treize lignes dans une grille qui n'en montre que trois — invérifiable de
-- l'extérieur, et c'est ce qui rendait le refus incompréhensible.
--
-- Une seule définition désormais, etudes_jeunes_attendus, utilisée par les
-- deux fonctions : impossible qu'elles divergent.
--
-- « Faire l'étude » = avoir au moins une séance autre que « pas prévu » dans
-- la saison. Il n'existe aucune table d'inscription à l'étude : le planning
-- vit dans etudes_attendance, où « pas prévu » EST la façon de dire « ce
-- jeune ne vient pas ». C'est donc la seule mesure disponible, et c'est celle
-- que la grille emploie déjà.
--
-- ⚠ Un jeune sans AUCUNE ligne n'est pas attendu, donc ne bloque personne —
-- mais la grille affiche quand même sa colonne (vide), pour qu'on puisse
-- commencer à le pointer. Visible sans être bloquant : l'écart entre les deux
-- est voulu. Dès sa première séance marquée, il entre dans les attendus.

create or replace function public.etudes_jeunes_attendus(p_day uuid)
returns setof uuid
language sql stable security definer
set search_path to 'public'
as $function$
  select rp.person_id
    from etudes_days d
    join role_periods rp on rp.season_id = d.season_id and rp.role = 'sport-etudes'
   where d.id = p_day
     -- Le groupe DU JOUR : un jeune entré dans la filière après cette date ne
     -- prouve rien sur le travail du prof (db/259).
     and d.day >= (rp.created_at at time zone 'Europe/Zurich')::date
     -- Et il va vraiment à l'étude.
     and exists (
       select 1 from etudes_days d2
         join etudes_attendance a2 on a2.day_id = d2.id
                                  and a2.youth_person_id = rp.person_id
        where d2.season_id = d.season_id
          and a2.status is not null and a2.status <> 'not_planned');
$function$;

grant execute on function public.etudes_jeunes_attendus(uuid) to authenticated;

-- Les jeunes attendus qui n'ont pas de ligne ce jour-là. Vide = journée faite.
create or replace function public.etudes_jeunes_manquants(p_day uuid)
returns setof uuid
language sql stable security definer
set search_path to 'public'
as $function$
  select j from etudes_jeunes_attendus(p_day) j
   where not exists (select 1 from etudes_attendance a
                      where a.day_id = p_day and a.youth_person_id = j
                        and a.status is not null);
$function$;

grant execute on function public.etudes_jeunes_manquants(uuid) to authenticated;

create or replace function public.etudes_day_complete(p_day uuid)
returns boolean
language sql stable security definer
set search_path to 'public'
as $function$
  select exists (select 1 from etudes_jeunes_attendus(p_day))
     and not exists (select 1 from etudes_jeunes_manquants(p_day));
$function$;

-- Et le refus du prof lit la MÊME liste, en la nommant.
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
  v_day date;
  v_manque text;
  v_now timestamp := (now() at time zone 'Europe/Zurich');
begin
  if v_uid is null then raise exception 'Non authentifié.'; end if;
  select person_id into v_moi from profiles where user_id = v_uid;
  v_head := is_head(v_uid);
  -- p_prof : pointer pour quelqu'un d'autre, réservé à la direction (db/260).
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
    select d.day into v_day from etudes_days d where d.id = p_day;
    select string_agg(pe.first_name || ' ' || coalesce(left(pe.last_name, 1) || '.', ''), ', '
                      order by pe.first_name)
      into v_manque
      from etudes_jeunes_manquants(p_day) j join people pe on pe.id = j;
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
