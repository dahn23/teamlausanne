-- db/265 — 02.12.2026
-- Des fonctions SECURITY DEFINER rendaient des données à qui n'a pas de compte.
--
-- Suite de l'alerte Supabase (db/264). L'alerte ne portait que sur une table,
-- mais l'audit des 292 fonctions SECURITY DEFINER a montré pire : 148 étaient
-- exécutables par `anon`, c'est-à-dire par quiconque possède la clé publiable
-- — laquelle est dans config.js, donc dans le navigateur de tout le monde.
--
-- Cinq rendaient vraiment des données, vérifié en les appelant de l'extérieur :
--   dash_group(roles)   → NOMS DE JUNIORS, retards et absences   (le pire)
--   dash_prospects()    → noms et identifiants de prospects
--   dash_mail()         → boîtes mail et volumes reçus
--   dash_general()      → activité interne, qui a modifié quoi
--   gz_till_balance()   → solde de la caisse GameZone
-- Plus payroll_extra_total(), qui rendait un montant de paie pour n'importe
-- quelle personne, et propagate_prospect_distances(), un UPDATE en masse
-- déclenchable par un inconnu.
--
-- ⚠⚠ DEUX PIÈGES, tous deux capables de faire casser le site public si on
-- corrige à la hache :
--
-- 1. **Les prédicats booléens sont appelés DANS les policies.** Presque toutes
--    les policies sont écrites pour le rôle `public` — donc évaluées aussi pour
--    un visiteur anonyme — et appellent `is_staff(auth.uid())`,
--    `can_billing(...)`, `has_role(...)`. PostgreSQL évalue TOUTES les policies
--    permissives d'une table : si anon perd l'EXECUTE sur l'une d'elles,
--    l'appel lève « permission denied » au lieu de rendre false, et la requête
--    entière échoue. La grille publique des réservations serait tombée, avec
--    une erreur ne désignant rien. → On NE TOUCHE PAS aux petits prédicats :
--    sans session ils rendent false, ils ne divulguent rien.
--
-- 2. **Révoquer à `anon` ne suffit pas quand le droit est donné à PUBLIC.**
--    anon et authenticated en héritent. `revoke ... from anon` passe alors sans
--    erreur et sans effet — constaté ici sur propagate_prospect_distances, qui
--    restait ouverte après un premier revoke. Il faut révoquer à **public**,
--    puis re-donner explicitement à qui en a besoin. Et toujours vérifier avec
--    has_function_privilege, jamais se fier au fait que l'ordre a réussi.
--
-- ⚠ Les cinq morceaux du tableau de bord n'ont PAS eu besoin d'une garde
-- interne : seul `dashboard_data()` les appelle, et il porte déjà la sienne
-- (head_coach / admin / superadmin). Un appel interne depuis une fonction
-- DEFINER s'exécute sous le propriétaire, donc leur retirer le droit
-- d'exécution ne casse rien — vérifié, dashboard_data() rend toujours ses
-- 20 ko. C'est la correction la moins risquée : zéro ligne de logique touchée.
--
-- ⚠ `propagate_prospect_distances` n'a pas non plus de garde interne, et c'est
-- voulu : seule la fonction edge « prospects-import » l'appelle, avec la clé de
-- SERVICE, qui n'a pas d'utilisateur — une garde sur auth.uid() l'aurait
-- bloquée. Le service_role n'est pas soumis à ces droits, donc le revoke suffit.

-- ---- 1. Gardes internes, là où la fonction est appelée directement ----

create or replace function public.gz_till_balance()
returns numeric language plpgsql stable security definer set search_path to 'public' as $$
begin
  -- Même règle que la table gz_caisse_ledger, dont la policy est is_gz_official.
  if not (is_gz_official(auth.uid()) or is_admin(auth.uid())) then
    raise exception 'Accès refusé.';
  end if;
  return (select coalesce(sum(amount), 0) from gz_caisse_ledger);
end $$;

create or replace function public.payroll_extra_total(p_person uuid, p_ym text)
returns numeric language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not can_payroll(auth.uid()) then raise exception 'Accès refusé.'; end if;
  return (select coalesce(sum(total_chf), 0) from payroll_extras
           where person_id = p_person and ym = p_ym);
end $$;

create or replace function public.list_members()
returns table(person_id uuid, full_name text)
language plpgsql stable security definer set search_path to 'public' as $$
begin
  if auth.uid() is null then return; end if;
  return query
    select p.id, p.first_name || ' ' || p.last_name
      from people p
     where p.is_active and p.category = 'membre'
     order by p.last_name, p.first_name;
end $$;

create or replace function public.discussions_non_lus()
returns integer language plpgsql stable security definer set search_path to 'public' as $$
begin
  if auth.uid() is null then return 0; end if;
  return (select coalesce(sum(d.non_lus), 0)::integer from discussions_list() d);
end $$;

-- ops_log_write avait déjà la bonne garde ; sa voisine ne l'avait pas, et on
-- pouvait écrire une ligne de journal au nom de n'importe qui.
create or replace function public.ops_log_named(p_action text, p_name text)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if auth.uid() is null or not is_staff(auth.uid()) then return; end if;
  insert into public.ops_log(action, by_name) values (p_action, nullif(p_name,''));
end $$;

-- ---- 2. Droits d'exécution ----

-- Fermées à tout le monde : appelées uniquement depuis d'autres fonctions
-- DEFINER, ou depuis une fonction edge avec la clé de service.
revoke execute on function dash_club()        from public, anon, authenticated;
revoke execute on function dash_group(text[]) from public, anon, authenticated;
revoke execute on function dash_mail()        from public, anon, authenticated;
revoke execute on function dash_prospects()   from public, anon, authenticated;
revoke execute on function dash_general()     from public, anon, authenticated;
revoke execute on function payroll_extra_total(uuid, text)   from public, anon, authenticated;
revoke execute on function ops_log_named(text, text)         from public, anon, authenticated;
revoke execute on function phys_band(uuid, numeric, text, integer) from public, anon, authenticated;
revoke execute on function etudes_jeunes_attendus(uuid)      from public, anon, authenticated;
revoke execute on function etudes_jeunes_manquants(uuid)     from public, anon, authenticated;
revoke execute on function propagate_prospect_distances()    from public, anon, authenticated;

-- Fermées aux inconnus, gardées pour les personnes connectées.
revoke execute on function gz_till_balance()      from public, anon;
grant  execute on function gz_till_balance()      to authenticated;
revoke execute on function list_members()         from public, anon;
grant  execute on function list_members()         to authenticated;
revoke execute on function discussions_non_lus()  from public, anon;
grant  execute on function discussions_non_lus()  to authenticated;
revoke execute on function portal_news()          from public, anon;
grant  execute on function portal_news()          to authenticated;
revoke execute on function portal_photos(integer) from public, anon;
grant  execute on function portal_photos(integer) to authenticated;
revoke execute on function portal_photo_asks()    from public, anon;
grant  execute on function portal_photo_asks()    to authenticated;
revoke execute on function portal_player_youths() from public, anon;
grant  execute on function portal_player_youths() to authenticated;
revoke execute on function portal_week_etudes(date, date) from public, anon;
grant  execute on function portal_week_etudes(date, date) to authenticated;

-- ---- Ce qui reste ouvert à anon, et pourquoi ----
--   lo_*                      l'app du Lausanne Open n'a aucun compte ; les
--                             écritures sont protégées par mot de passe bcrypt
--                             (lo_check_pwd + pg_sleep sur échec) ou par un
--                             jeton de capacité vérifié ligne à ligne.
--   agenda_public, news_public, gz_public_*   le site public les affiche.
--   newsletter_unsubscribe    le lien de désinscription d'un mail.
--   ops_log_smart             les pages « receiver » (gz-receiver et consorts)
--                             tournent SANS session : la fermer supprimerait
--                             leur journalisation. Elle n'écrit qu'une ligne de
--                             journal — à revoir si ces pages passent un jour
--                             derrière une connexion.
--   les prédicats booléens    voir le piège n° 1 ci-dessus.
--
-- Vérifié de l'extérieur avec la clé publiable, après coup :
--   dash_group / dash_prospects / dash_mail / dash_general / dash_club,
--   gz_till_balance, payroll_extra_total, propagate_prospect_distances,
--   list_members                                   → 401
--   agenda_public, news_public, gz_public_seasons,
--   lo_tab_enabled, courts, court_bookings         → 200
-- Et côté console, connecté : dashboard_data() rend toujours ses 20 ko.

-- ---- 02.12.2026, plus tard : la table de sauvegarde est supprimée ----
-- db/264 l'avait rendue invisible ; elle n'avait plus de raison d'être.
-- Contrôlé juste avant : les 105 réservations existent toujours et portent
-- toutes la couleur voulue (une seule couleur distincte), donc le retour en
-- arrière qu'elle gardait n'a plus d'objet. Son nom portait par ailleurs un
-- patronyme, qui disparaît avec elle.
drop table public._couleurs_schumacher_avant;
-- Après quoi : aucune table du schéma public n'est sans RLS.
