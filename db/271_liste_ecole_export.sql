-- db/271 — « Qui est dans l'école cette saison », pour export Excel (11.12.2026)
--
-- Pourquoi une fonction et pas une requête dans la console : la liste croise
-- quatre sources qui ne disent pas la même chose, et c'est précisément ce
-- croisement qu'on veut pouvoir relire.
--   · role_periods       → la filière (seule source de vérité, cf. db/261, db/266)
--   · course_participants → les séances où la personne est inscrite
--   · attendance         → celles où elle est venue
--   · out_invoices (+ paiements) → ce qui est facturé et ce qui est rentré
--
-- ⚠ On part de l'UNION « a une filière » ∪ « a au moins une séance ». Partir de
-- la seule filière perdrait les six fiches dont le role_period a été supprimé
-- alors que leurs séances existent encore ; partir des seules séances perdrait
-- les 42 adultes et les inscrits qui n'ont pas encore commencé. Les deux
-- ensembles se recoupent mal, et chacun seul donne une liste fausse.
--
-- ⚠ La colonne « jours » n'est PAS un horaire : c'est le relevé de ce qui a eu
-- lieu (« Lun x12, Mer x10 »). Un jour n'y figure qu'à partir de 2 séances,
-- sinon un rattrapage isolé se lirait comme un jour d'entraînement.
--
-- ⚠ `facture` exclut les factures annulées (101 en base) mais PAS les
-- acomptes : out_invoice_payments vit à côté de out_invoices.amount, qui ne
-- bouge pas (cf. CLAUDE.md, envoi automatique du 20).

create or replace function public.liste_ecole_saison()
returns table (
  nom text, prenom text, filiere text, jours text, jours_sem int,
  seances int, presences int, a_venir int, premiere date, derniere date,
  arrete_le date, facture numeric, verse numeric, solde numeric,
  a_envoyer int, contact text
)
language sql
stable
security definer
set search_path to 'public'
as $function$
  with saison as (
    select id, start_date, end_date from seasons
     where kind = 'juniors' and current_date between start_date and end_date
     order by start_date desc limit 1),
  gens as (
    select rp.person_id as pid from role_periods rp
     where rp.season_id = (select id from saison)
    union
    select cp.child_person_id from course_participants cp
      join courses c on c.id = cp.course_id
     where c.course_date between (select start_date from saison)
                             and (select end_date   from saison)),
  fil as (
    select rp.person_id, string_agg(rp.role, ', ' order by rp.role) f,
           max(rp.left_on) a
      from role_periods rp where rp.season_id = (select id from saison)
     group by 1),
  seanc as (
    select cp.child_person_id pid, count(*) s,
           count(*) filter (where at.status in ('present','late')) pr,
           count(*) filter (where c.course_date >= current_date) av,
           min(c.course_date) d1, max(c.course_date) d2
      from course_participants cp
      join courses c on c.id = cp.course_id
      left join attendance at on at.course_id = c.id
            and at.person_id = cp.child_person_id and not at.is_coach
     where c.course_date between (select start_date from saison)
                             and (select end_date   from saison)
     group by 1),
  jours as (
    select pid, string_agg(j, ', ' order by dw) j, count(*) nj from (
      select cp.child_person_id pid, extract(isodow from c.course_date)::int dw,
             (array['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'])
               [extract(isodow from c.course_date)::int] || ' x' || count(*) j
        from course_participants cp join courses c on c.id = cp.course_id
       where c.course_date between (select start_date from saison)
                               and (select end_date   from saison)
       group by 1, 2 having count(*) >= 2) t
     group by pid),
  argent as (
    select f.person_id pid,
           coalesce(sum(f.amount) filter (where f.status <> 'annulee'), 0) fa,
           coalesce(sum((select coalesce(sum(y.amount), 0)
                           from out_invoice_payments y where y.invoice_id = f.id))
                    filter (where f.status <> 'annulee'), 0) ve,
           count(*) filter (where f.status = 'a_envoyer') ae
      from out_invoices f group by 1)
  select p.last_name, p.first_name, coalesce(fil.f, ''), coalesce(jours.j, ''),
         coalesce(jours.nj, 0)::int, coalesce(seanc.s, 0)::int,
         coalesce(seanc.pr, 0)::int, coalesce(seanc.av, 0)::int,
         seanc.d1, seanc.d2, fil.a,
         coalesce(argent.fa, 0), coalesce(argent.ve, 0),
         coalesce(argent.fa, 0) - coalesce(argent.ve, 0),
         coalesce(argent.ae, 0)::int, coalesce(p.email, '')
    from gens g
    join people p on p.id = g.pid
    left join fil    on fil.person_id = g.pid
    left join seanc  on seanc.pid     = g.pid
    left join jours  on jours.pid     = g.pid
    left join argent on argent.pid    = g.pid
   where can_membres(auth.uid())
   order by p.last_name, p.first_name;
$function$;

-- ⚠⚠ db/265 : Supabase redonne l'EXECUTE à anon sur toute fonction neuve de
-- `public`, et la clé publiable est dans config.js. Sans ce revoke, cette
-- liste — noms de mineurs, contacts des familles, montants — serait lisible
-- sans compte. Révoquer à `public` ne suffit pas : anon a sa propre entrée.
revoke execute on function public.liste_ecole_saison() from anon;
revoke execute on function public.liste_ecole_saison() from public;
grant  execute on function public.liste_ecole_saison() to   authenticated;
