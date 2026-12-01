-- db/263 — 01.12.2026
-- « Privé » portait deux choses qui ne se paient pas pareil.
--
-- db/258 a sorti le type « Privé » du décompte : une leçon particulière est
-- payée par l'élève, pas par l'académie. Juste — sauf que 22 des 26 cours
-- classés « Privé » n'étaient pas des leçons particulières : ce sont deux
-- groupes hebdomadaires de QUATRE joueurs, encadrés par l'académie et payés
-- par elle, mardi 19h15 et vendredi 20h15, depuis la rentrée.
--
-- Conséquence silencieuse : en excluant le type entier, db/258 a retiré du
-- décompte de novembre 150.– à un coach et 90.– à un autre — dans l'autre
-- sens que le problème qu'il corrigeait, et sans que rien ne le signale. Le
-- mois n'était pas encore payé, donc rien n'est parti de travers.
--
-- Un type ne peut pas porter deux règles de paie. D'où « Groupe Réfugiés »,
-- en `standard`, et « Privé » qui retrouve son sens littéral : une leçon
-- particulière, que l'académie ne paie pas. Les 4 vrais cours particuliers
-- (deux coachs, un joueur chacun) y restent.
--
-- ⚠ Le repérage se fait par les JOUEURS, pas par leur nombre. Les huit
-- joueurs des deux groupes ne paraissent dans AUCUN autre type de cours —
-- vérifié avant de s'y fier — donc leur présence identifie la séance sans
-- ambiguïté. Compter « 3 joueurs ou plus » aurait laissé derrière un soir où
-- deux seulement sont venus, et cette séance-là serait restée impayée sans
-- que personne ne la cherche.
--
-- ⚠ Effet de bord à surveiller : la régularisation de tarif de novembre
-- (payroll_extras, Entraîneur C obtenu le 16.11) compte les heures PAYÉES du
-- 1er au 15. Elle est passée de 15 h à 14 h avec db/258, puis de 14 h à 15 h
-- avec cette migration — la séance du 10.11 est sortie du décompte puis y est
-- rentrée. Toute ligne d'extra calculée sur un volume d'heures doit être
-- relue après un changement de `hours_bucket`.

insert into course_types (name, color, hours_bucket, note)
values ('Groupe Réfugiés', '#0369a1', 'standard',
        'Groupes hebdomadaires de 4 joueurs, encadrés par l''académie et payés par elle. '
        || 'Sortis du type « Privé » le 01.12.2026 : « Privé » désigne une leçon particulière, '
        || 'que l''académie ne paie pas, et le même type ne peut pas porter les deux règles.')
on conflict do nothing;

-- Les huit joueurs des deux groupes, repérés sur les séances à 3 joueurs ou
-- plus ; puis TOUTE séance « Privé » où l'un d'eux figure change de type.
with g8 as (
  select distinct cp.child_person_id as pid
  from courses c
  join course_types ct on ct.id = c.course_type_id and ct.name = 'Privé'
  join course_participants cp on cp.course_id = c.id
  where (select count(*) from course_participants x where x.course_id = c.id) >= 3
)
update courses c
   set course_type_id = (select id from course_types where name = 'Groupe Réfugiés')
 where c.course_type_id = (select id from course_types where name = 'Privé')
   and exists (select 1 from course_participants cp join g8 on g8.pid = cp.child_person_id
                where cp.course_id = c.id);

-- 22 cours déplacés (01.09.2026 → 04.12.2026), 4 restés en « Privé ».
