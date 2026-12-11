-- 270 — Arrêter une filière en cours de saison, et savoir ce qui a été suivi
--
-- Jusqu'ici une filière ne pouvait que naître ou disparaître : le bloc
-- « Filière » de la fiche fait un insert ou un delete dans role_periods
-- (db/22.11.2026). Quand un enfant arrêtait en novembre, le secrétariat avait
-- donc le choix entre le laisser inscrit — et il se présentait à facturer à
-- l'année pleine — ou supprimer la ligne, ce qui effaçait du même coup le fait
-- qu'il avait suivi des cours pendant trois mois. Les deux sont faux, et c'est
-- la deuxième qui a été choisie six fois le 11.12.2026 : six enfants qui
-- avaient suivi de une à cinq séances ont quitté le fichier sans laisser de
-- trace de ce qui leur était dû.
--
-- `left_on` dit la date d'arrêt, `left_note` pourquoi. La ligne RESTE : la
-- filière a bien existé cette saison, et c'est ce qui permet de la facturer au
-- prorata plutôt qu'à l'année ou pas du tout.
--
-- ⚠ On ne calcule AUCUN prorata automatique, et c'est délibéré : le dénominateur
-- n'existe pas. Les cours ne sont créés que quelques semaines à l'avance (au
-- 11.12.2026 le planning s'arrête au 18.12), donc « séances prévues sur la
-- saison » vaudrait aujourd'hui 14 et en mars 90. Un prorata calculé là-dessus
-- serait faux sans prévenir. On rend ce qui est vérifiable — le nombre de
-- séances données jusqu'à l'arrêt — et le montant reste une décision humaine.
--
-- ⚠ `seances` compte les séances où l'enfant était INSCRIT, pas celles où il
-- était présent : une leçon à laquelle il ne vient pas a quand même été
-- fournie. `presences` est rendu à côté, pour ceux qui veulent trancher
-- autrement ; « en retard » y compte comme présent.

alter table role_periods add column if not exists left_on   date;
alter table role_periods add column if not exists left_note text;

comment on column role_periods.left_on is
  'Date d''arrêt en cours de saison. NULL = toujours inscrit. La ligne reste : voir db/270.';

create or replace function public.filiere_bilan(p_person uuid, p_season uuid)
 returns table(role_id uuid, role text, left_on date, seances int, presences int, derniere date)
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  select rp.id, rp.role::text, rp.left_on,
    (select count(*)::int
       from course_participants cp join courses c on c.id = cp.course_id
      where cp.child_person_id = rp.person_id
        and c.course_date >= s.start_date
        and c.course_date <= least(coalesce(rp.left_on, current_date), s.end_date, current_date)),
    (select count(*)::int
       from course_participants cp
       join courses c    on c.id = cp.course_id
       join attendance a on a.course_id = c.id and a.person_id = rp.person_id and not a.is_coach
      where cp.child_person_id = rp.person_id
        and a.status in ('present', 'late')
        and c.course_date >= s.start_date
        and c.course_date <= least(coalesce(rp.left_on, current_date), s.end_date, current_date)),
    (select max(c.course_date)
       from course_participants cp join courses c on c.id = cp.course_id
      where cp.child_person_id = rp.person_id
        and c.course_date >= s.start_date
        and c.course_date <= least(coalesce(rp.left_on, current_date), s.end_date, current_date))
    from role_periods rp
    join seasons s on s.id = rp.season_id
   where can_membres(auth.uid())
     and rp.person_id = p_person
     and rp.season_id = p_season;
$function$;

revoke execute on function public.filiere_bilan(uuid, uuid) from public;
grant  execute on function public.filiere_bilan(uuid, uuid) to authenticated;

-- « À facturer » montre l'arrêt plutôt que de masquer la personne.
--
-- ⚠ Un arrêt ne doit PAS sortir quelqu'un de la liste : il a suivi des cours,
-- il doit probablement un prorata, et l'écarter d'ici reviendrait à effacer la
-- créance en silence — c'est exactement le travers corrigé par db/269 dans
-- l'autre sens. On rend `left_on` et le nombre de séances ; le montant reste
-- choisi à la main dans « Facturer seul ».

create or replace function public.out_a_facturer()
 returns table(person_id uuid, nom text, filiere text, product_id uuid, produit text, prix numeric,
               left_on date, seances int)
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  with saison as (
    select id, start_date, end_date from seasons
     where kind = 'juniors' and current_date between start_date and end_date
     order by start_date desc limit 1
  )
  select p.id, p.first_name || ' ' || p.last_name, rp.role::text, pr.id, pr.name, pr.price,
         rp.left_on,
         (select count(*)::int
            from course_participants cp join courses c on c.id = cp.course_id
           where cp.child_person_id = rp.person_id
             and c.course_date >= (select start_date from saison)
             and c.course_date <= least(coalesce(rp.left_on, current_date),
                                        (select end_date from saison), current_date))
    from role_periods rp
    join people p            on p.id = rp.person_id
    join invoice_products pr on pr.filiere = rp.role::text
                            and pr.active
                            and pr.kind = 'abonnement'
                            and pr.price is not null
   where can_billing(auth.uid())
     and rp.season_id = (select id from saison)
     and exists (
       select 1 from course_participants cp
         join courses c on c.id = cp.course_id
        where cp.child_person_id = rp.person_id
          and c.course_date between (select start_date from saison)
                                and (select end_date   from saison)
     )
     and not exists (
       select 1 from out_invoices f
        where f.person_id = rp.person_id
          and f.product_id = pr.id
          and f.status <> 'annulee'
     )
   order by 2;
$function$;

-- ⚠⚠ Le `drop` ci-dessus était obligatoire (le type de retour change), et il
-- REMET les droits à zéro : Supabase a des default privileges qui redonnent
-- EXECUTE à `anon` sur toute fonction neuve du schéma public. Un
-- `create or replace` conserve les droits, un `drop` + `create` non — et la
-- fonction s'est bien retrouvée ouverte à anon, donc à quiconque a la clé
-- publiable, pendant le temps de la migration. C'est le piège de db/265 pris
-- par l'autre bout : là-bas `revoke from anon` ne faisait rien parce que le
-- droit venait de PUBLIC ; ici révoquer PUBLIC ne suffit pas parce que anon a
-- un droit propre. Il faut les deux, et surtout CONTRÔLER avec
-- has_function_privilege plutôt que de croire l'ordre réussi.

revoke execute on function public.out_a_facturer()            from anon;
revoke execute on function public.filiere_bilan(uuid, uuid)   from anon;
