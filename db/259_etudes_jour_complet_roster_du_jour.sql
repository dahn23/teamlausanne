-- db/259 — 01.12.2026
-- « Jour complet » se juge avec le groupe DU JOUR, pas celui d'aujourd'hui.
--
-- Pourquoi : une journée d'étude vaut 4 h au prof si le prof a fait son
-- travail, c'est-à-dire si CHAQUE jeune de la filière a une ligne de présence
-- ce jour-là (etudes_day_complete). La garde interrogeait role_periods tel
-- qu'il est MAINTENANT. Résultat : inscrire un jeune en sport-études en cours
-- de saison remet à zéro toutes les journées de la saison, y compris les mois
-- déjà passés, et personne n'en est averti.
--
-- C'est arrivé deux fois : deux élèves inscrites en cours de saison (le
-- 06.11.2026 puis le 22.11.2026) sont entrées dans la filière sans qu'aucune
-- ligne de présence n'existe pour elles sur les 109 journées de la saison.
-- Dès le 06.11, PLUS AUCUNE journée n'était complète — ni en novembre, ni en octobre,
-- ni en septembre — et les trois profs (Ftiss, De Palma, Meuli) affichaient
-- 0/4 journées validées et 0 h chaque mois depuis la rentrée.
--
-- Correction : un jeune ne compte que pour les journées situées à partir de
-- son entrée dans la filière (role_periods.created_at, en heure locale — la
-- table ne porte pas de date de début). Avant cette date, son absence de
-- ligne ne prouve rien sur le travail du prof.
--
-- ⚠ Revers assumé : un jeune enregistré tardivement alors qu'il venait depuis
-- la rentrée ne « redemande » pas ses journées d'avant. On préfère cela à
-- l'inverse, qui efface des heures déjà payées sans le dire.

create or replace function public.etudes_day_complete(p_day uuid)
returns boolean
language sql stable security definer
set search_path to 'public'
as $function$
  select exists (
      select 1 from etudes_days d
       join role_periods rp on rp.season_id = d.season_id and rp.role = 'sport-etudes'
      where d.id = p_day
        and d.day >= (rp.created_at at time zone 'Europe/Zurich')::date)
     and not exists (
       select 1 from etudes_days d
        join role_periods rp on rp.season_id = d.season_id and rp.role = 'sport-etudes'
       where d.id = p_day
         and d.day >= (rp.created_at at time zone 'Europe/Zurich')::date
         and not exists (select 1 from etudes_attendance ea
                          where ea.day_id = d.id
                            and ea.youth_person_id = rp.person_id
                            and ea.status is not null));
$function$;
