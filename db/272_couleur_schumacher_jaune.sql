-- =====================================================================
-- 272 — Xavier Schumacher : ses créneaux d'hiver repassent en JAUNE
--                                                            17.12.2026
-- =====================================================================
-- db/254 (26.11.2026) avait mis ses 105 réservations d'hiver en BRUN
-- #92400e. Le problème réglé ce jour-là était la DISPERSION — ses
-- créneaux s'affichaient en trois couleurs (82 jaunes, 23 sans couleur
-- donc bleus par défaut, plus ses cours « Privé Schumacher » déjà bruns)
-- et on ne les repérait pas d'un coup d'œil. Le brun avait été choisi
-- parce qu'il le DISTINGUAIT : le jaune est partagé par 26 noms.
--
-- C'est précisément ce qui ne va pas. Un abonné d'hiver est un abonné
-- d'hiver ; le faire ressortir en brun au milieu du jaune le fait lire
-- comme une CATÉGORIE À PART, et trois cases brunes dans une colonne
-- jaune attirent l'œil sur un créneau parfaitement ordinaire — le jeudi
-- 24.12 a été relu pour cette seule raison (2 h sur le court 5 puis 1 h
-- sur le court 10, parce que Raiffeisen tient le court 5 dès 20h15 ;
-- rien d'anormal, 17 jeudis identiques d'octobre à avril).
--
-- On garde donc l'UNIFORMITÉ voulue par db/254 — une seule couleur pour
-- tous ses créneaux — mais la couleur devient celle de tout le monde.
--
-- ⚠⚠ LA MÊME GARDE QU'EN db/254 : `course_id is null`. Mais elle ne
-- protège PAS ce que db/254 disait protéger, et c'est à savoir. Les 70
-- cours de l'école qu'il coache (Club, Compétition, Performance) sont
-- intitulés du nom de leur FILIÈRE, pas du sien : ils ne passent déjà
-- pas le filtre `title ilike '%schumacher%'`. Ce que la garde écarte
-- réellement, ce sont ses 23 locations « Privé Schumacher » — vérifié :
-- les 23 lignes à `course_id` non nul sont toutes de ce type, aucune
-- n'est un cours de l'école.
--
-- ⚠ On ne TOUCHE PAS au type de cours « Privé Schumacher », qui reste
-- brun : la grille prend la couleur du TYPE pour un créneau rattaché à
-- un cours (cf. drawResaGrid). Ce sont des locations de court, pas des
-- abonnements d'hiver — une autre catégorie, qui a le droit d'avoir sa
-- couleur. Les y repeindre serait d'ailleurs sans effet ici.
--
-- ⚠ Pas de table de sauvegarde cette fois. Celle de db/254
-- (`_couleurs_schumacher_avant`) a été supprimée avec l'alerte de
-- sécurité traitée en db/264 — une table créée en passant dans `public`
-- est servie par PostgREST à quiconque a la clé publiable. Elle n'est de
-- toute façon plus nécessaire : les 105 lignes sont aujourd'hui TOUTES
-- brunes, donc le retour arrière tient en une ligne (remettre #92400e),
-- et restaurer l'état d'avant db/254 remettrait 23 lignes sans couleur,
-- c'est-à-dire le bug que db/254 avait corrigé.
-- =====================================================================

update court_bookings set color = '#e5ff00'
 where title ilike '%schumacher%' and course_id is null;          -- 105 lignes

update plan_template_bookings set color = '#e5ff00'
 where title ilike '%schumacher%';                                 -- 1 ligne

-- ⚠⚠ ET SURTOUT `booking_labels` — sinon la correction ne tient pas une
-- semaine. db/255 a rendu la couleur d'un NOM relue à chaque saisie :
-- choisir « Xavier Schumacher » dans les suggestions du champ Nom repose
-- sa couleur enregistrée. Repeindre les 105 lignes sans toucher à cette
-- table-là, c'est laisser le brun revenir à la PROCHAINE réservation
-- créée à son nom — et ses créneaux courent jusqu'au 08.04.2027, donc
-- cela se reproduirait à coup sûr, sans que personne fasse le lien.
-- Les deux libellés existent (« Schumacher » et « Xavier Schumacher ») :
-- les deux sont repassés en jaune.
update booking_labels set color = '#e5ff00' where lower(name) like '%schumacher%';
