-- db/266 — 02.12.2026
-- « Membre » avait DEUX définitions sur le même écran, dont une morte.
--
-- Page Réservation, à deux lignes d'intervalle :
--   is_paid_member()  → role_periods (role='membre', paid=true, saison
--                       'cotisation' couvrant aujourd'hui) — la bonne règle,
--                       celle qui décide du TARIF membre.
--   list_members()    → people.category = 'membre' — une colonne MORTE :
--                       remplie pour 1 personne sur 1 480, et cette unique
--                       valeur est 'staff'. Elle rendait donc toujours zéro.
--
-- Conséquence : la liste déroulante « — Choisir un membre — », qui sert à
-- nommer son partenaire de jeu, est vide depuis toujours. Personne ne l'avait
-- vu parce que **le parcours de réservation en libre-service n'a jamais
-- servi** : les 2 627 lignes de court_bookings sont des `cours` ou des
-- `hiver`, créées depuis la console. Pas une seule réservation `libre`.
--
-- L'intention étant de reprendre la gestion des réservations de membres dans
-- ce système (et d'abandonner l'outil actuel), les deux moitiés doivent dire
-- la même chose le jour où ça s'ouvrira.
--
-- D'où `membres_cotisants()` : UNE définition, deux lectrices. Même principe
-- que `etudes_jeunes_attendus` (db/261) — quand deux écrans répondent à la
-- même question, la réponse s'écrit à un seul endroit.
--
-- ⚠ La règle de `is_paid_member` n'est pas modifiée d'un iota : elle est
-- extraite telle quelle. Seule `list_members` change de source.
-- ⚠ `membres_cotisants()` n'est exécutable NI par anon NI par les connectés :
-- elle ne sert qu'à l'intérieur des deux autres, qui sont DEFINER (un appel
-- interne s'exécute sous le propriétaire).
-- ⚠⚠ Ceci ne remplit RIEN tout seul : il n'y a aujourd'hui **aucun membre
-- cotisant enregistré** (une seule ligne 'membre' dans toute la base, et elle
-- est `paid = false`). Tant que les membres ne sont pas saisis — fiche ›
-- Saisons, saison de cotisation en cours, cochée payée — la liste reste vide
-- et tout le monde est au tarif externe. C'est de la donnée à saisir, pas du
-- code à écrire.

create or replace function public.membres_cotisants()
returns setof uuid language sql stable security definer set search_path to 'public' as $$
  select rp.person_id
    from role_periods rp
    join seasons s on s.id = rp.season_id and s.kind = 'cotisation'
                  and current_date between s.start_date and s.end_date
   where rp.role = 'membre' and rp.paid = true;
$$;
revoke execute on function membres_cotisants() from public, anon, authenticated;

create or replace function public.is_paid_member()
returns boolean language sql stable security definer set search_path to 'public' as $$
  select exists (
    select 1 from membres_cotisants() m
      join profiles pr on pr.person_id = m
     where pr.user_id = auth.uid());
$$;

create or replace function public.list_members()
returns table(person_id uuid, full_name text)
language plpgsql stable security definer set search_path to 'public' as $$
begin
  if auth.uid() is null then return; end if;
  return query
    select p.id, p.first_name || ' ' || p.last_name
      from people p
      join membres_cotisants() m on m = p.id
     where coalesce(p.is_active, true)
     order by p.last_name, p.first_name;
end $$;

revoke execute on function is_paid_member() from public, anon;
grant  execute on function is_paid_member() to authenticated;
revoke execute on function list_members()   from public, anon;
grant  execute on function list_members()   to authenticated;

-- Vérifié dans une transaction annulée ensuite : en marquant l'unique ligne
-- 'membre' comme payée, list_members() rend bien cette personne et
-- is_paid_member() reste false pour quelqu'un d'autre. Rollback confirmé,
-- rien n'est resté en base.
