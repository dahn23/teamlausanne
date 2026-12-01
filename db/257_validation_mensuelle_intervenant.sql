-- =====================================================================
-- 257 — « C'est bien ça qu'il touche » : une validation par intervenant
--                                                            01.12.2026
-- =====================================================================
-- L'écran Heures savait déjà dire deux choses, et il en manquait une
-- troisième — la seule qui engage :
--   · « 25/26 » — combien de séances ont leur appel fait. C'est un état de
--     fait, calculé, personne ne le décide ;
--   · « payé »  — le virement est parti (payroll_payments).
-- Entre les deux il manquait le moment où quelqu'un REGARDE le mois d'un
-- intervenant et dit : d'accord, c'est ce montant-là. Sans cette marque, on
-- recommençait la lecture à chaque passage et rien ne distinguait « pas
-- encore regardé » de « regardé et bon ».
--
-- ⚠ `heures` et `montant` sont un INSTANTANÉ de ce qui a été approuvé, pas
-- une copie décorative. Si une séance est validée ou annulée après coup, le
-- total change et la marque devient un mensonge silencieux — la console
-- compare donc les deux et affiche « approuvé à 24,25 h, aujourd'hui
-- 25,25 h ». Même esprit que payroll_drift au niveau du mois.
--
-- ⚠ La porte est `can_payroll` et non `can_hours` : voir les heures de
-- l'équipe et décider de ce qu'on verse sont deux droits différents.
-- =====================================================================

create table if not exists payroll_coach_ok (
  ym            text not null,
  person_id     uuid not null references people(id) on delete cascade,
  heures        numeric not null,
  montant       numeric,
  validated_at  timestamptz not null default now(),
  validated_by  uuid references auth.users(id),
  primary key (ym, person_id)
);

alter table payroll_coach_ok enable row level security;
drop policy if exists pco_all on payroll_coach_ok;
create policy pco_all on payroll_coach_ok for all
  using (can_payroll(auth.uid())) with check (can_payroll(auth.uid()));
