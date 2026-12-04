-- db/267 — « 19/25 » pour Yann Perez en novembre, et 34 h au lieu de 46.
-- Son appel était pourtant fait sur les 25 cours. Deux causes distinctes, dans
-- le détail de séance, et elles tiraient dans des directions opposées.
--
-- ══ 1. SIX COURS PAYÉS ZÉRO, SANS RIEN SIGNALER ══
-- Les 9, 10, 11, 12, 13 et 16 novembre, Yann Perez et Mark Gattiker encadraient
-- ensemble un cours de deux heures (Pro Tennis / Sport-Études Tennis) sur trois
-- ou quatre courts. Le détail de séance n'a été rempli QUE pour Gattiker : un
-- bloc de 120 min, et rien pour Yann.
-- Or `coach_segment_minutes` ne retombe sur la durée entière que si le cours
-- n'a AUCUN bloc ; dès qu'il en existe un, chaque coach ne touche que la somme
-- de SES blocs. Yann, pointé présent sur ces mêmes deux heures, recevait donc 0.
-- ⚠⚠ Le piège : ces six cours **comptaient quand même comme validés**, parce
-- que le test était `exists(blocs du cours)` sans regarder de quel coach ils
-- sont. Six cours paraissaient donc en règle tout en payant zéro — un détail à
-- moitié rempli est plus dangereux qu'un détail vide, qui lui se voit.
-- On ajoute le bloc manquant : 120 min, la durée du cours. Le **court reste
-- NULL** — on sait qu'il était là (présence pointée) et combien de temps (durée
-- du cours), on ne sait pas sur lequel des trois ou quatre courts, et inventer
-- un numéro serait écrire une donnée fausse pour faire joli. 20 des 471 blocs
-- existants sont déjà sans court, l'affichage le supporte.
-- ⚠ Contrôle indépendant avant d'écrire : la fiche de salaire du fiduciaire
-- pour novembre porte **46 h à 40.00 = 1840.00**, soit exactement 34 + 12.
--
-- ══ 2. HUIT COURS « NON VALIDÉS » QUI ÉTAIENT POURTANT DÉJÀ PAYÉS ══
-- Un cours détaillé dont le détail n'a jamais été ouvert paie la durée entière
-- (le repli de `coach_segment_minutes` ci-dessus) mais ne comptait PAS dans le
-- « x/y » , qui exigeait `exists(blocs)`. Les deux moitiés de la même fonction
-- ne posaient donc pas la même question : le montant disait « compté », la
-- colonne disait « il manque six appels ». On cherche alors six appels qui
-- n'ont jamais manqué — c'est ce qui a fait poser la question.
-- On aligne le compte sur le montant : pas de bloc du tout → on retombe sur
-- l'appel (présence du coach) ou la validation manuelle, exactement comme pour
-- les heures. Concernés en novembre : Yann Perez (6) et Mark Gattiker (2).
-- ⚠ Ce point ne change AUCUN montant, seulement le compte affiché : aucune
-- approbation `payroll_coach_ok` ne part en dérive (`.ok-drift`, db/257).
--
-- ══ UNE DÉFINITION, QUATRE LECTRICES ══
-- La règle était recopiée à l'identique dans `staff_hours_month_brut`,
-- `my_hours_month`, `person_pay_season` et `prive_adultes_month` (deux fois
-- dans cette dernière) — cinq copies. Corriger quatre fichiers et en oublier un
-- donnerait deux comptes différents pour le même cours selon l'écran : la
-- console dirait 25/25 et « Mes heures » dirait 19/25 au coach lui-même.
-- D'où `course_coach_valide(cours, coach)`, seule définition, comme
-- `etudes_jeunes_attendus` (db/261) et `membres_cotisants` (db/266).
--
-- ⚠ RESTE OUVERT, volontairement non touché ici : un cours détaillé SANS aucun
-- bloc paie la durée entière même si le coach n'est pas pointé présent (la
-- branche `course_is_detailed` des heures ne teste pas la présence). Le
-- corriger retirerait des heures déjà versées ; à traiter à part, avec Dan.

begin;

-- ── La règle, une seule fois ────────────────────────────────────────────────
create or replace function public.course_coach_valide(p_course uuid, p_coach uuid)
returns boolean
language sql stable security definer set search_path to 'public'
as $$
  select case
    -- Détail de séance ouvert : c'est lui qui fait foi.
    when course_is_detailed(p_course)
         and exists (select 1 from course_segments s where s.course_id = p_course)
      then true
    -- Sinon (cours ordinaire, ou cours détaillé dont le détail n'a jamais été
    -- ouvert et qui est donc payé à la durée entière) : l'appel fait foi.
    else exists (select 1 from attendance a
                  where a.course_id = p_course and a.person_id = p_coach
                    and a.is_coach and a.status = 'present')
      or exists (select 1 from course_validation v
                  where v.course_id = p_course and v.coach_person_id = p_coach)
  end;
$$;

-- db/265 : une fonction SECURITY DEFINER ouverte à `anon` est une porte sur la
-- base. Celle-ci n'est appelée QUE depuis des fonctions definer (qui
-- s'exécutent sous le propriétaire) et par aucune policy — lui retirer
-- l'EXECUTE ne casse donc rien. ⚠ Révoquer à `public` et non à `anon` : le
-- droit vient de PUBLIC, et `revoke ... from anon` passerait sans effet.
revoke all on function public.course_coach_valide(uuid, uuid) from public;

-- ── 1. Les six blocs manquants de Yann Perez ────────────────────────────────
insert into course_segments (course_id, seq, minutes, coach_person_id, court_id, status, note)
select c.id,
       coalesce((select max(s.seq) from course_segments s where s.course_id = c.id), -1) + 1,
       round(extract(epoch from (c.end_time - c.start_time)) / 60.0)::int,
       '044f6a23-0185-4cb8-bade-531f140f8451'::uuid,
       null,
       'jeu',
       'Bloc rétabli (db/267) : le détail de séance n''avait été rempli que pour l''autre coach. Court inconnu.'
  from courses c
 where c.id in (
         '9996d780-cfd4-420b-8803-6a5c29ffe741',  -- 09.11 10:15 Pro Tennis
         'e58e4163-6904-41b4-b184-794fc9513965',  -- 10.11 10:15 Pro Tennis
         '68067c54-e577-4caa-8875-470a31fbbcf0',  -- 11.11 08:15 Sport-Études Tennis
         '7084bd1d-fbb6-4c67-b8be-3dfb74f8ee32',  -- 12.11 10:15 Pro Tennis
         'c334361f-7e99-4fce-9e57-febc97bd0205',  -- 13.11 10:15 Pro Tennis
         '1333fa37-faa7-45b9-969d-c2bbdc0a4d4e')  -- 16.11 10:15 Pro Tennis
   and not exists (select 1 from course_segments s
                    where s.course_id = c.id
                      and s.coach_person_id = '044f6a23-0185-4cb8-bade-531f140f8451');

-- ── 2. Les quatre lectrices, rebranchées sur la règle unique ────────────────

create or replace function public.staff_hours_month_brut(p_ym text)
returns jsonb
language sql stable security definer set search_path to 'public'
as $function$
with coach_h as (
  select cc.coach_person_id as pid,
    round(sum(case
        when course_is_detailed(c.id)
          then coach_segment_minutes(c.id, cc.coach_person_id) / 60.0
        when exists (select 1 from attendance a where a.course_id = c.id and a.person_id = cc.coach_person_id and a.is_coach and a.status = 'present') or v.course_id is not null
          then extract(epoch from (c.end_time - c.start_time)) / 3600.0
        else 0 end)::numeric, 2) as hours,
    count(*) filter (where course_coach_valide(c.id, cc.coach_person_id)) as n_val,
    count(*) as n_total
  from courses c join course_coaches cc on cc.course_id = c.id and cc.statut = 'prevu'
  left join course_validation v on v.course_id = c.id and v.coach_person_id = cc.coach_person_id
  where to_char(c.course_date, 'YYYY-MM') = p_ym and course_counts_standard(c.id)
  group by cc.coach_person_id
),
stage_f as (
  select pid, sum(f) as stage_fee, count(*) as n_stages
  from (
    select ss.coach_person_id as pid, ss.session_id, max(coalesce(ss.fee, 0)) as f
      from stage_staff ss join stage_sessions s on s.id = ss.session_id
     where to_char(s.start_date, 'YYYY-MM') = p_ym and ss.coach_person_id is not null
     group by ss.coach_person_id, ss.session_id
  ) t
  where f > 0
  group by pid
),
-- db/262 : les extras sont des lignes détaillées. Une personne qui n'a QUE des
-- extras ce mois-là (un head coach parti suivre un tournoi un week-end, sans
-- cours) doit paraître dans la liste : sans cette branche, sa ligne n'existe
-- pas et son extra ne se verrait nulle part.
extra_l as (
  select person_id as pid, sum(total_chf) as extra, count(*) as n_extra
    from payroll_extras where ym = p_ym group by person_id
),
coach_all as (
  select pid, hours, n_val, n_total from coach_h
  union
  select pe.id, 0::numeric, 0::bigint, 0::bigint from people pe
  where pe.salary_monthly is not null and coalesce(pe.is_active, true)
    and (pe.salary_from is null or to_char(pe.salary_from, 'YYYY-MM') <= p_ym)
    and pe.id not in (select pid from coach_h)
  union
  select sf.pid, 0::numeric, 0::bigint, 0::bigint from stage_f sf
  where sf.pid not in (select pid from coach_h)
  union
  select el.pid, 0::numeric, 0::bigint, 0::bigint from extra_l el
  where el.pid not in (select pid from coach_h)
    and el.pid not in (select dp.prof_person_id from etudes_day_profs dp
                        join etudes_days d on d.id = dp.day_id
                       where to_char(d.day, 'YYYY-MM') = p_ym)
),
prof_h as (
  select dp.prof_person_id as pid,
    count(*) filter (where ev.status='present' or etudes_day_complete(d.id)) as val_days,
    count(*) as total_days,
    coalesce(sum(case when ev.status='present' then coalesce(ev.hours,4) when etudes_day_complete(d.id) then 4 else 0 end),0) as hours
  from etudes_day_profs dp join etudes_days d on d.id = dp.day_id
  left join etudes_day_validation ev on ev.day_id = d.id and ev.prof_person_id = dp.prof_person_id
  where to_char(d.day, 'YYYY-MM') = p_ym
  group by dp.prof_person_id
)
select jsonb_build_object(
  'coaches', coalesce((select jsonb_agg(jsonb_build_object(
      'person_id', ch.pid, 'name', pe.first_name || ' ' || pe.last_name, 'iban', pe.iban,
      'hours', ch.hours, 'courses', ch.n_val, 'total_courses', ch.n_total,
      'rate', (select cr.chf_per_hour from coach_rates cr where cr.person_id = ch.pid order by cr.is_default desc, cr.created_at limit 1),
      'salary', case when pe.salary_from is null or to_char(pe.salary_from, 'YYYY-MM') <= p_ym then pe.salary_monthly end,
      'standing_order', pe.standing_order,
      'by_invoice', coalesce(pe.pays_by_invoice, false),
      'in_kind', coalesce(pe.pays_in_kind, false),
      'stage_fee', (select sf.stage_fee from stage_f sf where sf.pid = ch.pid),
      'stages', (select sf.n_stages from stage_f sf where sf.pid = ch.pid),
      'extra', (select el.extra from extra_l el where el.pid = ch.pid),
      'extra_n', coalesce((select el.n_extra from extra_l el where el.pid = ch.pid), 0)
    ) order by pe.last_name) from coach_all ch join people pe on pe.id = ch.pid), '[]'::jsonb),
  'profs', coalesce((select jsonb_agg(jsonb_build_object(
      'person_id', ph.pid, 'name', pe.first_name || ' ' || pe.last_name, 'iban', pe.iban,
      'days', ph.val_days, 'total_days', ph.total_days, 'hours', ph.hours,
      'rate', (select cr.chf_per_hour from coach_rates cr where cr.person_id = ph.pid order by cr.is_default desc, cr.created_at limit 1),
      'salary', case when pe.salary_from is null or to_char(pe.salary_from, 'YYYY-MM') <= p_ym then pe.salary_monthly end,
      'standing_order', pe.standing_order,
      'by_invoice', coalesce(pe.pays_by_invoice, false),
      'in_kind', coalesce(pe.pays_in_kind, false),
      'extra', (select el.extra from extra_l el where el.pid = ph.pid),
      'extra_n', coalesce((select el.n_extra from extra_l el where el.pid = ph.pid), 0)
    ) order by pe.last_name) from prof_h ph join people pe on pe.id = ph.pid), '[]'::jsonb)
);
$function$;

create or replace function public.my_hours_month(p_ym text)
returns jsonb
language sql stable security definer set search_path to 'public'
as $function$
  with me as (select person_id as pid from profiles where user_id = auth.uid()),
  pd as (
    select d.id as day_id, ev.status as vstatus, ev.hours as vhours, etudes_day_complete(d.id) as complete
    from etudes_day_profs dp join etudes_days d on d.id = dp.day_id join me on dp.prof_person_id = me.pid
    left join etudes_day_validation ev on ev.day_id = d.id and ev.prof_person_id = me.pid
    where to_char(d.day,'YYYY-MM') = p_ym
  ),
  cs as (
    select c.id, course_counts_standard(c.id) as std,
      course_hours_bucket(c.id) = 'prive_adultes' as pa,
      case when course_is_detailed(c.id) then coach_segment_minutes(c.id, me.pid) / 60.0
           when exists (select 1 from attendance a where a.course_id = c.id and a.person_id = me.pid and a.is_coach and a.status = 'present') or v.course_id is not null
             then extract(epoch from (c.end_time - c.start_time)) / 3600.0
           else 0 end as hours,
      course_coach_valide(c.id, me.pid) as validated
    from courses c join course_coaches cc on cc.course_id = c.id and cc.statut = 'prevu' join me on cc.coach_person_id = me.pid
    left join course_validation v on v.course_id = c.id and v.coach_person_id = me.pid
    where to_char(c.course_date, 'YYYY-MM') = p_ym
  )
  select jsonb_build_object(
    'person_id', (select pid from me),
    'coach_hours', coalesce((select round(sum(hours)::numeric, 2) from cs where std), 0),
    'coach_val', coalesce((select count(*) filter (where validated) from cs where std), 0),
    'coach_total', coalesce((select count(*) from cs where std), 0),
    'pa_hours', coalesce((select round(sum(hours)::numeric, 2) from cs where pa), 0),
    'pa_val', coalesce((select count(*) filter (where validated) from cs where pa), 0),
    'pa_total', coalesce((select count(*) from cs where pa), 0),
    'prof_hours', coalesce((select sum(case when vstatus='present' then coalesce(vhours,4) when complete then 4 else 0 end) from pd), 0),
    'prof_val', coalesce((select count(*) filter (where vstatus='present' or complete) from pd), 0),
    'prof_total', coalesce((select count(*) from pd), 0)
  );
$function$;

create or replace function public.person_pay_season(p_person uuid, p_from date, p_to date)
returns table(ym text, coach_hours numeric, coach_courses bigint, coach_total bigint, prof_hours numeric, prof_days bigint, rate numeric, salary numeric, extra numeric, net numeric)
language sql stable security definer set search_path to 'public'
as $function$
  with months as (
    select to_char(d, 'YYYY-MM') as ym from generate_series(date_trunc('month', p_from), date_trunc('month', p_to), interval '1 month') d
    where d >= date_trunc('month', p_from) and d <= p_to
  ),
  coach_h as (
    select to_char(c.course_date, 'YYYY-MM') as ym,
      round(sum(case
          when course_is_detailed(c.id)
            then coach_segment_minutes(c.id, p_person) / 60.0
          when exists (select 1 from attendance a where a.course_id = c.id and a.person_id = p_person and a.is_coach and a.status = 'present') or v.course_id is not null
            then extract(epoch from (c.end_time - c.start_time)) / 3600.0
          else 0 end)::numeric, 2) as hours,
      count(*) filter (where course_coach_valide(c.id, p_person)) as n_val,
      count(*) as n_total
    from courses c join course_coaches cc on cc.course_id = c.id and cc.coach_person_id = p_person and cc.statut = 'prevu'
    left join course_validation v on v.course_id = c.id and v.coach_person_id = p_person
    where c.course_date >= date_trunc('month', p_from) and c.course_date <= p_to and course_counts_standard(c.id)
    group by 1
  ),
  prof_h as (
    select to_char(d.day, 'YYYY-MM') as ym,
      count(*) filter (where ev.status='present' or etudes_day_complete(d.id)) as val_days,
      coalesce(sum(case when ev.status='present' then coalesce(ev.hours,4) when etudes_day_complete(d.id) then 4 else 0 end),0) as hours
    from etudes_day_profs dp join etudes_days d on d.id = dp.day_id
    left join etudes_day_validation ev on ev.day_id = d.id and ev.prof_person_id = p_person
    where dp.prof_person_id = p_person and d.day >= date_trunc('month', p_from) and d.day <= p_to
    group by 1
  )
  select m.ym, coalesce(ch.hours, 0), coalesce(ch.n_val, 0), coalesce(ch.n_total, 0), coalesce(ph.hours, 0), coalesce(ph.val_days, 0),
         (select cr.chf_per_hour from coach_rates cr where cr.person_id = p_person and cr.is_default limit 1),
         (select case when pe.salary_from is null or to_char(pe.salary_from, 'YYYY-MM') <= m.ym then pe.salary_monthly end from people pe where pe.id = p_person),
         -- db/262 : les extras sont des lignes détaillées, plus un montant libre.
         nullif(payroll_extra_total(p_person, m.ym), 0), s.net
  from months m
  left join coach_h ch on ch.ym = m.ym
  left join prof_h ph on ph.ym = m.ym
  left join salary_slips s on s.person_id = p_person and s.ym = m.ym
  where can_payroll(auth.uid())
  order by m.ym;
$function$;

create or replace function public.prive_adultes_month(p_ym text)
returns jsonb
language sql stable security definer set search_path to 'public'
as $function$
  with h as (
    select cc.coach_person_id as pid,
      round(sum(case
          when course_is_detailed(c.id) then coach_segment_minutes(c.id, cc.coach_person_id) / 60.0
          when exists (select 1 from attendance a where a.course_id = c.id and a.person_id = cc.coach_person_id and a.is_coach and a.status = 'present') or v.course_id is not null
            then extract(epoch from (c.end_time - c.start_time)) / 3600.0
          else 0 end)::numeric, 2) as hours,
      round(sum(extract(epoch from (c.end_time - c.start_time)) / 3600.0)::numeric, 2) as planned,
      count(*) filter (where course_coach_valide(c.id, cc.coach_person_id)) as n_val,
      count(*) as n_total,
      jsonb_agg(jsonb_build_object('date', c.course_date, 'start', to_char(c.start_time, 'HH24:MI'), 'end', to_char(c.end_time, 'HH24:MI'),
        'title', coalesce(nullif(c.title, ''), ct.name, 'Privé'),
        'hours', round((extract(epoch from (c.end_time - c.start_time)) / 3600.0)::numeric, 2),
        'validated', course_coach_valide(c.id, cc.coach_person_id)) order by c.course_date, c.start_time) as detail
    from courses c join course_coaches cc on cc.course_id = c.id and cc.statut = 'prevu'
    left join course_types ct on ct.id = c.course_type_id
    left join course_validation v on v.course_id = c.id and v.coach_person_id = cc.coach_person_id
    where to_char(c.course_date, 'YYYY-MM') = p_ym
      and course_hours_bucket(c.id) = 'prive_adultes'
    group by cc.coach_person_id
  )
  select case when can_hours(auth.uid())
    then coalesce((select jsonb_agg(jsonb_build_object('person_id', h.pid, 'name', pe.first_name || ' ' || pe.last_name,
           'hours', h.hours, 'planned', h.planned, 'courses', h.n_val, 'total_courses', h.n_total, 'detail', h.detail) order by pe.last_name)
           from h join people pe on pe.id = h.pid), '[]'::jsonb)
    else '[]'::jsonb end;
$function$;

commit;
