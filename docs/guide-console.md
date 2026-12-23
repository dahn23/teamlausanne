# Guide de la console — Team Lausanne Academy

Ce guide décrit la console écran par écran. C'est la **seule source** de
l'Aide : si une manipulation n'est pas écrite ici, l'Aide répond qu'elle ne
sait pas plutôt que d'inventer un bouton.

> **Règle du dépôt.** Toute modification d'un écran — nouveau bouton, onglet
> renommé, automatisme ajouté — met à jour ce fichier **dans le même commit**.
> Sinon l'Aide explique une console qui n'existe plus.

Les libellés exacts sont entre guillemets : « Enregistrer », « + Nouveau ».
Les chemins s'écrivent « Onglet → Sous-onglet → bouton ».

**Comment un écran est décrit ici** — toujours dans le même ordre, parce que
c'est l'ordre des questions qu'on se pose : *ce que c'est* · *qui peut
écrire* · *les sous-onglets* · *comment lire l'écran* · *comment faire la
chose principale*, en étapes numérotées · *ce que chaque champ veut dire* ·
*ce que l'autre côté voit* (la famille, le jeune) · *bon à savoir*, les pièges
et ce qui demande du jugement.

---

## 1. Se connecter et s'y retrouver

La console est à l'adresse **/console**. On s'y connecte avec son adresse
e-mail et son mot de passe. `/admin` redirige vers `/console`.

**Où arrive-t-on après la connexion ?** Le staff arrive sur la console, les
familles sur Mon espace. Quelqu'un qui est les deux (un coach qui est aussi
parent) retrouve le dernier espace choisi avec le bouton de bascule. Un
**responsable de tournoi** n'arrive sur la console que s'il est **nommé sur un
tournoi pas encore clôturé** (GameZone → « Gérer le tournoi » → « Nommer
responsable ») : le rôle de sa fiche ne suffit pas, il permet seulement de le
choisir dans cette liste. Une fois ses tournois clôturés, il arrive de nouveau
sur Mon espace.

L'entête change selon le rôle : « Console » pour l'administration,
« Espace coach », « Espace prof », « Espace mental ». Le menu est sur la
gauche, groupé par thème. **Chacun ne voit que ses onglets** : si un onglet
décrit ici n'apparaît pas, c'est que le rôle ne le permet pas, et c'est un
administrateur qui peut l'ouvrir dans « Réglages → Accès & rôles ».

Un bouton **« Aide »** flotte en bas à droite de chaque écran. Il connaît
l'écran sur lequel on se trouve, donc on peut poser la question sans préciser
où on est. « − » le réduit en gardant la conversation, « ✕ » la referme.

---

## 2. Carte des menus

| Onglet | À quoi il sert | Qui le voit |
|---|---|---|
| Dashboard | Vue d'ensemble du jour | admin, head coach |
| Calendrier | Événements, vacances, absences | admin, secrétariat, head coach, senior coach |
| Répertoire | Les fiches des personnes | admin, secrétariat |
| Inscriptions | Demandes venues du formulaire public | admin, secrétariat |
| Application | Qui a l'app, qui s'en sert, ce qui s'y passe, invitations, et les **Discussions** avec les jeunes | admin ; le coach désigné et le head coach n'y voient QUE Discussions |
| Prospects | Joueurs repérés hors académie, et la prospection visibilité | admin, head coach, secrétariat |
| Accueil espace privé | Messages affichés dans Mon espace | admin, secrétariat |
| Messagerie | La boîte info@ | admin, secrétariat |
| Newsletter | Envois groupés | admin, secrétariat |
| Social Media Planner | Publications réseaux sociaux | admin, secrétariat |
| Assistant | Le bot du site public | admin, secrétariat |
| Réglages | Rôles, accès, saisons, suivi de l'Aide | admin |
| Réserv. | La grille des courts | admin, secrétariat, head coach, senior coach |
| Saison hiver | Abonnements d'hiver | admin, secrétariat |
| Casiers | Attribution des casiers | admin, secrétariat |
| Cours | Planning et types de cours | tout l'encadrement |
| Feuille de match | Les feuilles des jeunes | encadrement, coach mental |
| Last scores | Derniers résultats | encadrement |
| Planning tournois | La saison des jeunes élite | head coach, coach, admin |
| Tests phys. | Tests physiques | encadrement |
| Physique | Routines et suivi physique | encadrement |
| Anniversaires | Qui fête quoi | admin, secrétariat, head coach, senior coach |
| Études | Sport-études | admin, profs |
| Mental | Suivi mental | admin, coach mental, head coach, senior coach |
| CSEL | Repas et études CSEL | admin, Séline (repas) ; Arsalan en lecture (repas) |
| GameZone | Tournois juniors | admin, organisateur |
| Caisse | Caisse du secrétariat | admin, secrétariat |
| Factures | Toute la facturation | admin |
| Heures | Heures des coachs et profs | admin, encadrement — l'argent, admin et « Paie » seulement |
| Note de frais | Vos dépenses à se faire rembourser | tout le monde |
| Serrures | Serrures connectées | admin, secrétariat |
| Arrosage | Arrosage des courts | admin, secrétariat |
| Stages | Camps de vacances | admin, secrétariat |
| Stats | Chiffres de l'académie | admin, secrétariat |

---

## 3. Planning tournois

### Ce que c'est

La planification de la saison d'un joueur, semaine par semaine : ce qu'il
travaille, quand il est censé jouer un tournoi, et ce à quoi il s'est inscrit.

Une seule saison de 52 semaines, un seul écran. Les coachs écrivent, le jeune
lit la même chose dans **Mon espace › Saison** et y ajoute ses propres
inscriptions.

**Qui peut écrire** : head coach, coach, admin, superadmin. Les autres ne
voient pas l'onglet.

**Qui y figure** : les jeunes en **sport-études, pro U18 et pro**. Compétition
et performance n'y sont pas — leurs familles n'ont pas de délégation à
organiser, et c'est la même règle qu'au portail, où l'onglet « Saison » leur
est caché.

### Les deux sous-onglets

- **« Prochains tournois »** — la liste des tournois à venir, regroupés quand
  plusieurs jeunes vont au même endroit. C'est l'écran des délégations : qui
  part où, et avec qui.
- **« Calendriers »** — la frise de la saison, une ligne par joueur. C'est là
  qu'on planifie.

### Lire la frise

Une ligne par joueur, **une case par semaine**, de gauche à droite sur
l'année.

La **couleur de la case** dit le type de semaine :

| Couleur | Type |
|---|---|
| Bleu foncé | Entraînement |
| Bleu-vert | Prépa physique |
| Bleu clair | Entraînement en option |
| Gris pâle | Vacances |
| Bleu nuit | Tournoi à l'étranger |
| Presque blanc | Rien de prévu |

Le **repère au bord droit** de la case dit où en est le week-end :

| Repère | Ce que ça veut dire |
|---|---|
| Vert fluo | Une zone tournoi est prévue, le jeune ne s'est pas encore inscrit |
| Bleu encre | Le jeune s'est inscrit, dans la zone prévue |
| Rouge | Le jeune s'est inscrit **hors** de toute zone prévue — à en parler avec lui |
| Rien | Ni zone, ni inscription |

Le repère est à droite parce que le week-end est la fin de la semaine : sa
place sur la case dit déjà quand il tombe.

**Pour se repérer dans l'année** : un trait vertical marque chaque début de
mois et traverse toutes les lignes ; la semaine en cours est cerclée. Passer
la souris sur une case donne tout le détail de la semaine.

### Planifier une saison

Cliquer sur la ligne d'un joueur ouvre sa frise en grand, en dessous.

1. **Choisir un pinceau** : « Prépa physique », « Entraînement »,
   « Entraînement en option », « Vacances », « Tournoi à l'étranger » — ou
   « Effacer ».
2. **Glisser sur les semaines** de la rangée du haut pour poser ce type. Sur
   téléphone : toucher la première semaine, puis la dernière.
3. **La rangée du milieu, c'est le week-end.** Cliquer ou glisser dessus pose
   une zone tournoi — le jeune verra qu'il doit s'inscrire. Recliquer la
   retire.
4. **La rangée du bas, ce sont les inscriptions du jeune.** Cliquer dessus
   ouvre la fenêtre de la semaine : on y voit ses inscriptions, on peut en
   ajouter ou en retirer.

**« Copier vers… »** reprend la planification d'un joueur et la pose sur
d'autres, pour toute la saison. La semaine entière suit : son type, le
programme tennis, la préparation physique et la note. En cochant la case, les
zones tournoi du week-end partent aussi, avec leur nom — « Tournoi »,
« Tournoi possible », « Tournoi / interclubs ».

C'est la façon normale de travailler : on finalise **un** joueur, on le relit,
puis on le copie sur le reste du groupe. Ce que les joueurs choisis avaient est
remplacé ; leurs propres inscriptions à des tournois ne sont jamais touchées.

**« Jours sans entraînement »** (en haut de l'onglet) note les jours fériés et
les fermetures de la saison. Ils apparaissent en coin sombre sur les semaines
concernées, pour tous les joueurs.

### Écrire le programme d'une semaine

Dans la fenêtre d'une semaine, trois champs :

- **Tennis** — ce qui est travaillé sur le court. Ex. « Travail tactique et
  schémas de jeu ».
- **Préparation physique** — le programme physique de la semaine. Ex. « Prépa
  tournois : réactivité et technique ».
- **Note** — une remarque libre, facultative. Ex. « Deux tournois recommandés
  au total sur la période du 05.10 au 25.10 ».

C'est ce qu'on trouvait jusqu'ici dans le tableur de planification annuelle.
Écrit ici, le jeune le lit dans son espace.

### Voir tout le programme d'un coup

Sous la frise d'un joueur, le tableau **« Programme de la saison »** donne une
ligne par semaine renseignée : la date, le tennis, la prépa physique, et la
note s'il y en a une. La semaine en cours y est surlignée.

C'est l'écran à ouvrir pour répondre à « sur quoi il travaille en ce
moment ? » sans cliquer semaine par semaine.

### Ce que le jeune voit

Dans **Mon espace › Saison** : la même frise, pour lui seul ; en touchant une
semaine, le type, le tennis, la prépa physique, la note et l'état du
week-end ; un formulaire pour **ajouter ses propres inscriptions** ; et un
avertissement si une inscription tombe hors des zones prévues.

Il ne peut ni modifier la planification, ni toucher aux inscriptions saisies
par un coach. Il ajoute et retire les siennes.

⚠️ L'onglet « Saison » n'existe que pour **pro, pro U18 et sport-études**.
Compétition et performance ne l'ont pas : la frise déroutait leurs familles.

### Bon à savoir

- **Une zone tournoi est une intention, pas une inscription.** Elle dit « ce
  week-end-là, tu devrais jouer ». C'est au jeune d'inscrire le tournoi qu'il
  a choisi.
- **Le rouge mérite une conversation.** Il signale une inscription en dehors
  de ce qui était prévu : ce n'est pas une erreur en soi, mais ça n'a pas été
  planifié.
- **Ne pas laisser de zones au-delà de la planification réelle.** Une zone
  posée sur un week-end dont personne ne s'est occupé promet un tournoi qui
  n'existe pas.
- **La planification d'un junior de l'élite sert de modèle** : reprise du tableur
  annuel, du 28 septembre au 29 mars, avec le tennis et la prépa physique de
  chaque semaine.

---

## 4. Cours

### Ce que c'est

Le planning de tous les cours de l'académie, et les modèles qui servent à les
créer. C'est l'écran le plus utilisé de la console.

**Qui peut écrire** : tout l'encadrement. Un moniteur voit « Cours » et
« Heures », rien d'autre.

### Les sous-onglets

- **« Planning »** — la grille des cours. Vues « Jour » et « Semaine ».
- **Observateurs** — dans la fenêtre d'un cours, qui vient regarder la
  séance sans l'encadrer, et combien de temps. Œil sur la barre de la grille.
- **« Semaine type »** — un brouillon de planning, à côté du vrai : on copie
  une semaine, on la retouche, on la pose ensuite sur les semaines à venir.
  Rien n'est réservé tant qu'on ne l'applique pas.
- **« Photos »** — l'album que les familles voient dans Mon espace.
- **« Types de cours »** — les modèles réutilisables, pour ne pas ressaisir
  les mêmes réglages à chaque fois.

### Créer un cours

1. Se placer sur la bonne date (le champ date, ou les flèches « ‹ » et « › »).
2. « + Nouveau cours ».
3. Remplir, puis « Ajouter ».

Les leçons se posent **au quart d'heure** et **bloquent le court** : un cours
occupe le court exactement comme une réservation. Inutile de poser une
réservation en plus — ce serait un double.

### Un coach pas disponible pour une séance

Quand un coach part en tournoi, est malade ou a un empêchement, **il ne faut
pas le décocher du cours**. Le décocher le retire du planning, et comme
« Copier la semaine » recopie la semaine précédente, son absence d'une
semaine se propage à toutes les suivantes.

À la place : dans la fenêtre du cours, cliquer le petit **« ∅ »** à côté de
son nom. Il reste au planning, barré et hachuré, et une ligne s'ouvre en
dessous pour noter le **motif** et **qui le remplace**.

Ce que ça change :

- Il **n'est pas payé** pour cette séance — elle ne compte plus dans ses
  heures ni dans son total « cours confirmés ».
- Le **remplaçant est payé** : il suffit de le cocher comme coach du cours,
  c'est sa propre ligne qui le fait compter. Le menu « remplacé par » ne sert
  qu'à garder la trace de qui a assuré.
- La semaine suivante, **il revient disponible tout seul** : l'indisponibilité
  vaut pour une séance, « Copier la semaine » ne la recopie pas.
- Le cours apparaît dans « cours sans coach » du tableau de bord si plus
  personne n'est disponible dessus.
- Le bloc **Présences**, plus bas dans la même fenêtre, le montre aussitôt :
  sa pastille devient hachurée et n'est plus cliquable — on ne marque pas
  présent quelqu'un qu'on vient de déclarer absent de la séance.

⚠️ **« Non disponible » n'est pas « absent ».** L'absent rouge de l'appel se
constate le jour même : la personne n'est pas venue. « Non disponible » se
décide à l'avance, le remplacement est organisé — d'où le gris hachuré, et
jamais le rouge. Les deux ne racontent pas la même chose.

### Observateurs — quelqu'un qui regarde la séance

Entre **Courts** et **Coachs**, la fenêtre d'un cours porte une ligne
**Observateurs**. Elle sert à noter qui vient *regarder* une séance sans
l'encadrer : le responsable de l'école de tennis qui passe voir un coach,
un head coach qui suit un groupe.

Cochez la personne, puis indiquez **combien de minutes** elle a observé. La
durée est pré-remplie avec celle du cours, mais elle se corrige : on peut
regarder 45 minutes d'une séance de deux heures, et c'est le cas le plus
fréquent.

⚠️ **Un observateur n'est pas un coach.** Ne le cochez pas dans la liste des
coachs pour « faire plus simple » : il y serait payé la durée entière du
cours, il apparaîtrait sur la grille comme l'encadrant de la séance, et il
entrerait dans l'appel des présences. Les deux listes ne disent pas la même
chose.

**Qui peut figurer dans la liste.** Seules les personnes portant la pastille
**« observateur »** dans leur fiche. Aujourd'hui : **Quentin Mege** seulement,
qui est responsable de l'école de tennis. Pour en ajouter un, posez-lui la
pastille depuis sa fiche. Si la liste est vide, la ligne le dit en toutes lettres — ce n'est pas
une panne, c'est une pastille qui manque.

**Sur la grille.** Un cours observé porte un petit **œil** collé au bord
gauche de sa barre, dans les Réservations comme dans la Semaine type. On voit
donc d'un seul regard, sur la journée entière, où quelqu'un est passé. Le
survol donne le nom de l'observateur et la durée.

**Dans la Semaine type.** Les observateurs se posent aussi sur un cours du
brouillon, et ils sont **recopiés sur les vrais cours** quand on applique la
semaine. On planifie donc les observations une fois, et on les retrouve
semaine après semaine — libre à vous de les déplacer ensuite.

**Et la paie.** Les heures d'observation entrent dans les heures du mois,
donc dans le décompte. Concrètement :

- une personne **payée à l'heure** est payée pour ses heures d'observation,
  à son tarif habituel ;
- une personne **au salaire fixe** voit ses heures monter, mais **son brut ne
  bouge pas** — un salaire fixe ne dépend pas des heures.

L'observateur retrouve ses propres heures dans **Heures › Mes heures**.

### Photos des jeunes

Troisième sous-onglet de **Cours**, réservé à l'administration et au
secrétariat — un coach voit Cours mais pas celui-ci. C'est de là que partent
les photos d'entraînement que les familles retrouvent dans **Mon espace**.

1. Choisir la **date**, puis le **cours**.
2. « Choisir des photos » — plusieurs d'un coup, 15 Mo chacune au plus.
3. Chaque photo arrive avec **tous les joueurs du cours déjà cochés**.
   Décocher ceux qui ne sont pas dessus.
4. « Envoyer ».

Une photo peut porter **plusieurs enfants** : la photo d'un exercice de groupe
appartient à tout le monde dessus, et chaque famille la retrouve. Une famille
ne voit **que** les photos où son enfant est marqué — jamais le reste de
l'album du club.

**Droit à l'image : la question se pose toute seule.** Personne n'a à courir
après les autorisations. La première fois qu'il y a des photos de son enfant,
la famille trouve la question dans Mon espace : « Nous avons 4 photos de Léa à
l'entraînement, nous autorisez-vous à les publier ? ». **L'album reste fermé
tant qu'elle n'a pas répondu** — c'est ce qui fait répondre.

- **Oui** → l'album s'ouvre dans la seconde.
- **Non** → plus aucune photo de l'enfant ne paraît, **y compris les photos de
  groupe où il figure, et pour toutes les autres familles**. La famille garde
  un lien pour revenir sur sa réponse.

Un enfant dont la famille a refusé **n'est plus proposé** à la sélection quand
on dépose des photos. Le relevé en haut de l'écran donne l'état : combien ont
accepté, **qui** a refusé (nommément — c'est ce qu'il faut savoir avant de
lever l'appareil), combien n'ont pas encore répondu.

La fiche (Répertoire) porte la même case, à remplir seulement si une famille
répond **hors de l'app** (au téléphone, au secrétariat). Le petit mot sous la
case dit d'où vient la réponse et de quand elle date : une réponse donnée par
la famille dans l'app et une réponse retranscrite au secrétariat ne se valent
pas, et la fiche ne les mélange pas.

Un enfant dont la famille **n'a pas encore répondu** peut encore être
photographié, et il figure encore sur les photos de groupe que les **autres**
familles regardent. C'est voulu : exclure les sans-réponse viderait tous les
albums le premier jour. À resserrer le jour où les réponses seront rentrées.

Les photos sont dans un espace **privé** : elles ne s'ouvrent que par un lien
signé, pour une famille connectée. Contrairement aux photos de profil et aux
photos GameZone, qui sont dans un espace public depuis le début.

La croix sur une vignette retire la photo et son fichier, définitivement.

### Chaque nom garde sa couleur

Dans une réservation de court, le champ **Nom** propose les noms déjà
utilisés. Depuis le 26.11.2026, **choisir un nom connu repose sa couleur** —
TC Lutry retrouve sa couleur, un Tournoi revient en rose, sans y penser. Vous
pouvez toujours changer la couleur juste après : c'est alors **ce dernier
choix qui devient la couleur de ce nom** pour les fois suivantes.

Avant, la couleur d'un nom était enregistrée à sa toute première saisie et
plus jamais relue : le même locataire se retrouvait en trois couleurs selon
le jour, et rien ne permettait de corriger la première.

⚠ Cela ne touche **que les réservations de court**. Une séance de l'école est
un cours : sa couleur vient de son **type** (École de tennis, Compétition,
Performance…), et c'est la filière qu'on lit dans la grille, pas le nom du
coach. Un coach qui donne un cours de l'école **et** loue un court pour ses
leçons privées garde donc deux couleurs, et c'est voulu.

### Recopier une semaine

« Copier la semaine » reprend une semaine entière et la pose sur une autre.
C'est le geste qui fait gagner le plus de temps en début de saison.

1. Afficher la semaine à recopier.
2. « Copier la semaine ».
3. Donner une date de la semaine cible — n'importe quel jour de cette
   semaine-là suffit.
4. « Vérifier » montre ce qui serait créé avant que quoi que ce soit ne parte.

Les coachs suivent le cours, **mais pas leurs indisponibilités** : un coach
marqué « ∅ » sur la semaine source repart **disponible** sur la semaine cible.
C'est voulu — une indisponibilité vaut pour une séance, pas pour toujours.

### La semaine type — tinker sans rien casser

« Copier la semaine » recopie à l'identique. **Semaine type** sert quand on
veut d'abord *changer* quelque chose : déplacer un groupe du mardi au jeudi,
ajouter un cours, changer un coach — et seulement ensuite poser le résultat
sur les semaines à venir.

C'est un **brouillon, à côté du vrai planning**. Tant qu'il n'est pas
appliqué : **aucun court n'est réservé**, rien n'apparaît dans la grille de
réservation, rien n'entre dans les heures des coachs, et personne d'autre ne
le voit. Plus besoin de monter une fausse semaine dans le futur puis de
penser à la supprimer.

**L'écran.** Cours → **Semaine type**. La liste de vos semaines types, puis
« + Nouvelle semaine type » : soit une **copie d'une semaine existante** (la
semaine copiée n'est pas touchée — on en prend une photo), soit une **page
blanche**.

**Ce qu'une copie emporte : toute la grille, pas seulement les cours.** Les
cours avec leurs courts, leurs coachs et leurs joueurs, **et** tout ce qui
occupe un court sans être un cours — abonnés de la saison d'hiver, clubs de
la région, locataires. Sur une semaine type, les deux se retouchent et se
reposent ensemble. C'est le sens de « copier une semaine » : ce que vous
voyez dans Réservations ce jour-là, vous le retrouvez à l'identique.

**Retoucher.** La semaine s'affiche comme l'onglet **Réservations** : les
courts en colonnes, les heures en lignes, un bloc coloré par cours avec le
nom du coach dessus. On voit d'un coup quel court est pris, quand et par qui.

Deux façons de la parcourir, par le bouton en haut à gauche :
- **« Semaine entière »** (celle qui s'ouvre) — **tous les jours à la suite**,
  une grille par jour, chacune sous son bandeau (« Mercredi — 34 cours »).
  C'est la semaine complète, telle qu'elle a été copiée.
- **« Un jour »** — une seule grille, et des pastilles **Lun · Mar · Mer…**
  pour changer de jour. Plus confortable quand on travaille sur une journée
  précise. Le chiffre sur chaque pastille dit combien de cours s'y trouvent.

Dans les deux cas, la ligne au-dessus récapitule la semaine : *« 108 cours ·
copiée de la semaine du 23.11.2026 · Lun 14 · Mar 22 · Mer 34 · Jeu 22 ·
Ven 16 »*. Si un total vous surprend, c'est là qu'il se lit.
- **Cliquer un bloc** pour le modifier. Un **cours** ouvre sa fenêtre
  habituelle (type, intitulé, jour, horaire, courts, coachs, joueurs) ; une
  **réservation hors cours** ouvre une fenêtre plus courte — intitulé, genre,
  jour, court, horaire, couleur — parce qu'elle n'a ni coach ni joueurs.
- **Cliquer une case vide** crée un cours **sur ce court, à cette heure** —
  les deux sont déjà remplis dans la fenêtre. Pour un abonné d'hiver ou un
  club, le bouton **« + Réservation »** en haut.
- **Faire glisser un bloc** sur une autre case : il change de court et
  d'heure. Si le cours occupe **plusieurs courts**, seule l'heure bouge — les
  courts restent, parce que deviner lesquels décaler ferait pire que rien.
- **Changer un cours de jour** : le faire glisser sur le **bandeau d'un autre
  jour** (en vue « Semaine entière ») ou sur une **pastille de jour** (en vue
  « Un jour »). Sinon, ouvrir le cours et changer « Jour ».
- Le bouton **Été / Hiver** décide des courts affichés — six l'hiver, douze
  l'été. Un cours posé sur un court fermé à la saison choisie ne disparaît
  pas : sa colonne reste, et un bandeau orange le signale.

**Rien ne peut disparaître sans le dire** — trois garde-fous, parce qu'un
cours qu'on ne voit plus fait douter de toute la copie :
- Un cours **sans court** n'a aucune case dans une grille court × heure : il
  apparaît dans un bac orange au-dessus du jour, à cliquer pour lui en
  donner un.
- Deux cours **au même moment sur le même court** ne tiennent pas dans la
  même case : le second est signalé par un **+1** en coin, qui l'ouvre d'un
  clic, et les deux sont cerclés de rouge. C'est permis dans un brouillon,
  mais à l'application l'un des deux sera sauté : autant le voir avant.
- Un cours **avant 8h ou après 21h** allonge la grille de ce jour au lieu de
  tomber hors cadre.

**Les heures des coachs.** Le bandeau **« Heures des coachs »**, au-dessus de
la grille, se déplie et donne pour chaque coach le total de la semaine type —
le même tableau que dans Réservations, mais calculé sur le brouillon, avant
qu'il soit posé. « La semaine » ou « Le jour affiché » au choix.
La règle est celle de la paie : **chaque coach attaché à un cours compte la
durée entière du cours**, elle n'est pas partagée entre eux — deux coachs sur
deux heures, ce sont deux fois deux heures. ⚠ Ce sont des heures **prévues** :
pour un cours pro ou sport-études réparti en blocs, la paie comptera le détail
de séance, qui n'existe pas encore dans un brouillon.

**Les leçons pas encore arrêtées comptent aussi.** Une partie des leçons est
posée comme **réservation** et non comme cours — celles qu'on note
« À confirmer » en attendant de savoir qui les donnera. La fenêtre d'une
réservation a donc un bloc **« Pour le calcul des heures »**, avec deux
champs :
- **« Leçon à confirmer »** sans coach → le créneau rejoint la catégorie
  **« À confirmer — à attribuer »**, en bas de la liste. Ce sont vos heures
  **disponibles** ;
- un **coach** → le créneau compte sur ses heures à lui (à part, en
  « + 2,5 h à confirmer », tant que la case reste cochée) ;
- **ni l'un ni l'autre** → ce n'est pas une leçon (abonné d'hiver, club,
  locataire) et le créneau ne compte nulle part. C'est le cas du plus gros
  du volume, et c'est voulu.

**Distribuer les heures disponibles.** Cliquer sur **« À confirmer »**
déplie la liste des créneaux : jour, horaire, court, intitulé, durée, et un
menu **« — à attribuer — »** sur chacun. Choisir un coach lui donne le
créneau sur-le-champ — ses heures montent, le pot baisse, sans ouvrir une
seule fenêtre de réservation. Reposer le menu sur « — à attribuer — » le
rend au pot.

⚠ « À confirmer » n'est **rattaché à personne**, même si l'intitulé nomme
quelqu'un (« A confirmer / Mège » dit à qui on pense, rien de plus). Tant
que vous n'avez pas attribué le créneau, ses heures ne sont celles de
personne — sinon le total de ce coach répondrait à côté de la question que
cet écran sert à poser.

Le total en bas sépare les deux : *« 12 h fermes · 24 h à confirmer »*. ⚠ Ces
deux champs ne servent **qu'au brouillon** : une réservation appliquée reste
une réservation, le planning réel n'a pas de coach sur un créneau de court.

**Vous restez où vous travaillez.** Enregistrer un cours du mardi ne vous
renvoie pas au lundi, ne rouvre pas la saison d'origine et ne remonte pas la
page : la vue ne se repositionne qu'à la première ouverture. Et si vous
changez le jour d'un cours dans sa fenêtre, la vue le suit.

« + Cours » ajoute un cours depuis n'importe quelle vue, et le nom comme la
note s'enregistrent tout seuls.

**Appliquer.** « Appliquer à des semaines… », puis une date de début et une
date de fin : la semaine type est posée sur **chaque semaine de la plage**.
Une seule semaine ? Mettre le lundi et le dimanche. La plage peut commencer
en milieu de semaine : à partir d'un mercredi, le lundi et le mardi de cette
semaine-là sont laissés tranquilles.

« Vérifier » montre d'abord ce qui se passerait : combien de cours seraient
créés, et lesquels tomberaient sur un **court déjà pris** — ceux-là sont
toujours sautés et nommés, jamais écrasés.

Puis une question : ce qui est **déjà** dans ces semaines, on le garde ou on
le remplace ?
- **Le garder** — ce qui est en place ne bouge pas, la semaine type vient
  s'ajouter à côté.
- **Le remplacer** — les cours **et les réservations hors cours** de la
  plage sont supprimés, puis la semaine type est posée. Le compte des deux
  est annoncé avant d'écrire : « supprimer 34 cours ET 11 réservations ».
  Irréversible, et la console demande confirmation. ⚠ Cela efface aussi les
  créneaux d'abonnés et de clubs posés à la main sur ces dates — c'est le
  prix d'un remplacement, d'où le décompte en toutes lettres.

⚠ **Un cours dont l'appel est commencé n'est jamais supprimé**, même en mode
« remplacer ». Supprimer un cours effacerait ses présences, donc les heures
du coach, donc sa paie. Ces cours-là sont **gardés** et listés nommément à la
fin : à vous de voir quoi en faire.

La semaine type reste après usage : on peut la ré-appliquer, la modifier pour
le trimestre suivant, ou la supprimer. La supprimer n'enlève rien aux cours
déjà posés — c'est le brouillon qui part.

### L'appel

L'appel d'un cours **s'ouvre 25 minutes avant le début** et reste ouvert deux
semaines. Avant cette fenêtre, les pastilles ne réagissent pas : ce n'est pas
une panne.

#### Le « ∅ » : un coach remplacé

À côté du nom de chaque **coach**, dans les présences, un petit **∅**.
Il marque le coach **non disponible pour cette séance** — le cas courant
quand quelqu'un a pris le cours à sa place, et c'est justement à l'appel
qu'on s'en aperçoit.

Le ∅ écrit la **disponibilité**, pas l'appel. Le coach reste au planning,
son heure ne lui est pas comptée, et celui qui a assuré est payé parce qu'il
est coché comme coach du cours. Garder « Absent » (la pastille rouge) pour
le vrai lapin : personne n'a repris le cours.

- Sa pastille devient **grise hachurée et barrée**, jamais rouge, et le ∅
  se remplit. Un clic sur le ∅ le remet disponible.
- Tant qu'il est non disponible, **sa pastille ne réagit plus** : marquer
  présent quelqu'un qu'on vient de déclarer absent de la séance n'aurait pas
  de sens. Un clic dessus explique pourquoi.
- Le ∅ n'apparaît que pour **head coach, admin, superadmin et secrétariat**
  — ce sont eux qui peuvent modifier les coachs d'un cours.
- C'est le **même ∅** que sur les pastilles de coach du formulaire du cours,
  et le même geste. Une nuance tout de même : dans la fenêtre du cours, il
  part avec « Enregistrer le cours » (avec le motif et le remplaçant) ;
  depuis la liste du jour, il s'applique tout de suite.

⚠️ Une indisponibilité vaut pour **une séance**. Copier une semaine remet
tout le monde disponible, et c'est voulu.

Qui peut marquer quoi :

- **head coach, admin, superadmin** : tout, tout le temps.
- **un senior coach, sur SES cours** : tout, tout le temps — comme un head
  coach, mais seulement là où il est lui-même coché comme coach du cours.
  Ailleurs, c'est un coach comme un autre.
- **un coach du cours** : les élèves de son cours, dans la fenêtre ; et sa
  propre présence, qu'il peut annoncer à l'avance (absence anticipée).
- **un coach qui n'est pas sur le cours** : rien.

#### Rattraper un appel oublié (senior coach)

C'est **l'heure qui est en jeu** : une heure n'est comptée que si le coach est
marqué « Présent ». Un coach qui oublie de se pointer, ou qui s'en aperçoit
trois semaines plus tard, perd son heure — et il fallait jusqu'ici déranger le
head coach, pour toute l'académie.

Un **senior coach** répare lui-même l'appel des cours où il est coach : il
peut marquer un collègue présent, corriger les élèves, et le faire **même
passé les deux semaines**. Dans la fenêtre d'appel, un bandeau le lui dit.

#### Les présences des jeunes en pro et sport-études

Sur ces cours, les pastilles des élèves **ne réagissent pas**, pour personne,
et portent la mention « via détail ». Ce n'est pas une panne : sur un cours
pro ou sport-études à plusieurs courts ou plusieurs coachs, la présence des
jeunes n'est pas pointée à la main, elle est **déduite du détail de la
séance**.

On ouvre donc le cours (clic sur la carte), et on remplit le bloc **Détail** :
des blocs de jeu — qui a joué avec qui, avec quel coach, combien de temps.
À l'enregistrement, la console en tire les présences : **un jeune qui apparaît
dans au moins un bloc est présent**, les autres sont absents.

Y ont accès le **head coach**, l'**admin**, et depuis le 16.11.2026 le
**senior coach sur ses propres cours**. Pour lui la séance s'ouvre en mode
**« Présences »** : il voit l'appel et le détail, mais pas le formulaire du
cours — ni horaire, ni courts, ni coachs, ni liste de joueurs, et ni
« Enregistrer » ni « Supprimer ». Il renseigne la séance, il ne la modifie
pas.

Ce qu'un senior coach n'a toujours pas :

- le **décompte des heures de toute l'équipe** (il voit les siennes) ;
- **créer, déplacer ou supprimer un cours**, changer ses coachs ou ses
  joueurs, et le bouton « Non dispo » ;
- **Prospects**, le **Dashboard**, les **Stages**, les **salaires**.

Les quatre états sont « Présent », « Absent », « En retard » (élèves) et
« En attente ».

### Le gâteau d'anniversaire

Un **🎂 gâteau devant un nom** veut dire : c'est son anniversaire. Pensez à le
lui souhaiter quand il arrive au cours.

Il ne sort **que le jour même**, jamais la veille ni le lendemain : souhaiter
un anniversaire qui n'est pas le bon jour est pire que de ne rien dire. Un
anniversaire tombé un dimanche ne s'affichera donc pas au cours du lundi.

Il apparaît sur les élèves comme sur les coachs, dans l'appel et dans la vue
« Semaine ». Rien à saisir : la date vient de la fiche du Répertoire.

### Autres boutons

- **« + Déplacement »** pose un déplacement.
- **« Filtrer par coach ou joueur… »** réduit la grille à une personne.

### Bon à savoir

- **Un cours détaillé sans segment compte zéro heure.** Si un coach apparaît
  avec « 0 h » dans Heures alors qu'il a donné cours, c'est presque toujours
  ça : le cours existe, mais ses segments ne sont pas renseignés.
- **Le nombre de courts suit la saison** : 12 en été (10 extérieurs + 2
  intérieurs), 6 en hiver. Le filtre est automatique.

---

## 5. Stages

### Ce que c'est

Les camps de vacances : les semaines, les formules proposées, les inscrits.

### Les quatre sous-onglets

« Stages » (les semaines) · « Catégories » (les formules) · « Mails » ·
« Questionnaires » (satisfaction).

### Ouvrir une semaine de stage

1. « + Nouveau stage ».
2. Donner le titre et les dates.
3. Enregistrer, puis rattacher les catégories proposées **cette
   semaine-là**.

Une semaine n'apparaît sur le site public que si elle a **au moins une
catégorie ouverte**. Les catégories proposées viennent du rattachement, pas de
la liste générale : une formule non rattachée n'est pas proposée cette
semaine-là.

« Modifier le stage » rouvre une semaine, « ← Retour à la liste » en sort.

### Inscrire quelqu'un à la main

Ouvrir la semaine → **« + Ajouter un inscrit »**.

### Les catégories

« + Nouvelle catégorie » crée une formule : son nom, son **prix**, si le
**repas de midi** est compris, et le prix d'une éventuelle **option 3 h de
privé**.

**Le prix d'une semaine écourtée est calculé au prorata des jours, plafonné à
cinq.** Une semaine de 3 jours à 500.– se facture 300.–. C'est automatique :
ne pas recalculer à la main.

### Bon à savoir

- ⚠️ **Aucun mail de stage n'est automatique.** Les modèles de l'onglet
  « Mails » sont éditables, mais il n'y a ni tâche planifiée, ni déclencheur,
  ni bouton d'envoi en série. Les mails de stage partent à la main.
- **Le nombre d'inscrits ne dit rien des places restantes** et n'est jamais
  communiqué au public.

---

## 6. Factures

### Ce que c'est

Toute la facturation, émise et reçue. La facturation est **maison** :
QR-facture suisse, rapprochement par import CAMT. Aucun identifiant bancaire
ne passe par la console.

**Qui le voit** : administrateurs seulement.

### Les huit sous-onglets

| Sous-onglet | Ce qu'on y fait |
|---|---|
| Reçues — à payer | Les factures fournisseurs |
| Émises — à encaisser | Ce qu'on a facturé |
| Encaissements | Les paiements reçus |
| Relances | Les rappels envoyés |
| Abonnements hiver | La facturation de l'hiver |
| À facturer | Ce qui attend d'être facturé |
| Produits | Le catalogue |
| Tarifs | Les prix |

### « À facturer » — qui y figure, et qui n'y figure pas

Ce sous-onglet répond à une seule question : **qui suit un programme cette
saison sans avoir encore reçu sa facture ?** Il regroupe par produit (Kids
Tennis, Club, Compétition, Performance) et chaque groupe a son bouton
« Préparer le lot », qui ouvre le lot par filière habituel.

Pour y apparaître, il faut **deux** choses, pas une :

1. porter la filière de la saison en cours (fiche › bloc « Filière ») ;
2. avoir **au moins une leçon** dans la saison.

La deuxième condition est là parce qu'une filière se pose d'un clic depuis la
fiche : c'est une ligne de répertoire, et elle ne dit pas que l'enfant vient
aux cours. Sans ce garde-fou, des fiches d'essai et des inscriptions qui n'ont
jamais démarré se présentaient à facturer — dont deux fiches de démonstration
à 1'990.— pièce. Elles ne se repéraient pas à l'œil : 87 des 91 lignes étaient
justes, et c'est bien ce qui rendait la liste risquée.

**Ce que la liste ne fait pas pour vous.** Elle ne juge pas si quelqu'un est
encore présent. Un jeune venu trois fois en septembre puis disparu reste
affiché : il doit probablement son trimestre, et c'est au secrétariat de
décider s'il faut facturer, réduire ou annuler. Un abandon se constate, il ne
se devine pas.

Quand c'est constaté, la fiche a ce qu'il faut : **« A arrêté le … »** sous
les pastilles de filière (voir *Quand quelqu'un arrête en cours de saison*).
La personne reste alors dans cette liste, **sur fond ambre**, avec sa date
d'arrêt et le nombre de séances suivies jusque-là — de quoi décider du montant
sans aller le chercher ailleurs.

Les programmes **sans prix au catalogue** — Pro, Pro U18, Sport-études — ne
remontent jamais ici : leurs contrats sont individuels et se facturent depuis
la fiche.

### Facturer quelqu'un

- **Une facture isolée** : « ➕ Nouvelle facture ».
- **Une filière entière** : « Lot par filière », puis « Préparer un lot de
  factures ».

Une facture naît au statut **« à envoyer »** : elle existe, rien n'est parti.
Pour l'envoyer, la cocher dans « Émises — à encaisser » puis
**« ✉ Envoyer la sélection »**.

### L'envoi automatique du 20 — ce qu'il touche, et ce qu'il ne touche pas

Le 20 de chaque mois à 6 h, une tâche envoie les factures échues. **Elle ne
concerne que les mensualités sport-études et pro.** Rien d'autre ne part tout
seul : Kids Tennis, Club, Compétition, Performance, locations, stages, rappels
et toute facture **sans filière** attendent que quelqu'un les relise et clique
sur « Envoyer ». C'est voulu — ces factures-là demandent un coup d'œil avant
de partir : montant ajusté, acompte encaissé au guichet, situation familiale.

Le récapitulatif envoyé au secrétariat et à la direction liste **trois**
blocs : ce qui est parti, ce qui a échoué, et **ce qui est échu mais réservé à
un envoi manuel**, nommément. Ce troisième bloc est la liste de travail du
mois : tant qu'une facture y figure, personne ne l'a envoyée.

> Le 20.11.2026, cette tâche a envoyé 29 factures alors que 11 seulement
> étaient des mensualités sport-études/pro : elle n'avait jamais filtré sur la
> filière. Le filtre a été posé le jour même.

### Envoyer plusieurs factures d'un coup

L'envoi groupé part **une facture par seconde**, et l'automatisme du 20 du mois
fait de même. Trente factures prennent donc une trentaine de secondes au lieu
de cinq : c'est voulu. Un serveur de messagerie ordinaire refuse les rafales et
répond « capacité atteinte » ; les factures refusées restaient alors « à
envoyer » sans que personne ne le remarque. Si un envoi échoue malgré tout, il
est **réessayé une fois**, quinze secondes plus tard.

Une facture n'est marquée « envoyée » qu'après un envoi réussi. Celles qui
échouent restent dans « à envoyer » et repartiront au passage suivant — le
récapitulatif envoyé au secrétariat les nomme une par une.

**Il n'y a aucune limite d'envoi dans la console.** Le plafond, quand on le
touche, est celui de l'hébergeur de la boîte (Hostpoint pour @teamlausanne.ch,
Infomaniak pour @lstennis.ch), et il se compte sur 24 heures glissantes.

### Retrouver une facture

Le champ de recherche cherche dans le **numéro**, le **destinataire**, le
**joueur**, l'**e-mail**, le **libellé** et le **montant**. Plusieurs mots se
cumulent : « loit 1500 » ne rend que cette facture-là.

Pour le montant, toutes les écritures marchent — « 1500 », « 1'500 »,
« 1 500 », « 1500.00 », « 1500,00 ». Le montant est comparé **en entier** :
taper « 50 » ne sort pas les factures de 1 500.–.

### Ce que porte une facture

- Un **numéro** de la forme `2026-0364`, qui se suit dans l'année.
- Une **référence QR** de la forme `RF27…`, calculée à partir du numéro. Elle
  ne se saisit pas à la main : une référence fausse est une facture que la
  banque refuse.
- Un **débiteur** : la personne qui paie. Pour un mineur c'est un parent ;
  pour un majeur, lui-même.
- Une **échéance**, par convention le 20 du mois suivant.

### Corriger une facture déjà envoyée — sans rien renvoyer

Dans **Relances**, chaque ligne porte un **💰** qui ouvre la facture. Le même
bouton existe dans « Émises — à encaisser ». Rien de ce qui s'y fait ne
repart chez la famille : aucun mail, aucun nouveau PDF, aucun nouveau numéro.

- **Un versement reçu** — montant, date, moyen (virement, TWINT, SumUp,
  espèces). Le reste à payer se recalcule, et la relance suivante réclamera ce
  reste, pas le montant d'origine. « Solder le reste » saisit d'un coup ce qui
  manque. Dès que le solde tombe à zéro, la facture quitte la liste des
  relances toute seule.
- **Reporter l'échéance** — la date, puis « Reporter l'échéance ». C'est elle
  que la console lit pour décider qui est en retard : la repousser sort la
  facture des relances jusqu'à la nouvelle date. ⚠️ **Le PDF que la famille a
  reçu garde l'ancienne date** — la console n'a aucun moyen de le réécrire
  chez elle. Si la nouvelle date doit être opposable, il faut le lui écrire.
- **Annuler une partie** — un avoir, qui diminue le dû sans toucher au montant
  facturé. Le PDF chez la famille reste vrai.

Le **statut ne se saisit jamais** : « partiellement payée », « payée », il se
déduit des versements. Supprimer un mouvement remet la facture dans l'état
d'avant.

**Reporter l'échéance ou suspendre les relances ?** Deux choses différentes.
Le **⏸** note un arrangement : la facture reste en retard, on ne relance
simplement plus avant la date dite. Le **report d'échéance** déplace la date
due elle-même — c'est un délai accordé, pas une pause.

### « En retard » et les rappels — un rappel accorde un nouveau délai

Dans « Émises — à encaisser », une facture envoyée et non soldée porte le
statut **« En retard »** (pastille rouge) dès que son échéance est passée.
Ce statut ne se saisit pas, lui non plus : il se déduit.

Et **l'échéance qui compte est la dernière accordée**, pas celle imprimée sur
la facture d'origine :

- **Un rappel part** → il porte son propre délai de paiement, et la facture
  sort des retards le temps de ce délai : elle repasse en **« Envoyée »**,
  quitte la liste « À relancer », et la colonne Échéance affiche
  « rappel 1 — jusqu'au 13.12.2026 ».
- **Ce délai expire sans paiement** → la facture redevient **« En retard »**
  toute seule, et le rappel suivant monte d'un niveau (1 → 2 → dernier).
- **La facture est payée** → elle passe en « Payée » quel que soit le niveau
  de rappel atteint.

Il n'y a **rien à cocher et rien à tenir à jour** : le seul fait qu'un rappel
ait été envoyé suffit, sa date limite est enregistrée avec lui. Les vignettes
du haut (« À encaisser », « En retard ») et le tableau de bord lisent la même
définition, donc les trois chiffres s'accordent toujours.

⚠️ **L'échéance imprimée sur le PDF, elle, ne bouge jamais** — c'est le
document que la famille a reçu. C'est pourquoi la colonne « Retard » des
Relances continue de compter depuis cette date d'origine : elle dit depuis
combien de temps l'argent est dû, pas depuis quand on a écrit pour la dernière
fois. C'est ce chiffre-là qui décide d'aller plus loin.

### Le PDF d'une facture longue tient sur deux pages

Les articles d'une facture ne sont **jamais coupés par la partie paiement**.
Si la liste est courte (le cas de presque toutes les factures), tout tient sur
une page, QR-facture comprise. Si elle est longue, les articles se déroulent
sur toute la hauteur de la première page — et au besoin d'une deuxième, avec
un rappel du numéro et du destinataire en tête — puis **la QR-facture et les
informations de paiement passent sur une page à elles**. Le bloc de paiement
suisse fait 105 mm de haut et doit rester collé au bas d'une page : rien ne
vient jamais s'imprimer par-dessus.

### Payer une facture reçue

« 🏦 Générer paiement » prépare le paiement d'une facture fournisseur.
« ⬇ Export ZIP » télécharge un lot.

### Bon à savoir

- **Rien ne part tout seul.** Préparer un lot ne l'envoie pas.
- **Une adresse postale incomplète bloque la QR-facture.** Rue, code postal et
  localité sont nécessaires : c'est la fiche du Répertoire qu'il faut
  compléter, pas la facture.

---

## 6 bis. Réservation des courts — l'état réel

La page **Réservation** (publique, hors console) sait déjà faire réserver un
court à un membre, avec tarif membre ou externe et choix d'un partenaire.
**Ce parcours n'a jamais servi** : les 2 627 réservations enregistrées sont
toutes des cours ou des abonnés d'hiver, créés depuis la console.

⚠ **Il n'y a aujourd'hui aucun membre cotisant enregistré.** Le tarif membre
et la liste « — Choisir un membre — » reposent tous deux sur la même
question : cette personne a-t-elle le rôle **membre**, marqué **payé**, sur
la saison de **cotisation** en cours ? Tant que personne ne porte cela, la
liste est vide et tout le monde est au tarif externe.

**Pour ouvrir la réservation aux membres**, il faut donc d'abord les saisir :
fiche de la personne › onglet **Saisons** › saison de cotisation en cours ›
rôle **membre** › cocher **payé**. C'est la même donnée qui sert au tarif et
à la liste des partenaires — elles ne peuvent plus se contredire (db/266).
## 7. Heures

### Ce que c'est

Les heures des coachs et des profs, pour la paie. Deux sous-onglets :
« Décompte » et « Privés ». Deux sections : « Coachs — cours » et
« Profs — études ».

⚠ **Les leçons privées ne sont pas payées par l'académie.** Les cours de type
**« Privé »** et **« Privé-adultes »** sont suivis dans le sous-onglet
**« Privés »** et n'entrent **ni dans le décompte, ni dans les salaires, ni
dans l'export fiduciaire**. C'est une règle de l'académie, la même pour tout
le monde — pas un arrangement par coach. Jusqu'au 01.12.2026 seul
« Privé-adultes » l'était : « Privé » était payé à tous sans que personne
l'ait décidé.

⚠⚠ **C'est le TYPE de cours qui décide, pas le mot « privé ».** Le même jour,
on s'est aperçu que 22 des 26 cours classés « Privé » n'étaient pas des leçons
particulières : deux groupes hebdomadaires de quatre joueurs, encadrés et
payés par l'académie. Les exclure retirait 240.– du décompte de novembre de
deux coachs, en silence. Ils ont leur propre type, **« Groupe Réfugiés »**,
payé normalement.

**Un type ne peut pas porter deux règles de paie.** Avant de ranger un cours
sous un type existant parce que le nom ressemble, vérifier qui paie : si la
réponse diffère, c'est un type à part. Les types et leur règle se voient dans
**Cours › Types de cours**.

### Qui voit quoi

Deux cercles, et ils ne se recouvrent pas.

- **Les heures** — nom, cours faits sur cours prévus, heures, camps : admin,
  superadmin, secrétariat et **head coach**. C'est le suivi du travail de
  l'équipe.
- **L'argent** — tarif horaire, montant dû, IBAN, extra, net à payer, payé,
  et les fiches de salaire : **admin, superadmin, ou l'étiquette « Paie
  (salaires) »**. Personne d'autre, head coach compris.

Pour qui n'a pas la paie, ces colonnes ne sont pas seulement masquées : le
serveur ne les envoie pas (db/230). Jusqu'au 06.11.2026 elles partaient dans
le navigateur de tout head coach — tarif, montant et IBAN de chaque collègue.

### La colonne VALIDÉ : deux informations dans la même case

| Ce qu'on lit | Qui le pose | Ce que ça dit |
|---|---|---|
| le **nombre** — *25/26* | personne, c'est compté | combien de séances ont leur **appel fait** |
| la **couleur** | **vous**, d'un clic | le décompte est **relu et approuvé** : c'est bien ce que cette personne touche |

Et la colonne **Payé**, plus loin, dit une troisième chose : le **virement
est parti**.

**Ce que « l'appel est fait » veut dire au juste.** Pour un cours ordinaire,
c'est le coach pointé **Présent**. Pour un cours **détaillé** — pro ou
sport-études réparti sur plusieurs courts ou plusieurs coachs — c'est le
**détail de séance** qui fait foi : qui a joué, avec qui, combien de temps.
Et si ce détail n'a jamais été ouvert, on retombe sur l'appel, comme pour un
cours ordinaire : le cours est alors payé à sa durée entière, donc il compte.

⚠ **Un détail de séance rempli à moitié est plus dangereux qu'un détail
vide.** Dès qu'un seul bloc existe, chaque coach ne touche que la somme de
**ses** blocs — un coach présent mais sans bloc à son nom reçoit zéro. C'est
ce qui est arrivé en novembre 2026 : six cours encadrés à deux, le détail
rempli pour un seul des deux coachs, et douze heures disparues du décompte
de l'autre sans rien signaler (db/267). Quand on ouvre le détail d'une
séance, **on le remplit pour tous les coachs du cours**.

Les quatre aspects de la case :
- **25/26** en gris — des appels manquent, pas encore approuvé ;
- **✓ 54/54** en vert — tous les appels sont faits, pas encore approuvé ;
- **✓ 30/30** en bleu — **approuvé** ;
- **⚠ 23,25 h** en orange — approuvé, puis le total a bougé.

**Cliquer sur la case** l'approuve. Recliquer retire l'approbation.

⚠ **L'approbation retient le total du moment.** Si le décompte change
ensuite — une séance validée, une absence corrigée — la case passe à
l'orange et affiche le chiffre approuvé : *« ⚠ 23,25 h »* alors que la
personne en est à 24,25. Un clic de plus la remet à jour sur le nouveau
total. Sans cela, une approbation posée en début de mois continuerait de
couvrir un montant qui n'existe plus.

Cliquer sur une case **à jour** retire l'approbation ; cliquer sur une case
**périmée** la revalide au nouveau total — c'est presque toujours ce qu'on
veut, et ça évite d'effacer la trace pour la reposer juste après.

Réservé à **admin, superadmin ou l'étiquette « Paie (salaires) »** : pour
les autres, la case reste du texte. Voir les heures de l'équipe et décider
de ce qu'on verse sont deux droits différents.

### Les profs d'études : comment une journée se valide

Un après-midi d'études vaut **4 h** au prof, et il ne compte que s'il est
validé. Deux chemins, et un seul :

1. **Le prof confirme son après-midi** — il clique sur son nom dans le
   Calendrier des études, à partir de 12h50 le jour même, et indique ses
   heures (4 par défaut). C'est le chemin normal.
2. **La journée est complète** — chaque élève **qui vient en étude** a une
   ligne de présence ce jour-là (présent, en retard, absent ou « pas prévu »,
   peu importe, mais une ligne). Le prof a fait son travail, la journée se
   valide toute seule.

**« Qui vient en étude » n'est pas « qui est en sport-études ».** Sur treize
sport-études, trois vont à l'étude ; les autres sont « pas prévu » tous les
jours de la saison. La journée n'attend donc que ces trois-là. C'est la même
liste que les colonnes du Calendrier des études — un seul groupe, trois
endroits qui le lisent.

⚠ Jusqu'au 01.12.2026 la garde réclamait une ligne pour **les treize**, et
regardait le groupe **tel qu'il est aujourd'hui**. Deux élèves inscrites en
sport-études en cours de saison, sans planning d'étude, ont donc suffi à
vider **toute la saison, mois déjà passés compris** : trois profs sont restés
à *0/4 journées, 0 h* depuis la rentrée sans que rien ne le signale. La garde
demandait treize lignes dans une grille qui n'en montre que trois, ce qui la
rendait invérifiable.

Donc : si un prof affiche moins que son dû, regardez **les cases vides du
Calendrier des études** pour les élèves affichés, et le bandeau orange
au-dessus de la grille, qui nomme les sport-études **sans planning d'étude**.
Ceux-là ne bloquent personne ; s'ils doivent venir, leur planning se pose
dans **Par jeune**.

### Confirmer son après-midi d'études (prof)

Après votre après-midi, deux gestes dans **Études › Calendrier**, dans cet
ordre :

1. **pointez vos élèves** — un clic par case : présent, en retard, absent,
   pas prévu, puis vide à nouveau ;
2. **confirmez votre après-midi** — cliquez sur votre nom sous la date.

Dès que toutes les cases d'élèves de la journée sont remplies, votre pastille
passe en **orange** et affiche *« — à confirmer »* : c'est le second geste
qui reste à faire. La grille a l'air finie à ce moment-là, et c'est
précisément là qu'on oublie son propre clic.

Chaque journée porte le nom de son ou ses profs sous la date. **Cliquez sur
votre nom** pour confirmer :

- un clic → **présent**, l'écran demande vos heures (4 par défaut) ;
- un deuxième clic → **absent** ;
- un troisième → la case redevient blanche.

Votre propre pastille est **encadrée de bleu**. Jusqu'au 01.12.2026 le
premier clic posait **absent**, et un prof qui cliquait une fois pour
confirmer sa journée se marquait absent sans un mot — c'est corrigé, le
premier clic dit « j'étais là ».

⚠ **Avant de vous déclarer présent, marquez les élèves de la journée** — ceux
qui sont dans la grille, c'est-à-dire ceux qui viennent en étude, pas tous
les sport-études. Si une case est encore vide, la console refuse et **vous
dit lesquels** : *« Il manque la présence de … »*, suivi des prénoms. « Pas
prévu » (—) est une réponse valable et suffit.

⚠ **La saisie ouvre à 12h50 le jour même**, et seulement sur les journées
qui vous sont attribuées. Les autres lignes sont grisées. Rien ne se périme
ensuite : un après-midi oublié se confirme plus tard.

**Admin, superadmin et head coach** peuvent pointer la présence de
**n'importe quel prof** de la journée, sans attendre 12h50 et sans que les
jeunes soient tous marqués — c'est le seul moyen de rattraper un prof qui a
oublié, et le pendant de la réparation d'appel des coachs. Leurs pastilles
sont cliquables mais sans l'anneau bleu.

### La colonne « Extra (brut) » : des lignes, pas un montant

Tout ce qui s'ajoute au décompte du mois et ne vient ni des cours ni des
après-midis d'études : **un jour de tournoi** passé à suivre nos joueurs le
week-end, **des heures hors contrat**, ou autre chose.

La case montre le **total** et, en pastille, **de combien de motifs** il est
fait. Un clic ouvre le détail et permet d'ajouter une ligne :

| Champ | À quoi il sert |
|---|---|
| **Motif** | Jour de tournoi · Heures hors contrat · Autre |
| **Date** | facultative, mais c'est elle qui rend un jour de tournoi vérifiable |
| **Jours / Heures** | la quantité — le libellé suit le motif choisi |
| **Tarif unitaire** | ce que vaut un jour, ou une heure |
| **Précision** | facultative : le lieu, le tournoi, le joueur accompagné |

Le **tarif proposé est le dernier employé** pour cette personne et ce motif.
Rien n'est codé en dur : les montants d'un contrat sont ceux d'**une**
personne, pas une règle de l'académie, et le coach suivant aura les siens.
La deuxième saisie ne demande donc qu'un clic, sans rien figer.

Le total des lignes est ce qui part dans la colonne Montant, le décompte PDF,
le CSV et l'export fiduciaire — rien n'a changé en aval, seul l'intérieur du
chiffre est devenu lisible.

Une **déduction** s'écrit avec un tarif négatif.

⚠ Jusqu'au 01.12.2026 c'était un **montant libre**, un seul par personne et
par mois. Trois valeurs existaient en tout, dont une dont plus
personne ne savait de quoi elle était faite. Elles ont été reprises telles
quelles, en ligne « Autre », avec la mention que le motif n'avait pas été
enregistré.

⚠ Une personne qui n'a **que** des extras ce mois-là — un coach parti un
week-end sans donner de cours — apparaît quand même dans la liste. Sans cela
sa ligne n'existerait pas et son extra ne se verrait nulle part.

Réservé à **admin, superadmin ou l'étiquette « Paie (salaires) »**, comme
tout le reste de l'argent.
### Mes heures et mes fiches de salaire

Tout le monde, coach ou prof, a son propre bloc en haut de l'onglet Heures —
même sans aucun droit sur la paie de l'équipe :

- **Mes heures — <mois>** : les heures du mois, cours validés sur cours
  prévus, et pour les profs les après-midis d'études. Une heure n'est comptée
  que si l'appel a été fait : tant qu'il manque des cours, la ligne le dit.
- **Mes fiches de salaire** : une ligne par mois, avec le net à payer et un
  bouton **📄 Voir la fiche** dès que la fiduciaire a renvoyé le PDF. Chacun ne
  voit que les siennes, y compris si quelqu'un d'autre est connecté à côté.

Le bouton marche aussi bien sur téléphone que sur ordinateur. **Sur un écran
tactile, le PDF s'ouvre dans la console elle-même**, dans la visionneuse (on
agrandit, on réduit, on télécharge avec le bouton ⬇), et non dans un nouvel
onglet : les navigateurs de téléphone bloquent l'ouverture d'un onglet quand
le document doit d'abord être demandé au serveur, et le bouton semblait alors
ne rien faire (constaté le 18.11.2026). Sur ordinateur, le PDF s'ouvre dans
un nouvel onglet comme avant.

### Déposer les fiches de salaire du mois

La fiduciaire renvoie **un seul PDF** qui contient toutes les fiches du mois,
une page par personne. Il n'y a rien à découper à la main : le bouton
**« Importer un PDF de salaires »** du bloc Salaires (onglet Heures) le fait.

1. Choisir le fichier. La console lit chaque page et ouvre la fenêtre
   **« Fiches de salaire — lecture du PDF »** : une ligne par page, avec le
   nom lu, le n° AVS, le mois, le brut et le net.
2. Chaque page est rapprochée d'une fiche du répertoire — **par le n° AVS
   d'abord**, par le nom ensuite. C'est l'AVS qui fait le travail : le PDF de
   novembre 2026 portait « Gamela Carvahlo » et « Mueli Enéa » là où le
   répertoire dit « Gamela Carvalho » et « Meuli Enéa », et les deux pages ont
   trouvé leur fiche quand même. Une ligne sans correspondance se règle à la
   main dans le menu de la colonne.
3. « Importer » découpe le PDF, dépose chaque page dans le casier de la
   personne et renseigne son net et son brut.

Chacun voit alors sa fiche, et lui seul, dans **Mes fiches de salaire**.

⚠️ Un AVS retenu la première fois est **enregistré sur la fiche** : les
imports suivants sont exacts d'emblée, même si la fiduciaire change
l'orthographe d'un nom.

⚠️ **Une personne dont le rôle ne figure pas dans la liste de l'import sort
« non trouvé » même avec le bon n° AVS** — elle n'est jamais chargée, donc le
rapprochement ne peut pas la voir. L'étiquette **senior coach** manquait ;
ajoutée le 02.12.2026. Tout rôle qui touche un salaire doit y être.

⚠️ Le PDF de la fiduciaire ne contient que les personnes qu'**elle** paie. Une
ligne de salaire saisie dans la console sans page correspondante dans le PDF
reste sans fiche, et c'est normal pour qui est payé sur facture — mais cela
vaut la peine de regarder laquelle.

### Sortir un décompte

1. Choisir la période.
2. « ⬇ Décompte PDF » pour le document, ou « Exporter (CSV) » pour le tableur.
3. « ✉ Envoyer à la fiduciaire » transmet le PDF par mail à Sara
   (saraninetti@gmail.com), depuis info@teamlausanne.ch. Le bouton prévient
   d'abord si des coachs ou des profs n'ont pas tout validé — leurs heures
   partiraient incomplètes. Le mail se retrouve ensuite dans
   Messagerie › Envoyés, à la prochaine relève.

### Payer un camp à l'heure plutôt qu'au forfait

L'encadrement d'un camp se paie normalement **au forfait** : le montant est
posé sur la fiche du coach dans le camp, et une semaine de stage ne produit
aucun cours. Quand on convient exceptionnellement de le payer **à l'heure**,
il faut faire les deux gestes, dans cet ordre :

1. **Poser les heures.** Créer un cours par demi-journée dans Cours →
   Planning, aux vraies heures, avec le coach dessus — et **le marquer
   présent**. Sans la présence, le cours existe mais compte **zéro heure** :
   c'est la règle du décompte, pas un bug.
2. **Retirer le forfait du camp.** Dans la fiche du camp, mettre son forfait à
   **0** et écrire pourquoi dans la note.

**Le deuxième geste est celui qu'on oublie.** Le forfait et les heures
s'additionnent : un coach à qui l'on pose 15 h à 40.– sans toucher à son
forfait de 350.– reçoit 950.– au lieu de 600.–, et rien à l'écran ne le
signale.

*Exemple réel — Yann Perez, camp d'automne semaine 2 (19–23.10.2026) : 3 h
chaque matin à 40.–, soit 600.–, à la place du forfait de 350.–.*

### Bon à savoir

- **Un coach à 0 h qui a donné cours** : voir Cours → « un cours détaillé sans
  segment compte zéro ».
- Les coordonnées bancaires et les tarifs d'un coach se règlent dans son
  sous-onglet Coach, pas ici.
- **Le tarif horaire** d'un coach est enregistré une fois et s'applique tout
  seul au décompte : il n'y a rien à ressaisir chaque mois.

---

## 8. Note de frais

### Ce que c'est

Les dépenses que vous avancez de votre poche pour l'académie : carburant,
fournitures, repas, affranchissement. Vous les saisissez, vous joignez le
justificatif, et l'académie vous rembourse.

**Qui voit quoi** : chacun voit **ses** dépenses. Dan, Raphaël et Arsalan
voient celles de tout le monde et peuvent les corriger — Arsalan vérifie que
chaque dépense est rangée sous le bon compte.

### Regrouper plusieurs dépenses en une note

Pour éviter un virement par ticket, les dépenses se rangent dans une **note**
que vous nommez vous-même : « Déplacement Bologne », « Matériel octobre ».
Tout ce qui est saisi pendant qu'une note est ouverte y est rattaché.

1. **« + Nouvelle note »**, donnez-lui un nom.
2. **« + Ajouter une dépense »**, juste à côté, ouvre la fiche : date, montant,
   catégorie, n° de transaction, remarque. C'est là que se saisit le détail.
   Avec un reçu en PDF, « ⬆ Déposer un justificatif » remplit la fiche tout
   seul. Une note encore vide affiche ces deux boutons en grand au milieu.
3. Recommencez pour chaque ticket : tant que la note est choisie dans le menu,
   chaque dépense s'y range.
4. **« Envoyer la note »** quand elle est complète. Le secrétariat la voit
   prête, et la rembourse **en un seul paiement**.

Le menu déroulant en haut choisit la note affichée ; « Toutes les dépenses »
montre tout, notes confondues. L'état se lit à côté : **À compléter**,
**Envoyée**, **Remboursée**.

« Marquer remboursée » n'apparaît que pour qui paie (Arsalan, Dan, Raphaël) :
elle passe la note ET toutes ses lignes en remboursées, d'un coup.

Supprimer une note ne supprime pas ses dépenses : elles redeviennent des
dépenses isolées, et peuvent être rangées dans une autre note.

### Ajouter une dépense — la bonne façon

1. **« ⬆ Déposer un justificatif »** et choisir le fichier — **un PDF ou une
   photo** (PNG, JPEG ; une photo d'iPhone en HEIC est convertie toute seule).
2. Avec un **PDF**, la fiche s'ouvre **déjà remplie** : date, montant,
   n° de transaction, catégorie, lus dans le document. Avec une **photo**,
   elle s'ouvre vide : la lecture automatique ne marche que sur un document.
3. **Vérifier**, corriger si besoin, puis « Enregistrer ».

Ce qui n'a pas pu être lu reste vide plutôt que deviné. Le bandeau en haut de
la fiche dit ce qui a été lu et avec quelle confiance.

« + Saisir à la main » fait la même chose sans fichier.

### Ajouter le justificatif oublié d'une dépense déjà saisie

Dans la colonne **Justificatif**, le mot rouge **« manquant » est cliquable** :
un clic ouvre la dépense et demande tout de suite le fichier. Choisir le PDF
ou la photo, puis **« Enregistrer »** — la dépense est complétée, pas refaite.

La même chose se fait depuis la fenêtre d'une dépense, avec
**« 📎 Choisir un justificatif »**. Quand il y en a déjà un, le bouton propose
de le **remplacer** : l'ancien fichier est effacé une fois le remplacement
enregistré.

> Jusqu'au 23.11.2026, le justificatif ne pouvait se poser qu'**à la création**
> de la dépense. Pour rattraper un ticket oublié, il fallait supprimer la ligne
> et tout ressaisir.

Le PDF « Récapitulatif + justificatifs » accepte les deux : un PDF est recopié
page à page, une photo est posée sur une page A4 à sa taille, avec le même
bandeau bleu « Dépense n° … ».

**« Je ne vois pas mon fichier dans la fenêtre de choix. »** La fenêtre
n'affiche que les formats attendus par le bouton sur lequel on a cliqué — le
reste du dossier est masqué, même les fichiers téléchargés à l'instant. Pour
un justificatif de note de frais : PDF, PNG, JPEG et les photos d'iPhone
(HEIC). Un WebP, un ZIP ou une capture en AVIF n'apparaîtront pas, et c'est
voulu : ils ne se joignent pas au PDF récapitulatif.

> Avant le 23.11.2026, ce bouton n'acceptait **que des PDF** : une photo de
> ticket restait invisible dans le dossier Téléchargements, sans un mot
> d'explication. Les mêmes filtres ont été élargis pour les certificats, les
> factures reçues, les fiches de salaire et les encaissements.

### Le cycle d'une dépense

| État | Ce que ça veut dire |
|---|---|
| **À valider** | Saisie, pas encore confirmée. Modifiable et supprimable. |
| **Validée** | Confirmée par son auteur. **Le justificatif est obligatoire ici.** |
| **Remboursée** | Versée. Son auteur ne peut plus la modifier. |

« Valider » n'apparaît que si un justificatif est joint : c'est la règle de la
note de frais, pas un caprice de l'écran. « Remboursée » est réservé à Dan,
Raphaël et Arsalan.

### Le total

En bas à droite, en gros. **Il porte sur les lignes affichées**, et son
libellé suit le filtre : « À rembourser », « Déjà remboursé », « En attente
de validation ». Si le chiffre vous surprend, regardez d'abord quel filtre est
actif.

### Sortir la note de frais

- **« ⬇ Excel »** — le tableau complet avec le total, pour la comptabilité.
- **« ⬇ PDF »** — le même récapitulatif, à imprimer ou à envoyer.
- **« ⬇ Justificatifs (PDF unique) »** — un seul fichier : le récapitulatif en
  page de garde, puis **tous les justificatifs à la suite**, chacun coiffé
  d'un bandeau « Dépense n° · date · montant ».

Les dépenses sont numérotées 1, 2, 3… dans les trois sorties. C'est ce qui
permet de retrouver le justificatif d'une ligne sans comparer les montants.

### Bon à savoir

- **Les trois exports disent ce que montre l'écran** : mêmes lignes, même
  ordre, même total. Filtrez avant d'exporter.
- **Une dépense sans justificatif** apparaît « manquant » en rouge, est
  comptée dans le total, mais ne peut pas être validée — et le PDF le
  signale.
- **Supprimer une dépense supprime aussi son justificatif.**

---

## 9. Réserv.

### Ce que c'est

La grille des courts. Sous-onglets « Jour » et « Réglages ».

### Réserver et se repérer

- « Aujourd'hui » revient au jour courant.
- « + Déplacement » pose un déplacement.
- Les vues « La semaine », « Le jour affiché », « Le mois ».
- La bande du haut montre **qui est hors du club** ce jour-là : on la lit
  avant de chercher un créneau.

### Les réglages

« Saison d'hiver », « Quotas & règles », « Visibilité des noms »,
« Tarifs (CHF) », « Email de confirmation », puis « Enregistrer les
réglages ».

### Bon à savoir

- **Un cours bloque déjà le court.** Ne pas doubler d'une réservation.
- **Le nombre de courts suit la saison**, sans rien régler : 12 en été, 6 en
  hiver.

---

## 10. Répertoire

### Ce que c'est

Les fiches de toutes les personnes : membres, juniors, parents, staff.
Sous-onglets « Personnes » et « Locations de courts ».

### Créer et retrouver

« + Nouveau » crée une fiche. Le champ de recherche filtre la liste : nom,
e-mail, téléphone **ou adresse** (rue, code postal, localité). Plusieurs mots
se combinent et les accents ne comptent pas : « pully cour » trouve les gens
de l'avenue de Cour à Pully.
« + Nouveau locataire » pour une location de court.

### La photo en tête de ligne

Chaque ligne de la liste commence par une pastille ronde : la photo de la
personne si sa fiche en a une, sinon ses initiales.

- Cliquer **la pastille** ouvre la photo en grand, avec le nom dessous.
  Fermer : la croix, la touche Échap, ou un clic à côté.
- Cliquer **ailleurs sur la ligne** ouvre la fiche, comme avant.
- Une pastille d'initiales n'est pas cliquable : il n'y a rien à agrandir.
  Pour ajouter la photo, ouvrir la fiche et cliquer « Prendre / choisir une
  photo ».

### La colonne « Filière »

Entre « Téléphone » et « Naissance ». Elle dit dans quel groupe se trouve la
personne **cette saison** : Kids Tennis, Club, Compétition, Performance,
Sport-études, Pro U18, Pro, Privé.

- Quelqu'un qui en cumule deux les voit toutes les deux, toujours rangées
  dans l'ordre de la progression (Compétition avant Pro, jamais l'inverse).
- La case est **vide** pour qui n'a pas de filière : le staff, les parents,
  les clients. Ce n'est pas un oubli.
- Des rôles de saison, seule la **saison en cours** compte. Pour les
  précédentes, ouvrir la fiche et son onglet « Saisons ».

La colonne ne connaît rien de plus que la liste : elle réunit l'étiquette
posée sur la fiche et le rôle de filière de la saison, exactement comme le
font déjà les boutons « Filtrer ». Cliquer « Compétition » donne donc les
lignes marquées Compétition, sans surprise dans un sens ni dans l'autre. Ce
qui n'est pas une filière — « Membre », « GameZone », « Coach » — reste dans
les filtres mais ne s'affiche pas dans cette colonne.

### Bloc « Mon espace » — accès et usage

En bas de la fiche, au-dessus des boutons. Une ligne par adresse e-mail
susceptible d'ouvrir l'app pour cette personne, et ce qu'elle en fait :

- **app installée depuis le …** — elle a l'app sur son téléphone ;
- **navigateur seulement — l'app n'est pas installée** — à relancer ;
- **compte créé, jamais connecté** — l'invitation n'a pas abouti ;
- **invitée le … — pas encore activée** ;
- **pas de compte** ;
- **Aucune adresse e-mail sur cette fiche** — il faut d'abord en saisir une.

Sous chaque adresse, d'où elle vient : l'e-mail de la fiche, un parent
rattaché par « Liens familiaux », ou le champ « Parent 1 / 2 ». ⚠ Une adresse
qui n'est QUE dans « Parent 1 / 2 » n'ouvre pas l'accès : seul l'e-mail
principal de la fiche le fait. Pour qu'un parent entre, son adresse doit être
l'e-mail de sa propre fiche, elle-même rattachée à l'enfant.

Un compte se crée toujours avec **l'e-mail de la fiche** : il est repris
automatiquement à chaque enregistrement, donc corriger l'adresse ici corrige
aussi l'identifiant de connexion.

### Les trois notions de rôle

C'est le point qui prête le plus à confusion :

1. les **étiquettes** de la fiche : ce que la personne est (junior, parent…) ;
2. les **accès** : ce que le compte peut ouvrir — c'est ce que lit la
   sécurité ;
3. le **rôle de filière par saison** : kidstennis, club, compétition,
   performance, sport-études, pro, pro U18, adultes.

La fiche synchronise les deux premiers : poser une étiquette ouvre l'accès
correspondant. L'onglet « Saisons » de la fiche garde l'historique.

#### Mettre quelqu'un dans un programme

Sur la fiche, le bloc **« Filière — saison 2026/27 »**, juste au-dessus des
rôles : un clic sur KidsTennis, Club, Compétition, Performance, Sport-études,
Pro U18, Pro ou Privé l'ajoute, un second clic le retire. **C'est enregistré
tout de suite** — inutile de cliquer « Enregistrer » en bas de la fiche. On
peut en cumuler plusieurs.

C'est ce qu'il faut faire pour un enfant arrivé par un **tournoi GameZone** :
sa fiche existe déjà (créée automatiquement par le tournoi) et ne porte que la
pastille GameZone. Lui poser une filière suffit — il apparaît alors dans le
sélecteur de joueurs des cours, dans les listes par filière et dans la colonne
« Filière » du Répertoire.

Ce bloc ne montre que la **saison en cours**. Les saisons passées, les
cotisations « Membre » et les intentions (reste / monte / descend / part)
restent dans l'onglet **Saisons**, qui écrit exactement la même chose : les
deux vues se mettent à jour l'une l'autre.

#### Quand quelqu'un arrête en cours de saison

Sous les pastilles de filière : **« A arrêté le … »**, une date et un motif
facultatif. La console affiche alors **combien de séances ont eu lieu jusqu'à
cette date** — et combien de présences, « en retard » comptant comme présent.

Mettre la date plutôt que **retirer la filière**, c'est tout l'intérêt :
retirer la pastille efface le fait que l'enfant a suivi des cours, et personne
ne sait plus ce qui lui est dû. La ligne reste, datée. Pour annuler un arrêt
— reprise, erreur de saisie — le bouton **« Toujours inscrit »** remet tout à
zéro.

L'arrêt vaut pour **toutes** les filières juniors de la personne sur cette
saison : quelqu'un qui arrête le tennis n'arrête pas sa seule ligne
Compétition en gardant Club.

> La console ne calcule **aucun prorata**, et c'est voulu. Pour un prorata il
> faudrait un dénominateur — « 12 séances sur 34 » — or les cours ne sont
> créés qu'à quelques semaines d'avance : le même calcul donnerait 12/14 en
> décembre et 12/90 en mars. Le chiffre vérifiable, c'est le nombre de séances
> données jusqu'à l'arrêt. Le montant reste une décision.

La personne **reste dans « À facturer »**, sur fond ambre, avec sa date
d'arrêt et son nombre de séances, et le prix affiché est le **plein tarif** —
une référence, pas le montant à envoyer. « Facturer seul » permet de
l'ajuster. La sortir de la liste reviendrait à effacer la créance en silence.

#### Coach, senior coach, head coach

Trois marches, et la différence tient en une phrase.

- **Coach** : ses cours, les feuilles de match, les tests et le suivi
  physique, et **ses** heures à lui.
- **Senior coach** (depuis le 06.11.2026) : tout cela, **plus** le fil de
  suivi d'un jeune — il écrit dans « Suivi » comme un head coach — plus le
  Calendrier, les Réservations, les Anniversaires et l'onglet Mental. Et
  depuis le 16.11.2026, il **répare l'appel des cours où il est coach**, sans
  limite de délai : voir « Rattraper un appel oublié », plus haut.
- **Head coach** : tout cela, plus le Dashboard, les Stages, **Prospects**
  (la liste de scouting, qui nomme des mineurs) et, dans **Heures**, le
  décompte de **toute** l'équipe.

Ce qui sépare un senior coach d'un head coach est donc volontaire : on confie
le suivi des jeunes sans ouvrir le scouting ni les heures des collègues. Un
senior coach garde son propre onglet Heures — il en a besoin pour être payé —
mais n'y voit que lui.

Aucun des trois ne voit les **salaires** : cela demande le rôle admin ou
l'étiquette « Paie (salaires) », et rien d'autre.

### Onglet « Certificats » de la fiche

Les diplômes et formations du staff qui enseigne, avec le justificatif scanné.
Apparaît sur la fiche d'un **moniteur, coach, coach privé, coach physique,
senior coach, head coach, prof ou coach mental** — pas sur celle d'un junior,
d'un parent, du concierge ni du secrétariat.

**Qui le voit** : l'admin, le superadmin, le secrétariat et le head coach,
c'est-à-dire exactement ceux qui ont le Répertoire. Un coach ne voit pas ses
propres certificats : il n'a pas cet onglet du tout.

Le tableau donne, par ligne : l'intitulé (et la remarque en dessous),
l'organisme, la date d'obtention, la validité, et 📄 **Voir** pour ouvrir le
justificatif. La croix supprime la ligne **et** son fichier.

**Ajouter un certificat**

1. L'**intitulé** — seul champ obligatoire. Le champ propose les formations
   courantes (moniteur J+S, Instructeur Swiss Tennis, BLS-AED…) ; on peut
   aussi écrire n'importe quoi d'autre.
2. L'**organisme**, les dates, une remarque : facultatifs.
3. « Choisir un fichier » : un **PDF, un JPEG ou un PNG**, 15 Mo au plus. Une
   photo prise avec un iPhone passe aussi. Le fichier est facultatif — on peut
   enregistrer une formation dont on n'a pas encore le papier.
4. « Ajouter le certificat ».

**La date de validité est tout l'intérêt.** Laissée vide, la ligne affiche
« sans échéance » : c'est le cas d'un diplôme acquis une fois pour toutes.
Remplie, le tableau marque **« expiré »** en rouge dès le lendemain de la
date, et **« dans N j »** en orange dans les 90 jours qui précèdent. C'est
ce qu'il faut pour les reconnaissances J+S et le BLS-AED, qui se renouvellent.

Les justificatifs sont dans un espace privé : ils ne s'ouvrent que par un lien
signé, valable dix minutes, et personne d'autre ne peut les atteindre — même
en connaissant l'adresse.

### Onglet « Factures » de la fiche

Toutes les factures émises qui concernent la personne, toutes années
confondues, de la plus récente à la plus ancienne : n°, date, libellé,
montant, reste à payer, état, et 📄 pour ouvrir le PDF. En tête, le total
facturé et ce qui reste dû. Une facture y figure si elle est pour ce joueur,
adressée à cette personne, ou envoyée à l'une de ses adresses e-mail : la
fiche d'un parent montre donc les factures de ses enfants (« pour … »).
Visible seulement pour l'admin et le tag « Finance », comme l'onglet Factures.
Lecture seule : on modifie ou encaisse une facture dans Factures.

### Licences et mytennis

« Retrouver les licences », « Chercher sur mytennis », « Importer (Excel) ».

### Bon à savoir

- **Une fiche sans code postal bloque la facturation.** C'est ici qu'on
  complète, pas dans Factures.

---

## 11. Calendrier

### Ce que c'est

Le calendrier de l'académie : événements, cours d'essai, vacances, fermetures,
absences.

### Ajouter une entrée

1. « ＋ Ajouter un événement ».
2. Remplir « Nouvel événement ». Le menu « Type » propose Événement,
   **Appel**, **Cours d'essai**, Session de test tennis, Camp, Fermeture,
   Vacances, Absence.
3. « Enregistrer ».

La ligne apparaît **tout de suite**, entourée de vert le temps de la repérer.
Pas besoin de recharger la page.

Si la date tombe **hors de ce qu'on regarde**, la vue s'y rend d'elle-même :
un événement de février enregistré depuis novembre amène sur février. En vue
**Liste**, les bornes s'élargissent au lieu de bouger, pour ne pas perdre de
vue le reste de la saison. Auparavant la ligne partait bien en base, mais
restait invisible — et recharger la page n'y changeait rien, puisqu'elle
rouvre sur le mois en cours.

Les **cours d'essai** ont leur propre type parce qu'il y en a beaucoup :
posés en « Événement », ils se perdaient parmi les réunions. Ils sont
**internes** comme le reste par défaut, ont leur couleur (turquoise) et se
filtrent tout seuls dans la vue Année.

Les **appels** ont leur propre type pour la même raison : quand on en pose
plusieurs par semaine, une liste où tout est bleu « Événement » ne distingue
plus un appel de midi d'une porte ouverte. Ils sont **internes** — ils ne
paraissent ni sur le site, ni dans Mon espace, ni chez les familles, et aucune
case de filière ne s'applique à eux — portent l'**orange**, se filtrent tout
seuls en vue Année, et acceptent la **répétition** (un point hebdomadaire se
pose une fois).

### Répéter une entrée

Pour une échéance qui revient — « tous les 20 du mois, vérifier que la
facturation est partie » — le formulaire a un menu **« Répéter »** :

- Chaque semaine
- Toutes les 2 semaines
- **Chaque mois, à la même date** (le 20, le 1ᵉʳ…)
- Chaque mois, le même jour de semaine (le 3ᵉ mardi…)
- Chaque année

Avec un **« Jusqu'au »**, facultatif : sans lui on s'arrête à un an. Sous le
menu, une ligne annonce exactement ce qui va être créé — « Chaque mois, le 20
— 13 date(s), de 20.12.2026 à 20.12.2027 ». Au-delà de 30, une confirmation
est demandée. Le maximum est de 200 dates.

Chaque date devient une **entrée à part entière**, comme si elle avait été
posée à la main : elle se déplace, se renomme, se supprime seule, et tout le
reste de la console la traite normalement.

Quand on ouvre l'une d'elles, un bandeau rappelle qu'elle appartient à une
série. **Modifier ne touche que cette date.** « Supprimer » propose les trois
portées : *cette date seulement*, *celle-ci et les suivantes*, *toute la
série*.

Le 31 de chaque mois tombe sur le **dernier jour** des mois plus courts
(28 ou 29 février) plutôt que d'être sauté. Un « 5ᵉ lundi », lui, saute les
mois qui n'en ont pas. Un élément de plusieurs jours garde sa durée.

**Pas de répétition pour les vacances ni les absences** : ces deux types
alimentent le solde de congés, et les répéter viderait un solde que personne
n'a demandé.

### Qui verra cette ligne — le point important

Par défaut une entrée est **interne** : elle reste dans la console.

- Rien de coché → **interne**. Réunions, RDV, déjeuners : rien à faire.
- « Afficher sur le calendrier public » coché → visible **sur le site**.
- Une ou plusieurs **filières** cochées → visible par ces familles dans Mon
  espace, et **retiré du site public**.

Seuls les **événements** peuvent viser des filières. Les fermetures, camps,
vacances et jours fériés valent pour tout le monde.

Le formulaire écrit en toutes lettres où va la ligne. Dans la grille, une
pastille signale ce qui sort de la console : **verte** pour le site public,
**bleue** pour les familles d'une filière. **Pas de pastille = interne**,
l'état par défaut.

### Vacances et absences

« 🏖 Demander des vacances » et « 🤒 Déclarer une absence ».
Vues « Mois », « Année », « Liste des semaines » ; « Aujourd'hui » recentre.

L'onglet **s'ouvre toujours sur le mois en cours**, aujourd'hui entouré de
bleu. Les flèches et « Aujourd'hui » commandent à l'intérieur de l'onglet ;
c'est l'arrivée qui se recale, donc un détour par un autre onglet ramène au
mois en cours.

---

## 12. Application

Tout ce qui concerne l'app « Mon espace » : qui l'a, qui s'en sert, ce qui s'y
passe. **Cinq sous-onglets.** (Cet onglet s'appelait « Accès Mon espace » et ne
portait que les invitations ; elles sont maintenant dans « Qui a l'app ».)

### Statistiques

Une **période** en haut (7 jours, 30 jours, 90 jours, 1 an) commande tout
l'écran.

- **Les cinq vignettes** : combien de familles ont installé l'app, combien
  sont actives, combien de comptes se sont créés, le nombre moyen de jours
  d'utilisation, et les absences annoncées depuis l'app.
- **Adoption** : des familles inscrites à celles qui s'en servent. Chaque
  barre se compare aux **familles inscrites**, jamais à la barre du dessus —
  sinon deux étages égaux afficheraient 100 % et on ne verrait plus le trou.
- **Ouvertures par jour** : une personne compte **une fois par jour**, même si
  elle ouvre l'app dix fois. Les couleurs séparent les familles qui ont
  l'app installée de celles qui passent par un navigateur, puis l'encadrement
  et la direction.
  ⚠️ La mention « relevé tenu depuis le … » sous le graphique n'est pas un
  détail : **rien n'a été compté avant cette date**. Un mois vide au début
  veut dire « on ne comptait pas encore », pas « personne n'ouvrait l'app ».
- **Dernières ouvertures** : qui a ouvert l'app le plus récemment. Le badge à
  droite dit s'il s'agit d'une famille, de l'encadrement ou de la direction —
  les trois se mêlent, et sans lui un coach passerait pour une famille.

### Qui a l'app

La liste des comptes, par filière. Un compte = l'e-mail principal de la fiche
du jeune ; une famille dont l'adresse figure sur plusieurs fiches reçoit
**une seule** invitation et voit tous ses jeunes.

1. « Inviter les comptes sans accès » envoie l'invitation à ceux qui n'en ont
   pas encore ; « Inviter » / « Réinviter » le fait ligne par ligne.
2. La colonne **App** dit l'essentiel : l'app est-elle *installée*, ou
   simplement ouverte dans un *navigateur* ? Ceux qui sont en navigateur sont
   à relancer — sans l'app, pas de notification.
3. Le texte du « mail d'invitation » se modifie puis « Enregistrer le
   texte » ; « M'envoyer un test » l'envoie à soi-même d'abord.

### Annonces & notifications

Les **annonces** que les familles lisent en ouvrant l'app se composent dans
l'onglet **Accueil espace privé** (elles visent une saison et des filières) :
le bouton y mène, on ne les redouble pas ici.

Ce sous-onglet montre les **téléphones abonnés** aux notifications et les
**dernières notifications parties**. Pour abonner un téléphone : dans l'app,
Plus → Notifications → Activer.

### Voir l'app

1. « Aperçu sur téléphone » montre ce que la famille verra ; « ↗ Ouvrir en
   grand », « ↻ Recharger ».
2. « La console d'un coach, sur téléphone » (admin seulement) : choisir un
   rôle (coach physique, coach mental, coach, head coach, moniteur, prof) et
   une personne, et la console s'affiche dans le cadre telle qu'elle la voit :
   ses onglets, ses boutons, ses cours. Les données restent celles de l'admin,
   donc souvent plus larges : c'est pour la mise en page, pas pour vérifier
   des droits. Lecture seule : rien de ce qu'on fait dans le cadre n'est
   enregistré, un bandeau jaune le rappelle.

### Historique

Ce qui s'est passé, regroupé par jour : absences annoncées depuis l'app,
comptes créés, messages, demandes d'inscription, inscriptions aux stages, et
les appels faits par les coachs. Filtres **Période** et **Qui** (tout /
familles / encadrement), plus une recherche qui filtre la liste affichée.

La barre de couleur à gauche dit d'où vient la ligne : rose pour une famille,
ambre pour l'encadrement.

### Discussions

**Où c'est** : le dernier sous-onglet d'Application. Ce n'était pas le cas
au début — l'écran vivait dans le menu latéral, sous Communication ; il a été
déplacé ici (12.11.2026) pour que tout ce qui touche à l'app tienne au même
endroit. **Le coach désigné et le head coach n'ont que ce sous-onglet**, et
l'entrée du menu latéral s'appelle « Discussions » chez eux, pas
« Application » — elle ne promet que ce qu'elle contient. Les
cinq autres sont un écran de direction, et leur onglet Application s'intitule
directement « Discussions ». La pastille du menu latéral, elle, se pose
désormais sur **Application**.

**Ce que c'est** : la boîte de réception des fils « Prépa physique » et
« Mental » (db/238). À gauche la liste des conversations, la plus récente en
haut, avec le début du dernier message et une **pastille rouge** quand le
jeune a écrit depuis ton dernier passage ; à droite le fil, avec sa zone de
saisie et ses pièces jointes — c'est le même composant que dans Physique et
dans la fiche, donc les mêmes droits et le même envoi. La zone de saisie offre **deux
boutons** : un qui ouvre directement l'**appareil photo** du téléphone, et un
qui va chercher un **fichier** déjà enregistré. Un seul fichier part par
message, donc choisir dans l'un vide l'autre. Dans **Mental** c'est
« 📷 Photo » et « 📎 Document » ; dans **Prépa physique**, « 📷 Photo / vidéo »
et « 📎 Fichier », la caméra y filmant aussi un mouvement. Une photo d'iPhone
(HEIC) est convertie en JPEG à l'envoi, sinon le jeune ne pourrait pas
l'ouvrir ; les vidéos partent telles quelles. Les puces filtrent :
**Toutes**, **Non lues**, et le canal (ces deux dernières n'apparaissent que
pour qui voit les deux canaux, c'est-à-dire le head coach et la direction).
Ouvrir une conversation vaut lecture : la pastille et le compteur du menu
latéral retombent. Les jeunes **sans aucun message** figurent en bas de la
liste, pour pouvoir engager la conversation sans quitter l'écran.
Qui voit quoi est réglé par db/237 : Andreas pour le physique, Frédérique
pour le mental, plus le head coach et la direction. Un coach qui porte le
rôle sans être désigné voit une liste vide et la phrase qui l'explique.
Dans l'**aperçu « Voir comme »**, cet écran s'en tient au canal du rôle
regardé : la console d'Andreas ne montre que les conversations Prépa
physique, celle de Frédérique que les Mental, et les puces de canal
disparaissent — filtrer entre une seule chose n'a pas de sens. Ailleurs
l'aperçu ne fait que retirer des onglets et laisse passer VOS données ; ici
c'était gênant, parce qu'on voyait d'un écran les fils de l'autre. Le head
coach et la direction continuent de voir les deux canaux.
**Pourquoi cet écran existe** : avant, pour savoir si un jeune avait écrit,
il fallait ouvrir Physique, cliquer un joueur, dérouler sous les routines,
revenir, recommencer — dix-huit fois, sans aucune marque de « nouveau ».
Personne ne pouvait savoir qu'un message attendait.

### Si une famille demande : « on me propose d'installer l'application »

C'est voulu, et ce n'est pas une publicité. Une famille qui active son espace
depuis l'e-mail arrive dans **le navigateur** de son téléphone : l'app y
fonctionne, mais sans notification — donc sans prévenir d'un cours annulé. Un
bandeau lui propose donc l'installation, **uniquement** sur un téléphone, dans
un navigateur, et jamais une fois l'app installée. Il se referme, et ne
revient pas.

L'app est publiée sur les **deux** boutiques (App Store depuis octobre 2026,
**Google Play depuis le 10.11.2026**) : le bandeau mène donc au bon magasin
selon le téléphone. Le repli « ajoutez un raccourci à l'écran d'accueil » ne
sert plus que si une boutique venait à retirer l'app.

### Si une famille appelle : « l'app affiche Réessayer »

Ce n'est pas une panne de son compte. Quand Mon espace n'arrive pas à lire une
information, il l'écrit désormais franchement — pastille orange, « Pas de
connexion » ou « … indisponible », et un bouton **Réessayer** — au lieu de
faire croire qu'il n'y a rien à afficher. Avant, une coupure de réseau se
lisait « Rien de prévu cette semaine » et le parent gardait l'enfant à la
maison.

À dire au téléphone : toucher **Réessayer**, et si le message revient, sortir
et rouvrir l'app. Un cadre **gris en pointillés** (« Rien de prévu cette
semaine », « Pas encore de vidéo pour toi ») veut dire l'inverse : la lecture
a réussi, il n'y a réellement rien.

Deux autres messages peuvent apparaître, et ils sont normaux :

- **« Pas de connexion »** ou **« Mon espace n'a pas pu démarrer »** sur le logo,
  au lancement : l'app n'a pas pu se charger du tout, presque toujours faute de
  réseau. Avant, c'était un écran blanc et la famille croyait l'app cassée.
- **L'app se recharge toute seule** et redemande le mot de passe : la session
  a expiré. C'est voulu — sinon l'app restait ouverte avec tous ses onglets
  vides et sans explication. Rien n'est perdu, il suffit de se reconnecter.

### Les colonnes « Accès » et « App » — à ne pas confondre

- **Accès** répond à : *cette famille a-t-elle un compte, et l'a-t-elle
  activé ?* « connecté le … » est la date où elle a posé son mot de passe.
- **App** répond à : *s'en sert-elle, et depuis quoi ?* Soit « ✓ app Android /
  app iPhone / raccourci », soit **« navigateur — à relancer »**, suivi de la
  dernière ouverture et du nombre de jours d'utilisation.

La colonne App est celle qui sert à relancer : « navigateur — à relancer »
désigne les familles qui ouvrent Mon espace dans Chrome ou Safari et à qui il
faut proposer d'installer l'app. Le compte est en haut de l'écran.

**Pourquoi deux colonnes et pas une seule date.** « Dernière connexion » ne
veut pas dire « dernière utilisation ». Le mot de passe n'est demandé qu'une
fois ; ensuite l'app se reconnecte toute seule, et cette date ne bouge plus.
Une famille qui ouvre l'app tous les jours depuis six mois y affiche encore la
date de son premier jour. Seule la colonne App dit l'usage réel.

**Comptes d'avant le 05.11.2026** : ils affichent « pas rouvert depuis le
suivi ». Ce n'est pas « n'utilise pas l'app » — c'est « on ne sait pas
encore ». La mention disparaît à leur prochaine ouverture.

**Bon à savoir** : les robots d'aperçu de WhatsApp peuvent consommer un lien
d'activation avant la personne. C'est pour ça que le jeton vit dans le `#` de
l'adresse.

---

## 13. Réglages

Trois sous-onglets : « Accès & rôles », « Saisons », « Suivi de l'Aide ».

### Accès & rôles

« Accès des onglets par rôle » dit quel rôle voit quel onglet ;
« Enregistrer les accès » valide. « Comptes & rôles » liste les comptes.

### Saisons

« + Créer » ouvre une saison. On y règle la « Cotisation (membre) » et les
« Cours juniors ». « Bascule / reconduction » prépare la saison suivante,
« Appliquer la reconduction » l'exécute.

### Suivi de l'Aide

Ce que l'équipe demande à l'Aide sur 30 jours. Quatre chiffres —
Conversations, Questions, **Pas dans le guide**, Coût — puis le tableau des
conversations. Un clic ouvre tout l'échange, avec en tête les questions que le
guide ne couvrait pas.

La pastille **« Pas dans le guide »** est celle qui sert : chaque ligne y est
un morceau de guide à écrire. Réservé aux administrateurs.

---

## 14. Les autres écrans

Ces écrans ne sont pas encore décrits au même niveau de détail. L'Aide y
répondra qu'elle ne sait pas, et la question remontera dans
**Réglages → Suivi de l'Aide**, ce qui dira lesquels écrire en premier.

- **Dashboard** — vue d'ensemble du jour. « ↻ Actualiser ».
- **Inscriptions** — les demandes venues du formulaire public du site.
- **Prospects** — quatre sous-onglets. « Liste » (détection des joueurs par
  classement et résultats) et « Import / outils » ; **« Suivi »** (les
  familles qui se sont manifestées) et **« Visibilité »** (les organisations
  où l'on pourrait parler de nous), décrits aux deux chapitres suivants.
  « Import / outils » sert à alimenter la détection depuis mytennis ; il
  affiche « Clé d'import indisponible » si votre compte n'a pas aussi
  GameZone, où cette clé est rangée.
- **Accueil espace privé** — messages affichés dans Mon espace, par saison et
  par filière. « + Nouveau message ». Une ligne « @saison Saison —
  description » s'affiche avec l'icône de l'onglet correspondant.
  Deux sous-onglets : **« Messages »** (ci-dessus) et
  **« Actualités du site »**.
  - **Actualités du site** — sous les messages, Mon espace affiche aussi les
    articles de teamlausanne.ch. La filière du jeune décide **lesquels** sortent
    (cinq), et la **date décide de l'ordre : le plus récent en haut** (db/239),
    comme sur le site public. Avant, un article publié le matin même pouvait
    apparaître en cinquième position, sous des nouvelles de la semaine d'avant.
    On ne les écrit pas ici : on règle seulement **jusqu'à quand ils restent
    dans l'app**.
    Un tableau les liste, du plus récent au plus ancien, avec deux réglages :
    - **« Visible dans l'app jusqu'au »** — à poser en écrivant l'article,
      pendant qu'on connaît encore la fin de l'événement : le dernier jour du
      stage, la date de la fête, la clôture des inscriptions. L'article s'en va
      tout seul le lendemain, sans que personne n'y repense. **Laisser vide
      pour un article intemporel** (un portrait de coach, par exemple) : il
      reste, et c'est très bien — une famille qui arrive en mars a tout intérêt
      à le lire.
    - **« Dans l'app »** — l'interrupteur de secours, pour retirer un article
      aujourd'hui sans attendre une date.
    La colonne **« État »** dit ce que les familles voient en ce moment, et
    pourquoi : « Dans l'app », « Dans l'app jusqu'au … », « Périmée le … »,
    « Retirée de l'app », « Pas encore publiée sur le site ».
    Dans tous les cas **l'article reste publié sur teamlausanne.ch** : ces deux
    réglages ne touchent que l'app. Une page d'événement passé garde sa place
    dans les archives du site.
- **Messagerie** — les boîtes du club, un onglet chacune : **Team Lausanne**
  (info@), **Lausanne Open**, **Tournoi**, **LS Tennis** (admin@lstennis.ch,
  chez Infomaniak) et les boîtes privées, que seul leur propriétaire voit.
  Chaque boîte est relevée directement sur son serveur toutes les deux
  minutes : les mails **restent dans la boîte**, rien n'est déplacé ni marqué
  lu, et le dossier Spam est relevé aussi. Une boîte dont le mot de passe
  manque est simplement sautée — les autres continuent d'être relevées.
  « ✉ Nouveau message », « ↩ Répondre »,
  « Relever », « Brouillons », « Filtres ▾ ». La recherche à plusieurs mots
  trouve les messages contenant *chacun* des mots ; entre guillemets,
  l'expression exacte.
  Un fil se continue depuis **n'importe quel message, reçu ou envoyé** : le
  cadre de réponse est aussi sous les mails que vous avez envoyés, et écrit
  au destinataire du fil — utile quand votre dernier mot est resté sans
  réponse et qu'il faut relancer.
  **Les pièces jointes.** Le bouton « 📎 Joindre » accepte **15 Mo par
  fichier** et **18 Mo en tout** dans un même message — de quoi envoyer une
  présentation. Un fichier refusé l'est **nommément**, avec son poids et la
  limite ; les autres fichiers choisis en même temps sont gardés. Pourquoi
  deux chiffres : une pièce jointe est recodée pour le voyage et grossit d'un
  tiers en chemin, et beaucoup de messageries d'en face refusent un message
  au-delà de 25 Mo. Être arrêté ici vaut mieux que de croire un message parti
  alors que le serveur du destinataire l'a rejeté. Plus lourd que ça : passer
  par un lien de téléchargement.
  **La signature.** Un nouveau message s'ouvre déjà signé, et **chaque boîte
  a la sienne** — son logo, son slogan, ses liens.
  **Team Lausanne (info@)** : logo de l'académie, adresse, site, téléphone et
  compte Instagram. **Lausanne Open (info@lausanneopen.ch)** : logo du
  tournoi, « ITF M25 · 21 – 29 août 2027 · Lausanne » et la page du tournoi.
  **Tournoi (tournoi@)** : logo **GameZone**, « Des tournois juniors presque
  tous les week-ends ! » et la page GameZone — c'est la boîte des tournois
  juniors du week-end, à ne pas confondre avec celle du Lausanne Open.
  **LS Tennis (admin@lstennis.ch)** : blason du club, « Jouer. Partager.
  Ensemble. » et lstennis.ch. Les quatre portent le même téléphone et le même
  compte Instagram. Seule la boîte **privée** (la vôtre) s'ouvre sans
  signature.
  **Quand elle se pose toute seule : dans un nouveau message et dans un
  transfert. Nulle part ailleurs.** Un **cadre de réponse reste nu** — dans
  un fil où l'on s'écrit trois fois dans la journée, une signature à chaque
  tour n'a pas de sens. Pour en mettre une dans une réponse, c'est le bouton.
  **Le bouton « ✍ Signature »** est dans la barre d'outils, à côté de
  « 📎 Joindre », et il fait **les deux sens** : il met la signature, et il
  la **retire** d'un clic si elle est déjà là. C'est la façon la plus simple
  de s'en débarrasser — inutile d'essayer de la sélectionner à la souris, un
  bloc comme celui-là se sélectionne mal. Le texte que vous avez écrit n'est
  jamais touché, et le curseur revient au début du cadre pour que vous
  écriviez au-dessus.
  **Une signature n'empêche jamais d'envoyer.** Un message qui ne contient
  qu'elle part normalement : elle est là parce que vous l'avez voulue, et
  l'objet suffit souvent (« facture en pièce jointe »). Seul un cadre
  réellement vide, sans texte, sans signature et sans pièce jointe, est
  refusé. En revanche, une signature seule **n'enregistre pas de brouillon** :
  ouvrir un message et le laisser ne vous en fabrique pas un.
  **Si vous l'avez enlevée, elle ne revient pas.** Changer de boîte dans
  « De : » **remplace** la signature présente par celle de la nouvelle boîte,
  mais n'en remet pas une là où vous veniez de l'enlever.
  **Depuis votre boîte personnelle, vous choisissez.** Rien ne s'y pose tout
  seul : c'est voulu, un message privé ne doit pas partir avec le blason de
  l'académie au bas. Le bouton « ✍ Signature » y ouvre une liste de cinq :
  **votre signature personnelle** en tête — nom, fonction, votre adresse
  mail — puis les quatre marques (Team Lausanne Academy, Lausanne Open 2027,
  GameZone, TC Lausanne-Sports), pour les fois où vous écrivez au nom de
  l'une d'elles. Votre dernier choix remonte en tête la fois suivante, et
  « Annuler » ne touche à rien.
- **Newsletter** — « ✉ Nouvelle newsletter ». La lettre se compose par **blocs**
  (en-tête, titre, texte, image, image + texte, bouton, bandeau, chiffres,
  séparateur, pied), et la galerie de **modèles** en propose six prêts à
  l'emploi. « Dupliquer » rouvre une lettre déjà partie comme nouveau brouillon.
  **« ⤓ Importer »** ouvre dans l'éditeur une mise en page préparée ailleurs
  (un fichier `.json` contenant les blocs, et au besoin l'objet et le ciblage) :
  le fichier est seulement **ouvert**, rien n'est enregistré tant que vous
  n'avez pas cliqué « Enregistrer le brouillon », et rien n'est jamais envoyé.
  « ✉ Exemplaire » envoie une copie à une poignée d'adresses sans toucher ni
  aux destinataires ni aux statistiques.
  - **Inviter les familles à Mon espace.** Dans le champ **Lien** d'un bouton,
    le petit « Utiliser le lien d'activation » pose le gabarit
    `{{lien_activation}}`. À l'envoi, chaque destinataire reçoit **son** lien
    personnel : un compte Mon espace est créé à son adresse — sans mot de
    passe, la famille choisit le sien — et le lien vaut 30 jours. Une adresse
    qui a déjà un compte actif reçoit un simple lien de connexion ; une adresse
    sans jeune cette saison, un lien vers l'app, et rien n'est créé.
  - Une newsletter porteuse de ce lien **crée de vrais comptes**. Un bandeau
    orange le rappelle au-dessus d'« Envoyer », et l'envoi est **refusé** tant
    que « Envois activés » est éteint dans l'onglet **Accès** — le même
    interrupteur que les invitations. Un **test** n'ouvre jamais de compte : le
    bouton y mène à un lien d'exemple, qui affichera « lien invalide ».
  - Renvoyer la même invitation est sans danger : un lien déjà émis et non
    utilisé est **repris tel quel**, donc une famille présente dans deux
    filières — ou relancée la semaine suivante — reçoit toujours le même lien.
- **Social Media Planner** — « ＋ Nouvelle publication », vues « Calendrier »,
  « Tableau », « Grille », « Rushes ». Un accord écrit est obligatoire pour
  passer en « Programmé » : beaucoup des personnes filmées sont mineures.
  - Une publication enregistrée apparaît **tout de suite**, entourée de vert le
    temps de la repérer — sans recharger la page. Si sa date de parution tombe
    hors du mois affiché, la vue s'y rend d'elle-même.
  - **Sans date de parution**, une publication n'a pas de case dans le mois :
    elle se range dans le bac **« Sans date »**, au-dessus de la grille, d'où
    on la **glisse sur un jour** pour la programmer. Avant, elle existait en
    base et nulle part à l'écran.
- **Assistant** — le bot du **site public**, à ne pas confondre avec l'Aide.
  Sous-onglets « Statistiques », « Conversations », « Consignes », « Tester ».
- **Saison hiver**, **Casiers**, **Last scores**, **Anniversaires** — écrans
  simples, sans geste particulier.
- **Feuille de match** — « Remplir en tant que coach », « Formulaires remplis
  en tant que coach », « Toutes les feuilles », « Correspondances à valider ».
- **Tests phys.** — les tests physiques passés environ quatre fois par saison.
  Trois sous-onglets : **« Saisie »**, **« Tests remplis »**, **« Créer / éditer »**.
  Le vocabulaire : une **batterie** est une liste de **mesures** (« Force et
  souplesse » contient Préhension gauche, Souplesse assise, Épaules corde…) ;
  un **passage** est une batterie faite par un joueur à une **date** donnée.
  - **Saisie** — la façon normale d'entrer une séance de tests. On choisit la
    batterie, la date du test et, si on veut, une filière pour raccourcir la
    liste ; on obtient une grille, une ligne par joueur, une colonne par
    mesure, plus une colonne « Commentaire du coach ». On tape, on clique
    « Enregistrer ». Revenir sur la même batterie et la même date recharge ce
    qui est déjà saisi : on corrige et on complète sans rien créer en double.
    Une case accepte un mot au lieu d'un chiffre — écrire `blessé` garde la
    ligne du joueur sans fausser la progression.
    **Entrée** et les flèches **↑ ↓** descendent la colonne : on saisit une
    mesure pour tout le monde, puis la suivante. **Tab** parcourt la ligne.
  - **Coller depuis Excel** — c'est la façon prévue pour qui remplit d'abord
    une feuille de calcul. Sélectionner dans la feuille **la colonne des noms
    et les mesures**, copier, cliquer la **première case** de la grille,
    coller. Tout le bloc se répartit d'un coup.
    Les joueurs sont retrouvés **par leur nom**, pas par leur position :
    l'ordre de la feuille n'a aucune importance, et la grille est de toute
    façon triée par nom de famille. Les accents et une faute de frappe sont
    tolérés (« Hecktor » retrouve Hektor) ; en revanche « Max » ne devient
    jamais Maxime. **Ce qui n'est pas reconnu n'est pas collé** : le nom est
    affiché à côté du bouton plutôt que posé sur la fiche de quelqu'un
    d'autre. Un nom qui pourrait désigner deux joueurs est signalé de même.
    Les cases qui viennent d'être remplies passent au vert quelques secondes :
    c'est le moment de vérifier. **Rien n'est enregistré par le collage** — on
    relit, puis on clique « Enregistrer ». Un collage de travers se répare en
    rechargeant la page.
    Si la première colonne copiée contient des chiffres et non des noms, le
    collage se fait **à la position**, à partir de la case cliquée ; le
    message le dit, car c'est alors à vous de vérifier l'ordre des lignes.
  - **La date, c'est celle du test**, pas celle de la saisie. Les feuilles
    arrivent souvent plusieurs jours après ; c'est la date du test qui range
    les passages et calcule les progressions.
  - **Tests remplis** — la liste de tous les passages. Cliquer une ligne
    ouvre le détail, où l'on peut écrire ou corriger le commentaire du coach
    et supprimer le passage. « + Remplir un test » reste là pour un joueur
    isolé (un rattrapage, par exemple).
  - **Créer / éditer** — réservé aux head coachs et aux admins. Chaque mesure
    porte son libellé, son **unité**, une **vignette** (le petit dessin du
    geste), le **sens du progrès** et son **protocole**. Le protocole est le
    texte que le jeune lit dans Mon espace sous le dessin : il décrit le geste
    (avec quoi, dans quelle position, ce qu'on mesure), pas seulement le nom
    du test. Le sens du progrès commande la flèche de progression :
    « Mieux = plus grand » pour un lancer, « Mieux = plus petit » pour la
    distance entre les mains à la corde, « Mesure de référence » pour une
    mesure qu'on ne juge pas (la distance entre les épaules). Modifier une
    mesure ne touche pas aux résultats déjà saisis.
  - **Dans la fiche d'un joueur** (Répertoire → sa fiche → onglet « Tests
    physiques ») : un tableau de progression, une ligne par mesure, une
    colonne par passage, du plus récent au plus ancien, avec la flèche d'écart
    et les commentaires du coach. Cliquer une date ouvre le passage.
  - **Ce que le jeune voit** — Mon espace › Physique › **Tests** : pour chaque
    mesure, sa vignette, sa dernière valeur, l'écart avec le test précédent et,
    si la mesure a un barème, son **palier**. Il touche une mesure pour lire le
    protocole, voir l'échelle complète et tout son historique.
    Le commentaire du coach s'affiche en haut de la batterie. Sa famille le
    voit aussi ; personne d'autre.
  - **Le barème** — six paliers, du tableau du préparateur physique :
    Excellent, Très bon, Bon, Moyen, Passable, Faible. Chacun a sa couleur, du
    vert au rouge, **toujours accompagnée de son mot** : la couleur seule ne
    dirait rien à qui la distingue mal. En ouvrant la mesure, le jeune lit
    l'échelle entière avec son palier surligné — c'est ce qui lui donne le
    prochain seuil à viser.
    Les six paliers sont les **mêmes pour toutes les mesures** (décision Dan,
    03.11.2026) : le tableau du préparateur en comptait cinq, six ou huit selon
    la colonne, et un jeune qui lit « Presque ok » sur un test et « Passable »
    sur un autre ne sait pas lequel est le moins bon. Un barème qui ne compte
    que cinq paliers saute simplement celui qui lui manque.
    Un barème peut dépendre du **sexe** (« Épaules corde » en a un par sexe) ;
    il ne dépend pas de l'âge. Il n'y a pas encore d'écran pour le saisir : les
    seuils sont posés en base.
    **Une mesure sans barème n'affiche aucun palier** — rien plutôt qu'un
    jugement inventé. C'est aussi le cas des mesures de référence (la distance
    entre les épaules) : on ne les juge pas.
- **Physique** — « Par jeune » et « Routines ». La page d'un jeune a trois
  parties : ses routines (cases à cocher), « Vidéos et photos » (choisir un
  fichier, écrire un commentaire, « Ajouter » ; 50 Mo au plus, donc filmer en
  1080p plutôt qu'en 4K) et la discussion « Prépa physique ». Les vidéos et
  photos sont privées : seuls le **préparateur physique désigné** (Andreas
  Egger), le head coach, l'admin et le superadmin — plus le jeune et sa famille
  — les voient, dans Mon espace › Physique › Vidéos, avec le commentaire.
  **Le rôle « coach physique » ne suffit pas : c'est la personne qui compte.**
  Ils sont deux à porter ce rôle, et ce qu'un jeune écrit sur son corps n'a pas
  à circuler dans l'encadrement entier ; le coach désigné se change en base
  (table `thread_coaches`, db/237), pas dans le code. Un coach non désigné voit,
  à la place des vidéos et de la discussion, une ligne qui le lui dit — et non
  un fil vide dans lequel il croirait pouvoir écrire. Les **routines** et les
  **tests physiques**, eux, restent ouverts à tout le staff physique. Le jeune
  et ses parents reçoivent une notification sur leur téléphone (« Physique —
  nouvelle vidéo », avec le commentaire), qui ouvre directement les vidéos.
  Une photo ou une vidéo envoyée dans la discussion « Prépa physique » arrive
  aussi toute seule dans ses Vidéos (le texte du message sert de commentaire,
  « via la discussion » dans la console, une seule notification). La retirer
  des Vidéos la laisse dans la discussion ; effacer le message l'enlève des
  deux. C'est là
  qu'on met une vidéo destinée au joueur, pas dans Fiche › Photos / vidéos
  (que le joueur ne voit pas).
- **Études** — « Calendrier », « Par jeune », « Profs », « Réglages ».
  « Appliquer le planning », « Attribuer », « Générer le calendrier ».
  La grille du Calendrier ne montre que les élèves qui viennent en étude : un
  jeune « pas prévu » tous les jours de la saison (planning posé dans « Par
  jeune ») n'y a pas de colonne. Ses leçons privées restent écrites sous la
  date, à gauche, pour que les profs les voient.
- **Mental** — « Calendrier », « Participants », « Routines ».
  « + Ajouter une séance ».
  La **discussion** avec le jeune (fiche du jeune) obéit à la même règle que la
  Prépa physique : seuls la **coach mentale désignée** (Frédérique Rol), le head
  coach, l'admin et le superadmin la lisent. Deux personnes portent le rôle
  « coach mental » ; la seconde n'y a pas accès, parce qu'un jeune qui écrit sur
  sa tête doit savoir qui le lit. Les **routines mentales** et les **séances**
  restent, elles, ouvertes au rôle entier. Coach désigné : table
  `thread_coaches` (db/237).
- **CSEL** — « Repas de midi », « Études », « Totaux repas ».
  « Réinitialiser selon le contrat », « Exporter en PDF ».
  Séline voit les repas et les totaux et peut changer les cases de la semaine
  comme un admin (« Réinitialiser » compris). Arsalan les voit sans pouvoir
  les changer. Ni l'un ni l'autre n'a le sous-onglet Études.
- **GameZone** — tournois juniors, sept sous-onglets. La liste des tournois
  affiche, après la date, la colonne « Responsable(s) » : les personnes
  nommées pour la journée (« — » si personne ne l'est encore).
  **Actualiser depuis Swiss Tennis** = le favori « Importer GameZone » (encadré
  sous la liste des tournois), utilisé sur la page Swiss Tennis connectée. Il
  marche aussi **sur téléphone** : « 📱 Sur tablette / téléphone » explique
  comment créer le favori (copier le code, le coller à la place de l'adresse
  d'un favori). Un bandeau bleu montre l'avancement, puis la page « Import
  terminé » s'affiche dans le même onglet, avec le bouton « Ouvrir GameZone ».
  Un favori créé avant le 25.11.2026 ouvrait une petite fenêtre que les
  téléphones bloquent : il faut recopier le code. Un tournoi dont la liste des
  joueurs n'a pas pu être lue garde ses joueurs déjà importés. Dans le Résumé
  financier, le rapprochement par week-end : le cash se contrôle en comptant
  la caisse entière ; la carte est lue dans les mails SumUp (tous les relevés
  du lundi au vendredi suivant ; le reste « À verser » d'un relevé, versé le
  lendemain, n'est pas compté deux fois) ; pour Twint on saisit seulement le
  **total versé** du week-end (« Saisir le versé ») et la console dit s'il
  colle à la commission habituelle (médiane des week-ends validés, ≈ 1,3 %).
  Tout en bas du Financier, deux encadrés sur les tournois **terminés** de la
  saison choisie. **« Bilan par week-end terminé »** : pour chaque week-end, le
  **net réel** (cash + carte réel + Twint réel − salaires ; en gris tant que le
  versé n'est pas validé) et, tournoi par tournoi, chaque catégorie (MS U14,
  WS U12…) avec en gras les **joueurs acceptés** et entre parenthèses les
  **demandes** ; une catégorie annulée est écrite en rouge. **« Moyennes par
  catégorie »** : trois colonnes Samedi / Dimanche / Samedi + dimanche
  (GameZone seulement) ; par catégorie, le nombre de **tableaux joués**
  (consolantes non comptées), et en moyenne par tournoi où elle était
  proposée les **joueurs acceptés** et les **inscrits**. Comment c'est compté :
  sur Swiss Tennis, le tableau T1 porte toutes les demandes de la catégorie et
  T2/T3 les sous-tableaux ; un joueur n'est compté qu'une fois par catégorie.
  Le bouton « Clôturer le tournoi » ne part qu'une fois, même sur un double
  appui. « Gérer le tournoi »,
  « Nommer responsable », « J'ai pris » / « Pas encore pris »,
  « Clôturer le tournoi ». Dans « Envois e-mails », « Remerciements » et
  « Vainqueurs » restent grisés avant le jour du tournoi (« disponible dès
  le … ») ; ils partent aussi tout seuls le lundi à 11 h. Le mail
  « Vainqueurs » porte la photo du vainqueur en pièce jointe.
  **Récupérer les photos.** Deux endroits, selon ce qu'on cherche.
  · **Toute une saison** — sous-onglet **Site public**, bouton vert
  « ⬇ Télécharger les N photos », posé **juste à droite du titre « Photos des
  vainqueurs »**, au-dessus de la galerie : un **ZIP** de toutes
  les photos de la saison choisie, chaque image nommée
  **« date - Nom Prénom »** (`2026-11-22 - Locher Donaïs.jpg`). La date en
  tête range l'archive dans l'ordre des tournois, et un joueur qui gagne deux
  fois garde bien ses deux photos. L'archive s'appelle
  `gamezone-photos-saison-2026-27.zip`. Chaque carte porte aussi une flèche
  **⬇** pour prendre une photo seule.
  · **Un seul tournoi** — dans « Gérer le tournoi », sous le tableau des
  joueurs, le même bouton pour la journée en cours ; pratique juste après le
  tournoi, pendant qu'on y est.

  ⚠️ **Les photos « Retirées du public » ne sont PAS dans le lot.** Ce bouton
  sert à alimenter les réseaux et le site : reprendre la photo qu'une famille
  a fait retirer serait l'inverse de ce qu'elle a demandé. Elles restent
  téléchargeables **une par une** sur leur carte — un geste délibéré, par
  exemple pour l'envoyer à sa propre famille.

  Deux homonymes ne s'écrasent pas : le second devient « … (2) ». Si une photo
  manque sur le serveur, elle est nommée à la fin — le reste part quand même.
  Pour clôturer,
  chaque tableau joué doit avoir son vainqueur coché (« Victoire »), sauf les
  tableaux dont le nom contient « consolante » : c'est un tableau de
  rattrapage, on n'y coche pas de victoire.
- **Caisse** — « Ajouter un mouvement ».
- **Serrures** / **Arrosage** — « + Ajouter une serrure », « + Ajouter une
  zone ». Journal récent.
- **Stats** — les chiffres, par domaine. « Tout l'historique ».

---

## 15. Prospects › Suivi

### Ce que c'est

Les familles qui se sont manifestées pour un programme — le plus souvent le
Sport-études — avant toute inscription. L'écran sert à une seule chose : ne
perdre aucune d'elles faute d'avoir rappelé au bon moment.

**Qui y accède** : admin, superadmin, head coach et le secrétariat.

### Lire l'écran, de haut en bas

1. **L'entonnoir** — cinq cases : Nouveau, Contacté, En discussion,
   Visite / essai, Dossier. Chacune donne le nombre de familles et, en rouge,
   combien sont **en retard**. Cliquer une case n'affiche que cette étape ;
   cliquer à nouveau enlève le filtre.
2. **« À relancer »** — ce qu'il faut faire : les retards d'abord, puis
   aujourd'hui, puis les sept jours qui viennent. **Si ce bloc est vide, le
   suivi est à jour.** Chaque ligne porte le téléphone et l'e-mail de la
   famille, cliquables directement. **La ligne entière s'ouvre d'un clic** —
   le « Ouvrir » à droite n'est qu'un repère ; le téléphone et l'e-mail,
   eux, gardent leur propre action.
3. **Les colonnes** — une carte par famille, rangée sous son étape. La carte
   dit l'essentiel : l'enfant, où la famille vit, le programme visé, la
   saison, d'où elle vient, et quand il faut la relancer.

   Chaque carte porte **deux** dates, à ne pas confondre : « **À relancer
   depuis 6 semaines** » (l'échéance est passée) et, en dessous, « **dernier
   échange il y a 2 jours** » — c'est cette seconde ligne qui montre qu'un
   mail est parti.

Les sept étapes se suivent **sur une seule ligne**, de gauche à droite,
« Inscrit » et « Perdu » comprises : la bande défile horizontalement s'il n'y
a pas la place à l'écran.

**Pour faire avancer une famille, attrapez sa carte et déposez-la dans une
autre colonne.** Le déplacement est noté dans son historique. Au doigt, le
glisser-déposer n'existe pas : passez par « Étape » dans la fiche, qui fait
exactement la même chose.

Le bouton **Entonnoir / Liste** change la disposition : en colonnes pour voir
où ça coince, en liste pour tout lire d'affilée.

### Noter un échange — la bonne façon

Cliquer une carte ouvre la fiche. Sous **« Noter un échange »**, choisir
Appel, Mail, WhatsApp, RDV, Visite ou Note. Une fenêtre demande deux choses :

1. **Ce qui s'est dit.**
2. **Quand on reprend contact** — 3 jours, 1 semaine, 2 semaines, 1 mois,
   3 mois, une date au choix, ou « Pas de relance ».

Les deux vont ensemble, et c'est tout l'intérêt : noter sans fixer la suite,
c'est ainsi qu'une famille retombe dans l'oubli. La date de dernière
interaction se met à jour toute seule.

### Les champs de la fiche

- **Prochaine action** : quoi, quand, et la priorité (🔥 chaud, tiède, ❄ froid).
- **Où en est la famille** : étape, programme visé, source, saison visée.
  La **source** dit par quelle porte elle est entrée : site web, formulaire
  d'inscription, bouche-à-oreille, **stages** (rencontrée pendant un camp),
  tournoi, Lausanne Open, réseaux sociaux, club partenaire, **répertoire**
  (elle avait déjà une fiche, versée au suivi depuis celle-ci), ou autre.
- **La famille** : prénom, nom, l'enfant, e-mail, téléphone, où elle vit,
  classement, n° de licence.
- **Historique** : tous les échanges, du plus récent au plus ancien. Rien ne
  s'efface — l'ancien champ « Où ça en est » est devenu la première ligne.

### Clore

**« 🎉 Inscrit »** ou **« Perdu »** (qui demande pourquoi — c'est ce qui
permet de savoir, après une saison, ce qui fait échouer les dossiers). La
fiche sort de l'entonnoir et cesse de réclamer des relances. **« Archiver »**
met simplement de côté. La case « Archivés » les réaffiche.

### Les mails se notent tout seuls

Vous n'avez **rien à saisir quand vous écrivez à une famille**. Tout message
qui passe par la messagerie — celui que vous envoyez comme la réponse qui
arrive — se range automatiquement dans l'historique de la fiche dès que
l'adresse correspond à celle du prospect, et « dernière interaction » avance
à la date du message.

Les lignes automatiques portent **« Envoyé : »** ou **« Reçu : »** suivi de
l'objet du mail. Le texte complet reste dans la Messagerie.

**Écrire à une famille coche sa relance.** Si sa relance était due, elle est
reportée d'une semaine, en « Relancer — sans réponse » : la ligne quitte
« À relancer », et revient si la famille ne répond pas. Vous n'avez rien à
pointer.

Trois garde-fous, pour que la boîte mail ne décide pas à votre place :

- une relance prévue **plus tard** n'est pas touchée — c'est un plan ;
- une fiche **sans date** de relance le reste : « pas de relance prévue » est
  aussi une décision ;
- une fiche **close** (Inscrit, Perdu) ou archivée ne bouge plus.

L'**étape** ne change jamais toute seule : passer de « En discussion » à
« Visite » reste votre geste.

Si une famille n'a pas l'air de remonter : vérifiez que l'adresse de la fiche
est bien celle à laquelle vous écrivez. Le rapprochement se fait sur
l'adresse e-mail, exactement.

### Du Suivi au Répertoire, et retour

Une famille suivie et une fiche du répertoire sont **deux choses**, et elles
coexistent : le suivi raconte comment la famille est arrivée (la source, les
échanges, le programme visé), la fiche porte sa vie au club. On les relie, on
n'en efface jamais une.

**Depuis le Suivi** — bouton « Créer la fiche », en bas de la fiche de suivi,
à côté de « Inscrit ». Il crée la personne dans le Répertoire avec ce qu'on
sait d'elle (nom, e-mail, téléphone, licence, ville), recopie le programme
visé et la saison cible dans ses notes, passe le suivi à « Inscrit », et
ouvre la fiche. Ensuite le bouton devient « Ouvrir la fiche ».

**Depuis le Répertoire** — bouton « Suivre comme prospect », en bas de la
fiche. Il ouvre un suivi prérempli, relié à la fiche, à l'étape « Nouveau ».
Ensuite le bouton devient « Voir le suivi (étape) ».

**Avant de créer, la console cherche si la personne existe déjà** et propose
de relier plutôt que de créer un doublon. Elle montre alors l'e-mail, la
licence et la date de naissance de la fiche trouvée : c'est vous qui tranchez.

> **Pourquoi elle ne se fie pas à l'e-mail seul.** Dans une famille, tout le
> monde partage l'adresse des parents. Essayé sur les 17 suivis réels, le
> rapprochement par e-mail seul se trompait trois fois sur cinq : il reliait
> un enfant à la fiche de son frère, et une fois à une famille entièrement
> différente. La règle est donc : la **licence** seule fait foi ; l'**e-mail**
> ne compte que si le prénom et le nom concordent aussi ; le **nom seul** est
> proposé, mais annoncé comme le moins sûr — vérifiez que ce n'est pas un
> frère ou un homonyme. Plusieurs fiches du même nom : la console ne propose
> rien et vous renvoie au Répertoire.

**Qui peut quoi** : créer un suivi depuis une fiche, c'est l'administration et
le secrétariat. Créer une fiche depuis un suivi aussi — un head coach voit le
Suivi mais ne crée pas de fiches, donc le bouton ne lui apparaît pas.

### Bon à savoir

- Le **Dashboard** reprend les relances échues et celles des 7 jours : c'est
  le même calcul, à partir de la date de prochaine action.
- Tout s'enregistre en sortant d'un champ ; il n'y a pas de bouton
  « Enregistrer ».
- L'écran **se relit tout seul** quand vous y revenez : en rouvrant l'onglet
  Prospects, et en revenant sur la console après être allé ailleurs. Un mail
  parti entre-temps est donc déjà pris en compte. Une seule exception : tant
  qu'une **fiche est ouverte**, rien ne bouge — on ne change pas l'écran sous
  les doigts de quelqu'un en train d'écrire.
- Le rythme de relance automatique d'avant (« à surveiller → 1 mois »…) a
  disparu de l'écran : la date de prochaine action, choisie à chaque échange,
  le remplace.

---

## 16. Prospects › Visibilité

### Ce que c'est

La liste de tous les endroits où l'académie pourrait **gagner en
visibilité** : sites web, annuaires, plateformes, réseaux sociaux, médias,
associations, clubs, écoles, commerces du quartier, entreprises, communes,
événements. Une fiche par organisation, avec son contact et l'historique
complet des échanges.

C'est le seul sous-onglet de Prospects qui ne parle **pas de joueurs** : les
autres suivent des enfants repérés en tournoi, celui-ci suit des
organisations.

**Qui y accède** : admin, superadmin, head coach et le secrétariat — comme
le reste de l'onglet Prospects.

### Lire l'écran, de haut en bas

1. **L'entonnoir** — quatre cases : À contacter, Contacté, En discussion,
   Proposition. Chacune donne le nombre de pistes et, en rouge, combien sont
   **en retard**. Cliquer une case n'affiche que cette étape ; cliquer à
   nouveau enlève le filtre.
2. **« À faire »** — les retards d'abord, puis aujourd'hui, puis les sept
   jours qui viennent. **Si ce bloc est vide, rien ne traîne.** Chaque ligne
   porte le téléphone et l'e-mail du contact, cliquables directement.
3. **La liste** — une ligne par organisation : le site, la ville, le contact,
   où ça en est, la prochaine action et qui s'en occupe. Les plus urgentes
   sont en haut, les closes en bas. C'est la vue à parcourir en réunion.

**Partout dans ces deux blocs, la ligne entière s'ouvre d'un clic** — pas
besoin de viser le petit « Ouvrir » à droite, qui reste là pour dire ce que
fait le clic. Les raccourcis gardent leur propre action : cliquer le
téléphone appelle, l'e-mail ouvre le courrier, l'adresse du site ouvre le
site. Et sélectionner du texte pour le copier n'ouvre rien. Au clavier,
`Tab` passe de ligne en ligne et `Entrée` ouvre celle qui est sous le
curseur.

Le bouton **Liste / Entonnoir** change la disposition. En entonnoir, **pour
faire avancer une piste, attrapez sa carte et déposez-la dans une autre
colonne** ; le déplacement est noté dans son historique. Au doigt, passez par
« Étape » dans la fiche, qui fait la même chose.

### Ajouter une piste

**« ➕ Nouvelle piste »** crée une fiche vide et l'ouvre. Elle part à « À
contacter », avec « Trouver le bon contact » dans une semaine, et votre
prénom dans « Qui s'en occupe ». Remplissez au moins le **nom de
l'organisation** : c'est lui qui s'affiche partout.

Rien d'autre n'est obligatoire. Une piste trouvée un soir sans le moindre
contact a sa place dans la liste — c'est justement ce qu'il faudra chercher.

### Noter un échange — la bonne façon

Sous **« Noter un échange »**, choisir Appel, Mail, LinkedIn, Rendez-vous,
Visite, Proposition ou Note. Une fenêtre demande deux choses :

1. **Ce qui s'est dit.**
2. **Quand on reprend contact** — 3 jours, 1 semaine, 2 semaines, 1 mois,
   3 mois, une date au choix, ou « Rien de prévu ».

Les deux vont ensemble, et c'est tout l'intérêt : noter sans fixer la suite,
c'est ainsi qu'une piste s'éteint. La date du dernier échange se met à jour
toute seule, et une piste encore « À contacter » passe à « Contacté ».

### Les champs de la fiche

- **Prochaine action** : quoi, quand, et la priorité (🔥 chaud, tiède, ❄ froid).
- **Où ça en est** : étape, qui s'en occupe, **ce qui a été proposé ou
  l'accord conclu**, le montant s'il y en a un, la date du dernier échange.
- **L'organisation** : nom, type, ville, site web, et **ce qu'on pourrait y
  faire** — la ligne qui dit pourquoi cette piste est dans la liste.
- **Le contact** : prénom, nom, fonction, e-mail, téléphone.
- **Historique** : tous les échanges, du plus récent au plus ancien. Rien ne
  s'efface.

### Clore

**« 🎉 Accord »** (qui demande ce qui a été conclu), **« Refus »** ou
**« Sans suite »** (qui demandent pourquoi — c'est ce qui permet de savoir,
après quelques mois, ce qui ne prend pas). La fiche sort de l'entonnoir et
cesse de réclamer des relances. **« Archiver »** met simplement de côté ; la
case « Archivés » les réaffiche.

### Pour la réunion d'équipe

- Les filtres **type**, **priorité** et **qui s'en occupe** permettent de ne
  voir que la part d'une personne. La liste « qui s'en occupe » se construit
  sur les prénoms réellement saisis.
- **« ⬇ CSV »** télécharge la liste **telle qu'elle est filtrée**, avec la
  dernière note de chaque piste — de quoi dérouler le point hebdomadaire sans
  être devant la console.

### Bon à savoir

- Tout s'enregistre en sortant d'un champ ; il n'y a pas de bouton
  « Enregistrer ».
- L'écran **se relit tout seul** quand vous y revenez. Exception : tant
  qu'une **fiche est ouverte**, rien ne bouge.
- Contrairement au Suivi des familles, **les mails ne se rangent pas tout
  seuls** ici : la messagerie info@ rapproche les adresses des fiches de
  personnes, pas celles des organisations. Ce qui s'est dit, on le note.
- Rien de cet écran n'apparaît dans le Dashboard : c'est une liste qu'on
  regarde en réunion, pas une alerte du jour.

---

## 17. Ce que la console fait toute seule

- **L'appel d'un cours** s'ouvre 25 minutes avant le début.
- **Le nombre de courts** suit la saison.
- **Un cours bloque le court** : pas besoin de réservation en plus.
- **Les rôles d'accès** suivent les étiquettes d'une fiche.
- **Le prix d'un stage écourté** se calcule au prorata, plafonné à cinq jours.
- **La référence QR d'une facture** se calcule depuis son numéro.
- **Rien ne part tout seul par mail** sauf ce qui est écrit comme tel. En
  particulier, les mails de stage ne sont pas automatisés, et préparer un lot
  de factures ne l'envoie pas.

---

## 18. Questions fréquentes

**Je ne vois pas un onglet dont on me parle.**
C'est le rôle de votre compte. Un administrateur l'ouvre dans « Réglages →
Accès & rôles ».

**J'ai mis un rendez-vous dans le calendrier, les parents le voient ?**
Non, sauf si vous avez coché « Afficher sur le calendrier public » ou une
filière. Sans rien cocher, une entrée reste interne.

**Comment recopier le planning d'une semaine sur la suivante ?**
Cours → Planning → « Copier la semaine ».

**Je veux réorganiser le planning avant de le poser — où est-ce que je peux
essayer sans rien casser ?**
Cours → **Semaine type**. On y copie une semaine, on la bricole (glisser une
carte d'un jour à l'autre, changer coachs et joueurs), et on l'applique
ensuite à une plage de semaines. Tant que ce n'est pas appliqué, aucun court
n'est réservé et personne ne la voit.

**Comment inscrire un enfant à un stage à la main ?**
Stages → ouvrir la semaine → « + Ajouter un inscrit ».

**Où sont les heures d'un coach pour la paie ?**
Heures → « Décompte », section « Coachs — cours », puis « ⬇ Décompte PDF ».

**Un coach apparaît avec 0 h alors qu'il a donné cours.**
Le cours est détaillé mais ses segments ne sont pas renseignés. C'est dans
Cours qu'on corrige.

**Comment donner à une famille l'accès à Mon espace ?**
Application → « Qui a l'app » → « Inviter les comptes sans accès ».

**Une facture refuse de partir / la QR ne passe pas.**
Vérifier l'adresse de la fiche : rue, code postal et localité sont
nécessaires.

**Comment planifier la saison d'un joueur élite ?**
Planning tournois → « Calendriers » → cliquer sa ligne, puis choisir un
pinceau et glisser sur les semaines. Voir la section 3.
