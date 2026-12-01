-- db/262 — 01.12.2026
-- La colonne « Extra » devient des LIGNES détaillées.
--
-- Pourquoi : l'extra était un seul montant libre par personne et par mois
-- (salary_slips.extra). Trois valeurs existaient en tout, dont une posée en
-- octobre dont plus personne ne sait de quoi elle est faite. Or il y a
-- maintenant des extras RÉCURRENTS et contractuels
-- à payer : un head coach qui part une journée de week-end suivre un tournoi
-- de nos joueurs touche 250 CHF brut par jour, et les heures hors contrat se
-- paient à l'heure. Un montant unique ne dit ni combien de jours, ni lesquels,
-- ni à quel tarif — donc ni le fiduciaire ni l'intéressé ne peuvent le
-- vérifier, et personne ne peut le saisir à notre place plus tard.
--
-- Une ligne = un motif, une quantité, un tarif. Le total du mois est leur
-- somme, et c'est ce que les fonctions de paie servent sous la clé « extra » :
-- rien ne change en aval (colonne Extra, décompte PDF, CSV, export fiduciaire,
-- person_pay_season), seul l'intérieur du chiffre devient lisible.
--
-- ⚠ `kind` est un TEXTE SOUS CONTRAINTE CHECK, pas un enum : ajouter un genre
-- au menu sans toucher la contrainte fait échouer chaque enregistrement sans
-- autre explication — même piège que cal_kind_connu (db/248) et hours_bucket
-- (db/258).
-- ⚠ `total_chf` est une colonne GÉNÉRÉE : qty × unit_chf ne peut pas dériver
-- du total affiché, et on ne peut pas enregistrer un total qui contredit ses
-- facteurs.
-- ⚠ salary_slips.extra n'est plus lu par personne après cette migration. Ses
-- trois valeurs sont reportées en lignes, puis la colonne est VIDÉE : la
-- laisser remplie alors que rien ne la lit, c'est garantir qu'un jour
-- quelqu'un la rebranchera et comptera tout en double.

create table if not exists public.payroll_extras (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references public.people(id) on delete cascade,
  ym text not null,
  kind text not null,
  label text,
  on_date date,
  qty numeric not null default 1,
  unit_chf numeric not null,
  total_chf numeric generated always as (round(qty * unit_chf, 2)) stored,
  created_at timestamptz not null default now(),
  created_by uuid default auth.uid(),
  constraint payroll_extras_kind_connu check (kind in ('tournoi', 'heures', 'autre')),
  constraint payroll_extras_ym_format check (ym ~ '^[0-9]{4}-[0-9]{2}$'),
  constraint payroll_extras_qty_positive check (qty > 0)
);

create index if not exists payroll_extras_pers_ym on public.payroll_extras (person_id, ym);

alter table public.payroll_extras enable row level security;

drop policy if exists pe_paie_lecture on public.payroll_extras;
create policy pe_paie_lecture on public.payroll_extras for select
  using (can_payroll(auth.uid()));
drop policy if exists pe_paie_ecriture on public.payroll_extras;
create policy pe_paie_ecriture on public.payroll_extras for all
  using (can_payroll(auth.uid())) with check (can_payroll(auth.uid()));

comment on table public.payroll_extras is
  'Extras de paie détaillés (jours de tournoi, heures hors contrat, autre). Remplace salary_slips.extra, qui n''est plus lu.';
comment on column public.salary_slips.extra is
  'OBSOLÈTE depuis db/262 : plus lu par aucune fonction. Les extras vivent dans payroll_extras.';
comment on column public.salary_slips.extra_note is
  'OBSOLÈTE depuis db/262 : le motif est le label de la ligne payroll_extras.';

-- Le total du mois pour une personne. Un seul endroit où la somme se fait.
create or replace function public.payroll_extra_total(p_person uuid, p_ym text)
returns numeric
language sql stable security definer
set search_path to 'public'
as $function$
  select coalesce(sum(total_chf), 0) from payroll_extras
   where person_id = p_person and ym = p_ym;
$function$;

grant execute on function public.payroll_extra_total(uuid, text) to authenticated;

-- Report des extras qui existaient, puis la colonne est vidée.
-- ⚠⚠ salary_slips a DEUX colonnes : extra ET extra_note, qui portait déjà le
-- motif en toutes lettres. La première version de cette migration ne reprenait
-- que le montant et écrivait « motif non enregistré » par-dessus des
-- explications qui existaient — dont le détail d'une régularisation de tarif.
-- Toujours chercher la colonne de commentaire avant de déclarer un motif perdu.
insert into public.payroll_extras (person_id, ym, kind, label, qty, unit_chf)
select s.person_id, s.ym, 'autre',
       coalesce(nullif(s.extra_note, ''), 'Reporté de l''ancienne colonne Extra (motif non enregistré)'),
       1, s.extra
  from public.salary_slips s
 where s.extra is not null and s.extra <> 0
   and not exists (select 1 from public.payroll_extras e
                    where e.person_id = s.person_id and e.ym = s.ym and e.kind = 'autre');

update public.salary_slips set extra = null where extra is not null;

-- Les deux seules fonctions qui lisaient salary_slips.extra lisent désormais
-- la somme des lignes. La clé « extra » garde son nom et son sens, donc la
-- colonne Extra, le décompte PDF, le CSV, l'export fiduciaire et
-- person_pay_season n'ont rien à changer. On ajoute « extra_n » = le nombre de
-- lignes, pour que la case puisse dire de combien de motifs le total est fait.
-- person_pay_season : s.extra devient nullif(payroll_extra_total(...), 0).
-- staff_hours_month_brut : nouvelle CTE extra_l (somme + nombre de lignes),
--   clés 'extra' et 'extra_n', plus une QUATRIÈME branche d'union dans
--   coach_all — une personne qui n'a QUE des extras ce mois-là n'avait aucune
--   ligne, et son extra ne se voyait nulle part. La branche écarte les profs du
--   mois, qui sortent déjà dans l'autre liste.
-- (Les deux corps complets sont dans la base ; ils ne diffèrent que par ces points.)
