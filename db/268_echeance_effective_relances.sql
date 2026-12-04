-- db/268 — Un rappel accorde un NOUVEAU délai : la facture n'est plus « en
-- retard » tant que ce délai court.
--
-- ══ CE QUI N'ALLAIT PAS ══
-- « En retard » n'est pas un statut rangé quelque part : c'est une question
-- qu'on repose à chaque affichage — `due_date < aujourd'hui`. Or `due_date`
-- est l'échéance **imprimée sur la facture d'origine**, et elle ne bouge
-- jamais. Donc une famille relancée le 3 décembre avec dix jours pour payer
-- restait affichée « en retard » pendant ces dix jours, exactement comme
-- celle qui n'a jamais rien reçu. On réclamait un délai et on comptait la
-- personne en faute dans le même écran.
--
-- ══ LA RÈGLE ══
-- L'échéance qui compte est **la dernière accordée** : celle du dernier
-- rappel s'il y en a un, sinon celle de la facture.
--   • rappel envoyé      → échéance repoussée → sort des retards, revient à
--                          « à encaisser » ;
--   • échéance dépassée  → redevient en retard, et le rappel suivant monte
--                          d'un niveau (`prochain_niveau` le faisait déjà) ;
--   • payée              → `statut_reel` vaut 'payee' et elle sort de tout,
--                          quel que soit le niveau de rappel atteint.
-- Les trois demandes tiennent donc dans UNE colonne dérivée. Rien à cocher,
-- rien à tenir à jour, aucune tâche de fond : le seul fait qu'un rappel ait
-- été envoyé suffit, et il est déjà enregistré (`out_invoice_reminders`, avec
-- sa `due_date`, depuis toujours).
--
-- ⚠⚠ `out_invoices.due_date` n'est PAS touchée, et ne doit jamais l'être :
-- c'est la date imprimée sur le document que la famille a reçu. La réécrire
-- ferait mentir le PDF, et surtout `jours_retard` — « depuis combien de temps
-- cet argent est dû » — repartirait de zéro à chaque rappel, alors que c'est
-- précisément ce chiffre qui décide d'aller plus loin.
--
-- ⚠ On prend `max(due_date)` des rappels, pas celle du rappel de plus haut
-- niveau : si un 2ᵉ rappel accordait par erreur un délai plus court que le
-- 1ᵉʳ, on garde le délai le plus long. On ne met jamais quelqu'un en retard
-- plus tôt qu'on ne le lui a écrit.
--
-- ⚠ Effet immédiat, voulu : les 24 rappels partis le 03.12.2026 (dix jours,
-- échéance au 13.12) font passer 24 des 46 factures en retard à
-- « à encaisser » jusqu'au 13. Elles reviendront seules le 14.
--
-- ⚠ Les deux vues sont en `security_invoker=on` : elles doivent le rester,
-- sinon elles perceraient la RLS de `out_invoices` (cf. la note mémoire
-- « vues-rls-security-invoker »).

begin;

-- ── 1. L'échéance effective, dans la vue que tout le monde lit ─────────────
-- `create or replace view` n'autorise que l'AJOUT de colonnes en fin de
-- liste : l'ordre ci-dessous est donc contraint, les nouvelles colonnes
-- viennent après `statut_reel`.
create or replace view out_invoices_solde
with (security_invoker = on) as
select f.id, f.number, f.season_id, f.filiere, f.person_id, f.debtor_person_id,
       f.debtor_name, f.debtor_street, f.debtor_zip, f.debtor_city, f.debtor_email,
       f.label, f.instalment_no, f.instalment_total, f.amount, f.currency,
       f.issue_date, f.due_date, f.reference, f.account_id, f.status, f.sent_at,
       f.paid_at, f.pdf_path, f.note, f.created_by, f.created_at, f.items,
       f.tenant_id, f.product_id,
       coalesce(p.verse, 0::numeric) as verse,
       coalesce(a.avoir, 0::numeric) as avoir,
       f.amount - coalesce(a.avoir, 0::numeric) as du,
       f.amount - coalesce(a.avoir, 0::numeric) - coalesce(p.verse, 0::numeric) as reste,
       case
         when f.status = 'annulee' then 'annulee'
         when coalesce(a.avoir, 0::numeric) >= f.amount then 'annulee'
         when coalesce(p.verse, 0::numeric) <= 0::numeric then f.status
         when coalesce(p.verse, 0::numeric) >= (f.amount - coalesce(a.avoir, 0::numeric) - 0.005) then 'payee'
         else 'partielle'
       end as statut_reel,
       -- db/268 : le délai accordé par le dernier rappel.
       r.niveau   as rappel_niveau,
       r.dernier  as rappel_dernier,
       r.echeance as rappel_echeance,
       coalesce(r.echeance, f.due_date) as echeance_effective,
       -- « En retard » : une seule définition, lue partout (même principe que
       -- `etudes_jeunes_attendus` db/261 et `membres_cotisants` db/266).
       (f.status = 'envoyee'
        and coalesce(a.avoir, 0::numeric) < f.amount
        and f.amount - coalesce(a.avoir, 0::numeric) - coalesce(p.verse, 0::numeric) > 0.005
        and coalesce(r.echeance, f.due_date) is not null
        and coalesce(r.echeance, f.due_date) < current_date) as en_retard
  from out_invoices f
  left join (select invoice_id, sum(amount) as verse
               from out_invoice_payments group by invoice_id) p on p.invoice_id = f.id
  left join (select invoice_id, sum(amount) as avoir
               from out_invoice_credits  group by invoice_id) a on a.invoice_id = f.id
  left join (select invoice_id, max(level) as niveau, max(sent_at) as dernier,
                    max(due_date) as echeance
               from out_invoice_reminders group by invoice_id) r on r.invoice_id = f.id;

-- ── 2. La file des rappels suit la même échéance ───────────────────────────
create or replace view out_relances_a_envoyer
with (security_invoker = on) as
with r as (
  select invoice_id, count(*) as n, max(level) as niveau, max(sent_at) as dernier
    from out_invoice_reminders group by invoice_id
)
select s.id, s.number, s.debtor_name, s.debtor_email, s.debtor_person_id,
       s.debtor_street, s.debtor_zip, s.debtor_city, s.person_id, s.filiere,
       s.product_id, pr.name as produit,
       s.amount as montant_facture, s.verse, s.avoir, s.reste, s.currency,
       s.items, s.label, s.reference, s.account_id, s.issue_date, s.due_date,
       s.pdf_path, s.statut_reel,
       -- ⚠ Toujours compté depuis l'échéance D'ORIGINE : c'est l'ancienneté de
       -- la dette, pas le temps écoulé depuis le dernier courrier. Un rappel ne
       -- doit pas remettre ce compteur à zéro.
       current_date - s.due_date as jours_retard,
       coalesce(r.n, 0)::integer as rappels,
       r.dernier as dernier_rappel,
       least(coalesce(r.niveau, 0) + 1, 3) as prochain_niveau,
       o.relance_pause_jusqu,
       case
         when coalesce(r.niveau, 0) >= 3 then 'trois rappels envoyés'
         when o.relance_pause_jusqu is not null and o.relance_pause_jusqu >= current_date
           then 'en pause jusqu''au ' || to_char(o.relance_pause_jusqu::timestamptz, 'DD.MM.YYYY')
         -- ⚠ Garde-fou pour les rappels SANS échéance enregistrée (il n'y en a
         -- plus depuis que `impRelancer` écrit `due_date`, mais une ligne sans
         -- délai ferait réapparaître la facture le lendemain de l'envoi).
         when r.dernier is not null and s.rappel_echeance is null
              and r.dernier > now() - interval '10 days'
           then 'rappel envoyé le ' || to_char(r.dernier, 'DD.MM.YYYY')
         when coalesce(s.debtor_email, '') = '' then 'pas d''adresse e-mail'
         else null
       end as bloque,
       -- ⚠ `create or replace view` n'ajoute des colonnes qu'EN FIN de liste :
       -- `bloque` était la dernière, celle-ci passe donc après elle.
       s.echeance_effective
  from out_invoices_solde s
  join out_invoices o on o.id = s.id
  left join invoice_products pr on pr.id = s.product_id
  left join r on r.invoice_id = s.id
 -- Le filtre tient maintenant dans `en_retard` : facture envoyée, solde dû, et
 -- échéance effective dépassée. C'est la ligne qui fait sortir une facture de
 -- la file le temps du délai accordé, et l'y ramène quand il expire.
 where s.en_retard;

commit;
