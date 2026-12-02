-- db/264 — 02.12.2026
-- Une table de sauvegarde posée dans `public` est LISIBLE PAR TOUT LE MONDE.
--
-- Supabase a envoyé une alerte « Table publicly accessible / CRITICAL » :
-- `_couleurs_schumacher_avant`, la table de secours créée par db/254 avant de
-- recolorer 105 réservations, n'avait pas de RLS. Dans `public`, une table
-- sans RLS est servie par PostgREST à quiconque possède la clé publiable —
-- qui est dans `config.js`, donc dans le navigateur de n'importe qui.
--
-- Ce qui était exposé : 105 lignes (identifiant de réservation, couleur,
-- date, intitulé) couvrant le 19.10.2026 → 08.04.2027, toutes au même nom.
-- Soit l'agenda d'un locataire nominatif, lisible sans compte, pendant neuf
-- jours. Pas de mineur, pas de finance, mais un nom et ses horaires.
--
-- ⚠⚠ **Les 40 et quelques tables du socle sont protégées parce qu'on y a
-- pensé une par une.** Une table créée en passant — sauvegarde avant
-- migration, table d'essai, import temporaire — ne reçoit rien et personne ne
-- la relit. C'est exactement ce qui s'est produit : db/254 l'a créée en deux
-- lignes au milieu d'une correction de couleur.
--
-- Donc, règle : **toute table créée dans `public`, même jetable, sort avec
-- `enable row level security` dans la même migration.** Sans policy, elle
-- devient invisible à la clé publique et reste lisible par le service_role,
-- ce qui est tout ce qu'une sauvegarde demande.

alter table public._couleurs_schumacher_avant enable row level security;
revoke all on public._couleurs_schumacher_avant from anon, authenticated;

-- Vérifié de l'extérieur avec la clé publiable : 401 / 42501 sur cette table,
-- 200 sur `courts` (la lecture publique normale continue de marcher).
--
-- Contrôle à relancer après toute migration qui crée une table :
--   select c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
--    where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity;
-- Doit ne rien rendre.
