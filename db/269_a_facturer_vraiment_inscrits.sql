-- 269 — « À facturer » ne liste que ceux qui ont vraiment une leçon
--
-- Le sous-onglet Factures › À facturer partait de role_periods : toute personne
-- portant une filière de la saison en cours, et dont la filière correspond à un
-- produit d'abonnement tarifé, y apparaissait. Or une filière, c'est une ligne
-- du répertoire — on la pose d'un clic depuis la fiche (cf. le bloc « Filière —
-- saison en cours », db/22.11.2026) — et ça ne dit pas que l'enfant vient aux
-- cours. Résultat : des fiches d'essai et des inscriptions mortes se
-- présentaient à facturer, dont deux fiches de démonstration à 1'990.— pièce.
--
-- Elles ne sautaient pas aux yeux : 87 des 91 lignes étaient justes, et c'est
-- précisément ce qui rendait la liste dangereuse — on la parcourt, tout semble
-- normal, et on prépare un lot qui contient une facture inventée.
--
-- La règle ajoutée est la plus littérale possible : au moins UNE leçon dans la
-- saison (course_participants × courses, bornée aux dates de la saison).
--
-- ⚠ On ne filtre VOLONTAIREMENT pas sur « vu récemment ». Huit personnes ont
-- suivi quelques séances en septembre puis ne sont plus revenues : elles
-- doivent probablement leur trimestre. Les sortir d'ici, ce serait effacer
-- 5'545.— de créances possibles sans que personne ne le décide. Un abandon se
-- constate et se facture (ou s'annule) à la main, il ne se devine pas.
--
-- ⚠ On ne touche pas non plus aux produits sans prix (Pro, Pro U18,
-- Sport-études) : ils étaient déjà hors de cette liste, leurs contrats étant
-- individuels.

create or replace function public.out_a_facturer()
 returns table(person_id uuid, nom text, filiere text, product_id uuid, produit text, prix numeric)
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  with saison as (
    select id, start_date, end_date from seasons
     where kind = 'juniors' and current_date between start_date and end_date
     order by start_date desc limit 1
  )
  select p.id, p.first_name || ' ' || p.last_name, rp.role::text, pr.id, pr.name, pr.price
    from role_periods rp
    join people p            on p.id = rp.person_id
    join invoice_products pr on pr.filiere = rp.role::text
                            and pr.active
                            and pr.kind = 'abonnement'
                            and pr.price is not null
   where can_billing(auth.uid())
     and rp.season_id = (select id from saison)
     -- Une filière dans le répertoire ne vaut pas une inscription.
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
