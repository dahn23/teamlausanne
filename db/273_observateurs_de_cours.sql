-- =====================================================================
--  db/273 — Observateurs de cours (21.12.2026)
-- =====================================================================
-- Quentin Mege devient responsable de l'école de tennis : il continue à
-- coacher, mais il OBSERVE aussi des séances des autres. On veut savoir
-- où il est, et compter ces heures.
--
-- ⚠⚠ Un observateur n'est PAS un coach, et surtout PAS une ligne dans
-- course_coaches : il y serait payé la DURÉE ENTIÈRE du cours et la grille
-- l'afficherait comme l'encadrant de la séance. C'est le piège de db/263 —
-- un même objet ne peut pas porter deux règles de paie. D'où une table à part.
--
-- ⚠ La durée OBSERVÉE n'est pas celle du cours : on peut regarder 45 min
-- d'une séance de 2 h. D'où `minutes`, saisi par observateur, et non un
-- simple lien comme course_coaches.
--
-- ⚠⚠ Pourquoi ça ne paie QUE les gens payés à l'heure, sans aucun cas
-- particulier : le montant se calcule `salary ?? hours × rate` (heAmount,
-- admin.js — règle unique du décompte, du PDF, du CSV et de l'export
-- fiduciaire). Un salarié au fixe voit donc ses heures monter sans que son
-- brut bouge d'un centime. Quentin (45.–/h) est payé ; Mariano Palena et
-- Mark Gattiker (fixes) ne le sont pas. Décision de Dan, 21.12.2026.
--
-- ⚠ On ne filtre PAS sur course_counts_standard : observer une leçon privée
-- reste du travail pour l'académie — c'est le coach qu'on supervise, pas
-- l'élève, et c'est l'académie qui demande la supervision.
--
-- ⚠ Vérifié après coup : le décompte de décembre 2026, déjà envoyé à la
-- fiduciaire, est INCHANGÉ (223.75 h · 9'368.75 + 27'016 + 1'628 = 38'012.75).
-- Aucune observation n'existant, les quatre totaux sont identiques au centime.

-- ---- 1. Les deux tables ----
create table if not exists course_observers (
  course_id  uuid not null references courses(id) on delete cascade,
  person_id  uuid not null references people(id)  on delete cascade,
  minutes    int  not null default 0 check (minutes >= 0 and minutes <= 600),
  created_at timestamptz not null default now(),
  created_by uuid,
  primary key (course_id, person_id)
);
create index if not exists course_observers_person_idx on course_observers(person_id);

create table if not exists plan_template_course_observers (
  template_course_id uuid not null references plan_template_courses(id) on delete cascade,
  person_id          uuid not null references people(id) on delete cascade,
  minutes            int  not null default 0 check (minutes >= 0 and minutes <= 600),
  primary key (template_course_id, person_id)
);

-- ---- 2. RLS ----
-- ⚠⚠ Une policy sans `to` vise PUBLIC, donc anon : `using (true)` aurait servi
-- toutes les observations à quiconque a la clé publiable, qui est dans
-- config.js (db/264). cc_read, qu'on recopiait, est `to authenticated` — ça ne
-- se voit pas dans `qual`, seulement dans `roles`. Erreur commise puis
-- corrigée ici, et vérifiée DE L'EXTÉRIEUR : une ligne existait, curl avec la
-- clé publiable rendait bien [].
alter table course_observers enable row level security;
alter table plan_template_course_observers enable row level security;
create policy co_read  on course_observers for select to authenticated using (true);
create policy co_write on course_observers for all to authenticated
  using      (is_head(auth.uid()) or has_role(auth.uid(), 'secretaire'))
  with check (is_head(auth.uid()) or has_role(auth.uid(), 'secretaire'));
create policy ptco_obs_all on plan_template_course_observers for all to authenticated
  using (peut_semaine_type(auth.uid())) with check (peut_semaine_type(auth.uid()));

-- ---- 3. Qui peut être observateur ----
-- person_roles.role est du TEXTE libre, sans CHECK : pas de contrainte à
-- mettre à jour (contrairement à cal_kind_connu, hours_bucket, payroll_extras.kind).
insert into person_roles (person_id, role)
select p.id, 'observateur' from people p
where (p.last_name, p.first_name) = ('Mege','Quentin')   -- seul observateur pour l'instant (Dan, 21.12.2026)
on conflict do nothing;

-- ---- 4. staff_hours_month_brut : les heures d'observation entrent au décompte
-- CTE obs_h + 'obs_hours'/'obs_n' dans le JSON + hours = coach + obs.
-- ⚠ QUATRIÈME branche d'union (cf. db/262) : quelqu'un qui n'a QUE des
-- observations ce mois-là n'aurait AUCUNE ligne, et ses heures ne se verraient
-- nulle part. La branche exclut les profs du mois, déjà servis par l'autre liste.
-- (définition complète appliquée en base — voir pg_get_functiondef)

-- ---- 5. my_hours_month : l'observateur voit ses propres heures ----
-- 'obs_hours' / 'obs_n'. Sans ça, Quentin verrait son total monter dans Heures
-- sans trouver nulle part d'où viennent les heures en question.

-- ---- 6. plan_semaine_appliquer : recopie les observateurs ----
-- insert into course_observers ... select from plan_template_course_observers.
-- ⚠ Sans cette ligne on planifierait les observations dans le brouillon et
-- elles disparaîtraient en silence à l'application — exactement ce que db/252
-- a corrigé pour les réservations hors cours.
