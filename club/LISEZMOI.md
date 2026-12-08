# Site du club — Lausanne-Sports Tennis (BROUILLON)

Atelier pour reprendre le site du club que Dan avait commencé, avant de le
mettre en ligne. **Rien ici n'est public** : `noindex` dans la page, dans
`netlify.toml` et dans `robots.txt`, et le site Netlify est protégé par mot
de passe.

## D'où ça vient
De l'ancienne vitrine de la racine du dépôt (`index.html` / `index.js`), qui
portait quatre mondes : Club, Academy, Lausanne Open, Business. Elle n'est
plus servie — `app.teamlausanne.ch` redirige tout vers la page de connexion.
Seul le monde **Club** a été repris ici ; l'académie et le tournoi ont leur
propre site et sont de simples liens sortants, pour ne pas publier deux fois
le même contenu.

## Ce qui a été retiré, et pourquoi
- **La connexion.** Les comptes et la réservation vivent dans l'application :
  « Réserver un court » renvoie vers `app.teamlausanne.ch`. Un second écran
  de login sur un second domaine, c'est un mot de passe perdu de plus.
- **Les stages et la GameZone.** Ce sont des écrans de l'académie.
- `common.js` / `config.js` de la racine ne sont **jamais** importés : ce
  dossier est publié seul (base directory = `club`), l'autre site ne les sert
  pas. Même règle que `open/` — cf. CLAUDE.md.

## Le déploiement marche

Vérifié le 02.12.2026 : la page servie en ligne est **identique octet pour
octet** à celle du dépôt, feuille de style de 465 Ko comprise. Un `git push`
suffit donc, comme pour les autres sites — plus de zip à déposer.

Pour travailler dessus en local : `node tools/serve.js club 4175`.

⚠ Le projet Netlify (`inquisitive-donut-90746d`) vit dans l'équipe de Dan et
**n'apparaît pas** dans la liste de projets que voit le jeton d'API de
Raphael — l'adresse répond pourtant. Ne pas en conclure qu'il a disparu.

## Mise en ligne, le jour venu
1. Retirer `<meta name="robots" content="noindex">` de `index.html`.
2. Retirer la règle `X-Robots-Tag` de `netlify.toml`.
3. Supprimer `robots.txt`.
4. Retirer le mot de passe du site dans Netlify.
5. Brancher le domaine.

## Pourquoi la page paraissait morte (02.12.2026)

Mesuré, pas deviné. La feuille porte **41 règles de survol** qui bougent
vraiment — translation, ombre, filtre — mais **six seulement** visaient
quelque chose qui existe sur cette page, contre **54** sur teamlausanne.ch.
Les composants propres au club (agenda, frise, comité, galerie,
installations, et la pastille des cartes) n'avaient jamais reçu le
vocabulaire de la maison. On promenait la souris sur neuf sections et rien
ne répondait.

Ce n'était donc **pas** un manque d'animation : la révélation au défilement,
les pastilles à flèche et le hero étaient déjà ceux du site public. C'était
un manque de **réponse au geste**.

### Ce qui a été fait
- **Seul ce qui est cliquable répond.** Sur les 36 éléments répétés de la
  page, 11 le sont : les 6 vignettes de la galerie et les 5 pastilles de
  carte. Elles reçoivent le geste du site public — soulèvement, ombre de la
  famille `rgba(20,26,46,.14–.18)`, et la flèche qui se décale en diagonale
  de `translate(2px,-2px)` quand on survole la carte entière.
- **Les 25 autres n'ont PAS reçu de survol**, et c'est délibéré : lignes
  d'agenda, frise, comité, installations sont du contenu, pas des liens.
  Les faire se soulever promettrait un clic qui n'existe pas — on serait
  passé de « mort » à « menteur ». Elles reçoivent une **arrivée en
  cascade** (40 ms d'écart, 240 ms au plus), seul moment composé de la page,
  posé là où il y a du nombre.
- `::selection` et le curseur de saisie sont enfin aux couleurs du club.
  Les deux sites les laissaient au bleu du système.

⚠ L'état caché des listes est conditionné à `.reveal:not(.in)` : une section
qui n'a jamais reçu la classe (JS en panne) affiche ses lignes normalement,
plutôt que de les garder invisibles pour toujours.

### Ce qui sépare encore les deux sites
- **Le bandeau défilant** sous l'en-tête (annonces) : teamlausanne.ch en a un,
  le club non. Il lui faudrait quelque chose à annoncer.
- **La vidéo** avec son bouton de lecture : rien de tel côté club, faute de
  film.
- **Les accordéons** (26 `details` sur le site public, 0 ici) : utile le jour
  où il y aura une FAQ « devenir membre ».
- **La barre latérale colorée** (`border-left:4px`) est employée **26 fois**
  ici contre 7 sur le site public. C'est le tic visuel le plus voyant de
  cette page ; à arbitrer si on veut vraiment la même allure.

## Le bandeau Instagram (02.12.2026)

La grille de six vignettes immobiles est remplacée par **la bande du site
public**, portée telle quelle : bande pleine largeur sur photo sombre, faux
cadre Instagram au centre (profil, cœur / bulle / envoi / marque-page), les
vignettes qui défilent derrière la fenêtre transparente, flèches ‹ ›, et
bouton « Suivez-nous ». Le site public n'utilise d'ailleurs **plus** la
grille `.ig-cell` : il a changé pour cette bande-ci.

### ⚠⚠ Les vraies publications ne s'affichent PAS encore — il manque un jeton

Tout le circuit existe et fonctionne :
- la fonction edge **`instagram`** sert un cache des publications de
  `@team_lausanne_academy` ; le site ne parle jamais à Meta, le jeton reste
  côté serveur et Meta ne voit pas nos visiteurs ;
- elle rafraîchit au-delà de 6 h et renouvelle le jeton à moins de 10 jours ;
- le chargeur du bandeau est en place ici et remplace la piste **si** la
  réponse tient debout (au moins 4 publications, première image qui charge).

Mais elle répond aujourd'hui :

```json
{ "posts": [], "source": "cache", "raison": "jeton absent" }
```

**Aucun jeton n'a jamais été enregistré** dans `insta_secret`. Et
**teamlausanne.ch est dans le même état** — ses vignettes sont elles aussi
les photos locales (`/assets/photos/*.jpg`), pas le CDN de Meta. Le club
n'est donc pas en retard sur la référence : les deux s'allumeront le jour où
le jeton existera, sans retoucher une ligne de code.

Ce qu'il faut, et que **seul un humain peut faire** (compte Meta, pas Claude) :
1. compte Instagram **professionnel** (pro ou créateur) sur
   `@team_lausanne_academy` ;
2. une app Meta avec **« Instagram API with Instagram Login »**
   (`graph.instagram.com`) — le chemin court, sans page Facebook ;
3. générer le jeton longue durée (60 jours) ;
4. l'écrire dans la table `insta_secret` (ligne `id = 1`, colonnes `token`,
   `expires_at`, `user_id`). La table n'a **aucune policy** : elle n'est
   lisible qu'avec la clé de service. Ensuite il se renouvelle tout seul.

⚠ En attendant, la bande montre les photos du dossier `club/assets/`, et
c'est voulu : une bande d'images ne doit jamais faire un trou dans la page.

✅ **Un seul compte pour les deux sites** (confirmé le 02.12.2026) : le club
et l'académie partagent `@team_lausanne_academy`. Le `handle` déclaré ici est
donc le bon, et **un seul jeton allumera les deux bandes** — même cache, même
flux, servi à teamlausanne.ch et au site du club. Pas de seconde app Meta, ni
de seconde table, ni de code à dupliquer.

## La frise « Notre histoire » (02.12.2026)

Sept lignes « année · phrase » empilées sont devenues une frise horizontale :
un axe du siècle, sept pastilles à icône, un panneau qui se lit sous l'axe.

⚠⚠ **Ce qui en fait une frise et pas une liste couchée : les pastilles sont
à leur vraie place sur l'axe 1911 → 2004.** Les 28 ans entre la fondation et
1939 occupent 30 % de la largeur, les 11 ans suivants 12 %. Répartir les sept
pastilles à intervalles égaux aurait dessiné une frise qui ment sur le temps
— autant garder la liste. Les **repères de décennie** sont ce qui prévient le
lecteur que l'espacement veut dire quelque chose ; sans eux l'écart se lit
comme une fantaisie de mise en page.

⚠ **L'âge d'or est une BANDE, pas une pastille.** Il a duré quinze ans, et
c'est l'information que la liste perdait en l'écrivant « 1965–1980 » dans une
colonne de millésimes. Toute entrée portant `fin` se trace ainsi.

⚠ **Les sept textes sont TOUJOURS dans le document**, un seul panneau visible
via `[hidden]`. Rien n'est fabriqué au clic : sans JavaScript, ou si
`monterFrise` échoue, le premier panneau reste lisible et les pastilles sont
des boutons inertes — jamais une section vide.

⚠⚠ **`display:grid` (hier `display:flex`) l'emporte sur le
`[hidden]{display:none}` du navigateur.**
Sans `.hist-panel[hidden]{display:none}`, les sept panneaux s'affichent en
même temps, empilés : la frise redevient la liste qu'elle remplace, en pire,
puisque l'attribut annonce « caché » et que le lecteur d'écran l'écoute.
Constaté au premier rendu.

⚠ **Les icônes sont dessinées** (`ICO_HIST`), toutes au même trait — 1.6, bouts
et angles ronds, grille de 24 — et héritent de `currentColor`. Jamais d'emoji :
le rendu change d'un système à l'autre et la ligne perdrait son unité au
premier Windows venu.

⚠ **Une seule géométrie, jamais recalculée par palier** : la piste porte
`min-width:700px` et **défile** sous 760px, avec un voile au bord droit pour
dire qu'il y a une suite. Deux jeux de valeurs auraient fini par diverger.
Vérifié à 390px : la piste défile (700 > 346) et **la page, elle, ne déborde
pas** horizontalement.

⚠ Le préfixe est **`hist-`** : `.tl-*` appartient à l'ancienne frise, `cal-*`
au calendrier de la console et `pcal-` à celui du portail — les quatre
partagent `style.css`. Les règles `.tl-*` restent dans la zone recopiée depuis
la feuille racine, elles ne sont simplement plus émises.

⚠⚠ **`amener` (amener la pastille dans la fenêtre) mesure à la frame
SUIVANTE.** Un clic qui arrive pendant que la mise en page se pose encore
lisait des dimensions périmées et ne déclenchait **aucun** défilement : la
pastille choisie restait hors écran, et seul le panneau en dessous changeait.
Constaté une fois au banc, à 390px sur le site en ligne, sur un changement de
largeur de fenêtre tombé dans la même frame que le chargement ; sept essais
ultérieurs passaient, donc le cas est rare — mais une frame d'attente coûte
16 ms et le supprime. Ne pas « simplifier » en retirant le `requestAnimationFrame`.

⚠ Une pastille hors de l'écran est **centrée**, pas poussée contre le bord :
collée au bord, la suivante reste invisible et plus rien ne dit qu'il y a une
suite. Une pastille **déjà visible ne fait rien bouger** — on ne déplace pas
la vue de quelqu'un sans nécessité.
Le seul moment composé de la section est le **remplissage de l'axe** jusqu'à la
pastille choisie : le siècle avance avec la lecture. Le reste — survol des
pastilles, arrivée du panneau — est du confort, et tout s'efface sous
`prefers-reduced-motion`.

Clavier : flèches, Home et End déplacent la sélection (`tabindex` roulant,
`role=tablist`), et contrastes mesurés — le plus faible est **5,35:1**.

⚠ Les **titres** des sept entrées (« Fondation », « Huit terrains »…) sont des
étiquettes tirées de la phrase elle-même : aucune information nouvelle n'a été
ajoutée à l'histoire du club, qui reste à vérifier et à prolonger au-delà de
2004.

⚠ `index.js` est désormais **versionné comme la feuille de style, sur le même
numéro** (`index.js?v=N`). Il ne l'était pas, et le navigateur gardait
l'ancien module : le faux « troisième bug » des ancres du menu, cherché
longtemps le 27.11, n'était que ça. Les deux numéros bougent ensemble.
### Recomposée le 02.12.2026 (le même jour)

⚠⚠ **UN SEUL CENTRE POUR TOUT LE RAIL : 31 px.** L'axe, les pastilles, les
repères et la bande de l'âge d'or y sont calés. La première version avait l'axe
centré sur 22 px et les pastilles sur 16,5 : **toutes flottaient 5,5 px
au-dessus de la ligne**, et comme on vise la ligne, on ratait le bouton — d'où
« il faut cliquer plusieurs fois ». Ce n'était pas un problème d'écouteur. En
changer une seule de ces valeurs reproduit le défaut.

⚠ **La piste fait 86 px pour que la pastille active tienne ENTIÈRE.** À 74 px,
le cercle actif — grossi d'une fois et demie, plus un anneau de 6 px, soit
33 px de haut — dépassait par le haut et `.hist-scroll` le **rognait** :
`overflow-y:hidden` y est obligatoire puisqu'il porte `overflow-x:auto`. Le
cercle paraissait coupé sans raison visible.

⚠ **Zone sensible de 71 px de haut** (`.hist-node::before`, `inset:-15px -7px`)
contre 38 px avant. L'élargissement horizontal reste **mesuré** : à l'endroit le
plus serré du rail les voisins ne sont qu'à 84 px, et deux zones qui se
recouvrent se voleraient les clics — l'inverse du problème qu'on corrige.
Vérifié au banc : aucun chevauchement, aucun clic détourné.

⚠ **Aucun filigrane dans la bande.** Une version a essayé deux dégradés croisés
pour évoquer des lignes de court : en grand, ça ne dessinait pas un court, ça
dessinait **une croix** en plein milieu, d'un bord à l'autre. Retirée, pas
retouchée. Toute texture qui reviendrait doit être regardée à 1280 px avant
d'être crue discrète.

⚠ Les millésimes du rail sont en **Circe** (la police des titres) à 0,98 rem :
ce sont des dates, pas des étiquettes de formulaire. La piste est passée de 660
à 740 px pour qu'ils ne se touchent pas à l'endroit le plus serré.


La première version était **juste et sans intérêt** : un filet de 4 px et sept
ronds gris sur blanc, autant de hauteur de page pour un schéma. Le vert de la
charte n'y servait qu'à un éclat de quinze ans, qui passait pour un coup de
surligneur ; l'étiquette « ÂGE D'OR » flottait sans attache ; rien n'y disait
le tennis, 1911, ni Lausanne-Sports. Trois changements, et ce qu'ils règlent :

1. **Bande pleine largeur, bleu saturé.** Le vert `#B2FD13` est illisible en
   texte sur blanc (**1,3:1**) : il ne pouvait y être qu'un ornement. Sur le
   bleu de la charte il devient la voix principale (**7,2:1**). Le gabarit
   pleine largeur est celui de `.insta`, **déjà sur cette page** — on hérite du
   vocabulaire du site, on n'en invente pas un second. La section passe de
   378 px de haut à **709 px** : elle a enfin une présence.
2. **Le millésime est le héros** (128 px sur ordinateur, 58 px sur téléphone).
   Un grand nombre est d'ordinaire un tic ; ici c'est une **date**, le sujet
   même de la section, et c'est ce qui change quand on se déplace.
3. **Une seule icône, grande**, à côté du millésime. Sept icônes de 22 px sur
   un rail se valaient toutes et faisaient du bruit ; les marqueurs sont
   désormais des points nus.

⚠ **Aucune photo d'archive, et c'est délibéré** : il n'y en a aucune dans
`club/assets` (15 images, toutes actuelles). Coller un cliché d'aujourd'hui
sous « 1911 » serait un faux. La section tient donc sur la couleur, la
typographie et le mouvement ; la seule texture est un filigrane de lignes de
court **dessiné en CSS**.

⚠⚠ **« ÂGE D'OR » est écrit DANS la bande.** Posé dessous, il tombait exactement
sur la ligne de base des millésimes du rail — « 1965–1980 ÂGE D'OR » se lisait
comme une seule chaîne, et sous 1000 px les deux se chevauchaient franchement.
Écrit dedans, il ne peut plus se détacher de ce qu'il nomme : le chevauchement
**disparaît** au lieu d'être repoussé. D'où une bande de 20 px et un vert plein.

⚠ **`1965–1980` fait neuf signes là où `1911` en fait quatre.** Au même corps il
déborderait la colonne ; la classe `.long` le ramène à 62 px plutôt que de
régler tout le monde sur le plus long, ce qui raboterait le moment. Vérifié sur
les sept entrées, à 1280 px et à 390 px : aucun débordement.

⚠ Contrastes **mesurés sur le haut du dégradé** (`#073EB5`, le point le plus
clair, donc le pire cas) et non sur le bas : les millésimes inactifs et la note
étaient à `.62` de blanc, soit **4,35:1** — sous le plancher. Passés à `.72`,
soit **5,33:1**. Le reste va de 6,5 à 12,7:1. ⚠ Une mesure qui ignore le canal
alpha d'un `rgba()` est **fausse** : il faut composer la couleur sur son fond
avant de calculer, sinon tout paraît à 8,9:1.
## L'agenda en cartes (02.12.2026)

> **Typographie reprise sur l'académie le 07.12.2026.** Deux écarts, tous deux
> visibles d'un coup d'œil : la date était en **italique** — le seul italique
> de la page, hérité de l'ancienne identité en Arial Black — et l'intitulé
> n'avait pas de `font-family`, donc retombait sur **Acumin**, la police du
> corps de texte. L'agenda était le seul bloc de la page dont les titres
> n'étaient pas dans la police des titres. La date suit maintenant les mesures
> d'`.eyebrow` (capitales droites, .74rem, interlettrage .12em) et l'intitulé
> est en **Circe 700**, comme `.feature-h` juste au-dessus et comme tous les
> titres de carte de l'académie (`.formula h3`, `.stg-pub-body h3`,
> `.path-name`). ⚠ Ne pas remettre d'italique : la charte n'en prévoit pas.

Sept bandeaux pleine largeur portant chacun une barre bleue à gauche sont
devenus une grille de cartes, sur le modèle des cartes numérotées du site de
l'académie : la **date prend la place du numéro**, puis l'intitulé, puis la
précision. Quatre colonnes à 1280 px, une seule sur téléphone
(`auto-fill`/`minmax`, aucun palier à entretenir).

⚠⚠ **La classe reste `.ag-item`, et ce n'est pas un oubli.** Elle est cible de
**onze** sélecteurs de révélation au défilement — `.reveal .ag-item` puis un
`:nth-child` par rang pour la cascade d'arrivée. La renommer aurait coupé la
cascade **sans rien signaler** : les cartes seraient restées invisibles, ou
seraient apparues d'un bloc. On a changé l'apparence, pas le nom, et le rendu
n'a pas été touché du tout (`index.js` est inchangé : le balisage empilait
déjà date, intitulé et précision).

⚠ Les règles vivent dans le bloc du club, donc **après** la zone recopiée de la
feuille racine (ligne ~1860) : à spécificité égale, la dernière gagne. Le
raccourci `border` remet les quatre côtés et efface donc le `border-left:4px`
d'origine — **ne pas le réintroduire** : c'est la barre latérale que les cartes
de référence n'ont pas, et le tic le plus voyant de cette page.

⚠ **La date n'est pas en vert.** `--fluo` (#B2FD13) mesure **1,3:1 sur blanc** :
il y est illisible. Le bleu de la charte y tient 8,9:1 ; le vert ne sert que
sur fond sombre, comme dans la frise. Contrastes de la carte : date 8,9:1,
intitulé 15,3:1, précision 5,4:1 — et sur le fond teinté du survol, 8,4 / 14,4
/ **5,0:1**, donc encore au-dessus du plancher.

⚠ **Au survol on souligne, on ne soulève pas.** Cadre bleu et fond légèrement
teinté, sans translation : une carte d'agenda n'est pas cliquable, et un
déplacement promettrait un clic qui n'existe pas (cf. le bloc « vie du site du
club », même règle).
## Le comité en portraits (02.12.2026)

Sept pavés de texte à barre bleue sont devenus des portraits, sur le modèle des
cartes de coachs de l'académie. On **réemploie `.coach-grid` / `.coach` /
`.coach-photo`**, déjà dans cette feuille : un comité et une équipe de coachs
sont les mêmes objets (un visage, un nom, une fonction), et deux vocabulaires
pour la même chose finissent par diverger. `.cmte` ne pose que ce qui diffère.

⚠⚠ **La correspondance photo → nom vient d'une phrase ambiguë et reste à
confirmer.** Les cinq portraits ont été fournis avec « en ordre Kazem, Loïc,
Philémon, Arsalan, et le tout premier en fait c'est Bertrand ». Quatre noms pour
cinq images : la seule lecture qui les épuise toutes est **Bertrand en 1ᵉ, puis
Kazem, Loïc, Philémon, Arsalan**. C'est celle retenue. Mettre le visage de
quelqu'un sous le nom d'un autre sur le site du club n'est pas une broutille :
à revérifier avec Dan ou Raphael avant la mise en ligne.

⚠ **Les fonctions détaillées ont été retirées** : seul le président est
distingué, tous les autres portent « Membre du comité ». Demandé. Les anciennes
fonctions (vice-président, trésorier, infrastructures, compétition,
communication) restent dans l'historique git si elles doivent revenir.

⚠ **Dan Hafner a été AJOUTÉ** : il ne figurait pas dans la liste du comité, mais
il est cité parmi ceux dont le portrait manque. Huit membres au lieu de sept.

⚠ Orthographes relevées dans le répertoire, qui fait foi : **Huber** (pas
Hubert), **Gygax** (pas Gigax), **Devaud** (pas Deveau), **Hafner** (pas Aftner).

⚠ **Cadre carré et non 3/4** comme chez les coachs : quatre des cinq portraits
sont des carrés de 400×400 (format de réseau professionnel), qu'un cadre 3/4
rognerait de 16 % à gauche et à droite pour rien. Le cinquième est un paysage
1024×683, sujet centré, qui perd 25 % de chaque côté. Le jour où les portraits
seront refaits en 3/4, retirer `.cmte .coach-photo{aspect-ratio:1/1}` suffit.

⚠ Une case **sans portrait** montre les initiales sur un aplat teinté, pas un
trou ni un cadre en pointillés — le pointillé dirait « cassé », l'aplat dit
« à venir », et la mention le dit en toutes lettres. Les initiales prennent la
première lettre du **premier et du dernier** mot : un nom composé « De Palma »
donnerait sinon deux lettres du prénom.

⚠ Le comité n'est pas cliquable : **aucune carte ne se soulève au survol**,
contrairement aux vignettes de la galerie. Même règle que partout ici.
### Détourer un portrait sans perdre la résolution (02.12.2026)

Les cinq portraits du comité sont détourés et posés sur **blanc**. La méthode
vaut d'être connue, parce que la naïve ne marche pas.

⚠⚠ **Canva détoure très bien mais ne rend la découpe qu'en 200 px.** L'avoir
à la taille d'origine est impossible : l'URL de la miniature est signée AVEC
ses dimensions, en demander 400 répond `Signature invalid`. Or la carte
affiche le portrait en **372×328** : y coller une découpe de 200 px donne un
visage flou — on échangerait un fond propre contre un mauvais portrait.

**La parade : n'agrandir que le MASQUE.** Un masque alpha est fait de grandes
plages lisses et supporte l'interpolation ; une photo, non. On agrandit donc
le masque à la taille de l'original, on l'applique à l'original (canvas,
`destination-in`), et on aplatit sur blanc. Visage et vêtements restent nets
à pleine résolution ; seul le bord de la découpe est un peu doux.

⚠⚠ **Le bord demande une courbe, et son sens compte.** Premier essai :
*raidir* l'alpha (opaque au-dessus de 0,70). Résultat inverse de celui
cherché — des pixels de fond partiellement masqués devenaient **opaques**, et
des taches bleues pleines apparaissaient dans les cheveux. Il faut **ÉRODER** :
opaque seulement au-dessus de ~0,90. On perd quelques mèches, on ne garde
aucun fond.

⚠ **La courbe dépend du facteur d'agrandissement du masque.** À 2× (portraits
de 400 px) le bord du masque ne fait que deux pixels : éroder fort mangerait
des cheveux pour rien, seuil 0,45. À 5× ou 8× (Bertrand 1024 px, Arsalan
1066 px) il en fait huit et le fond transparaît : seuil 0,62. Une seule
courbe pour les deux cas abîme l'un ou l'autre.

⚠ Le tout passe par un **serveur jetable** du bac à sable (le navigateur sait
décoder JPEG et WebP, node non — aucune bibliothèque d'image n'est
installée). Il sert la page, reçoit le résultat en POST. Rien n'en reste dans
le dépôt. ⚠ Sur Windows `pkill` ne l'arrête pas : un « redémarrage » a échoué
en `EADDRINUSE` pendant que l'ancien continuait de servir l'ancienne page, et
le même résultat est revenu deux fois. Vérifier la somme de contrôle.

⚠ `bertrand-gygax` est passé de `.webp` à `.jpg` : la sortie du canvas est un
JPEG. La référence dans `index.js` a suivi.
### Le comité défile (02.12.2026)

La grille est devenue une **piste** qu'on fait glisser de gauche à droite, sur
le modèle du carrousel des coachs de l'accueil de teamlausanne.ch. Règles et
mécanique **relevées dans sa source** (`style.css?v=149` et `index.js` :
`carrPas`, `carrGlisser`, `carrMaj`), pas reconstituées d'après l'allure.

⚠⚠ **Le retrait intérieur de la piste n'est pas décoratif.** Au survol la
carte se soulève de 4 px et son ombre déborde : sans `padding:10px 2px 16px`,
la piste voit ce débordement et affiche une barre de défilement **verticale**
parasite. C'est la raison donnée par le site d'origine, et elle vaut ici
puisque le survol est le même. Vérifié à 390 px : aucune barre.

⚠ **Ce qui n'est PAS porté : le défilement automatique** (`carrAutomatique`,
ses minuteurs, ses observateurs). Le carrousel des coachs l'éteint déjà par
`data-auto="0"`, seul réglage dont on se sert ici — porter la machinerie pour
la tenir éteinte n'aurait laissé que du code mort. Le drapeau `data-anime`
disparaît avec : il n'existait que pour empêcher ce défilement de prendre nos
propres pas pour un geste de la personne.

⚠ **Le pas vient de la feuille de style, pas d'une constante.** L'original
écrit `largeur + 18`, valeur dictée par l'autre piste qui partage la fonction ;
la piste du comité a un écart de 20. `carrPas` lit donc `columnGap`. Mesuré :
les pas tombent sur 350 px (330 + 20) et l'arrêt final sur
`scrollWidth - clientWidth` exactement.

⚠ `flex:0 0 clamp(260px,30%,330px)` montre **trois cartes entières et un
morceau de la quatrième** : on voit tout de suite qu'il y a une suite. Ne pas
« arrondir » à 25 % — une carte qui tombe pile au bord fait croire que la
liste s'arrête là.

⚠ Les barres de défilement sont masquées : ce sont les flèches et le doigt qui
mènent. La piste garde donc `tabindex="0"` et un `:focus-visible` visible,
sans quoi on y entrerait au clavier sans savoir où l'on est. Sous 760 px les
flèches disparaîssent (on glisse au doigt) et les cartes s'élargissent.

⚠ La règle `.cch-grid` a été **retirée**, pas laissée dormante : deux systèmes
de mise en page sur les mêmes cartes finissent par se contredire.
## Le restaurant (03.12.2026)

Un paragraphe, un numéro et une ligne d'horaires serrée sont devenus une
mosaïque de photos qui s'ouvrent en grand, et une carte qui dit si c'est
**ouvert maintenant**.

Les six photos ont été **fournies par le club** le 03.12.2026, puis
recadrées et reprises en contraste/saturation dans un canvas (aucune
bibliothèque d'image n'est installée sur les machines de l'équipe) :

| fichier | sujet | taille |
|---|---|---|
| `assets/resto/croute.jpg` | Croûte au fromage | 490×490 |
| `assets/resto/steak-frites.jpg` | Steak, épinards et frites | 287×316 |
| `assets/resto/salle.jpg` | La salle | 350×510 |
| `assets/resto/steak-riz.jpg` | Steak, sauce et riz | 680×434 |
| `assets/resto/escalope.jpg` | Escalope panée et frites | 287×357 |
| `assets/resto/bar.jpg` | Le bar | 299×224 |

⚠⚠ **Deux photos montrent des clients.** Le cadrage a été choisi pour
qu'aucun visage ne soit reconnaissable : un enfant attablé et un homme de
profil sont sortis du champ, et au bar on ne voit qu'un dos. Garder cette
contrainte si on en ajoute — c'est l'esprit de `photo_consent` côté console,
et une page publique ne demande l'avis de personne.

⚠⚠ **La mosaïque est en COLONNES (`columns:3`), pas en grille.** Les six
photos n'ont pas du tout le même format — une carrée, une large, trois
portraits, une petite paysage. Une grille à cases fixes les passe toutes en
`object-fit:cover`, donc en **recadre cinq sur six** : une assiette ronde
coupée en haut et en bas, et le plat n'est plus le sujet. En colonnes chaque
photo garde son format, et c'est responsive sans une ligne de calcul.
⚠ `break-inside:avoid` est indispensable, sinon une photo se coupe en deux
au bas d'une colonne.

⚠⚠ **L'ORDRE des photos dans `index.js` n'est pas décoratif** : le
navigateur remplit les colonnes dans l'ordre du document, c'est donc lui qui
décide si le bas de la mosaïque est droit ou en escalier. Les hauteurs
rendues s'apparient 222+244 / 323+142 / 276+166 — trois colonnes à **24 px**
près ; l'ordre d'origine donnait 376/611/422, soit **235 px** d'écart.
Refaire l'appariement si on ajoute ou retire une photo.

⚠ **`w` et `h` sont les dimensions réelles du fichier** et partent en
attributs sur le `<img>`. Avec `height:auto`, ce sont eux qui réservent la
place avant le chargement : sans eux la mosaïque est haute de zéro puis se
déplie d'un coup, et la page saute sous le doigt. Les mettre à jour si une
photo est remplacée.

⚠ `loading="lazy"` + `data-pret` : une photo sous la ligne de flottaison
n'est pas chargée au montage, donc `monterResto` pose ses écouteurs et la
case ne devient cliquable qu'une fois la photo arrivée. C'est voulu — on ne
clique pas une case qu'on ne voit pas — mais ne pas conclure à une panne en
mesurant `data-pret` avant d'avoir fait défiler jusqu'à la section.

⚠ **On ne peut pas savoir en CSS qu'une image manque.** Chaque case est donc
marquée au chargement par `monterResto` : `data-pret` quand la photo est là
(la case devient cliquable et s'ouvre en grand), `data-vide` sinon — l'image
est alors retirée, sans quoi le navigateur peint son icône de fichier cassé.
⚠ `img.complete` vaut vrai **aussi pour une image en erreur** : c'est
`naturalWidth > 0` qui tranche. Sans ce test, une case vide se déclarait prête
et la visionneuse s'ouvrait sur du blanc.

⚠ **L'état ouvert/fermé est CALCULÉ à l'affichage** (`restoOuvert`), jamais
écrit en dur : une mention figée ment la moitié du temps. ⚠⚠ `00:00` y est
minuit de **fin** de journée : lu tel quel (0 minute), mardi paraîtrait fermé
dès 07h30. Onze cas vérifiés au banc, dont les bornes exactes (07h30 pile,
20h00 pile, 23h59) et le report au lendemain. ⚠ Aucun créneau ne déborde sur
le jour suivant ; si cela changeait, il faudrait aussi regarder la veille.

⚠ Seule une case **avec photo** réagit au survol et porte `cursor:zoom-in` :
une case en attente ne clique pas, elle ne doit donc rien promettre. Même
règle que partout ici.
## La barre de navigation s'en allait après le premier écran (03.12.2026)

Deux lignes que **le site de l'académie portait déjà** et que cette copie
avait perdues. Les deux étaient là depuis le début.

⚠⚠ **`html,body{height:100%}` tuait le `position:sticky` de `.nav`.** Un
élément collé ne peut pas sortir de son bloc conteneur : la boîte de `body`
étant bornée à la hauteur de l'écran (**885 px mesurés** sur une page de
**6 628**), la barre tenait un écran puis partait avec le contenu. Sur 87 % de
la page le visiteur n'avait plus ni logo, ni onglets, ni Contact, ni
« Réserver un court » — aucun chemin de retour sans remonter à la main.
Rien ne le signalait : la barre est là au chargement, et c'est là qu'on la
regarde. **`min-height`**, donc, jamais `height`.

⚠ **`100vw` compte la barre de défilement, la place disponible non.** Chaque
bandeau pleine largeur (`.insta`, `.hist`, `.sponsors`… — `width:100vw` +
`margin-inline:calc(50% - 50vw)`) dépassait donc de sa largeur et la page
glissait de côté (8 px mesurés à 1280). `html{overflow-x:clip}` ferme la
fuite. ⚠ **`clip` et non `hidden`** : `hidden` ferait de la racine un
conteneur de défilement et casserait tous les `position:sticky` — on
réparerait la fuite en recassant la barre de navigation. ⚠ Le même réglage
sur `body` seul ne suffit pas : l'overflow de `body` est propagé à la fenêtre
et ne s'applique donc pas à lui-même.

⚠ Leçon générale : avant de chercher un bug de mise en page ici, **comparer
avec `site/style.css`**. Ce fichier en descend, et ce qui manque est souvent
déjà corrigé là-bas, commentaire compris.
## Le bandeau de chiffres, le rythme, la carte (03.12.2026)

Trois changements, une même cause : la page **alignait neuf sections blanches
sur fond blanc**, toutes de la même forme — un titre, une grille de cartes —
sur 9 853 px. Rien n'était laid pris isolément ; c'est la répétition qui la
faisait paraître interminable. Et **2 036 px (un cinquième)** ne contenaient
ni image ni élément cliquable : Agenda, Nos installations, Contact.

### Le bandeau de chiffres — RETIRÉ le 07.12.2026

Il a existé : quatre tuiles en tête de page (1911 · 12 courts · 3 surfaces ·
4 sous bulle), avec compteur à l'entrée dans l'écran, deux tuiles cliquables
sur quatre. Retiré à la demande de Raphael : les quatre faits sont déjà dans
« Nos installations » et dans la frise, et posés en tête ils ne faisaient que
retarder l'entrée dans la page.

Supprimés avec lui : `type: "stats"` et son `case` de rendu, `animerChiffres`,
la branche `data-ancre` du gestionnaire de clics (plus personne ne l'émettait)
et tout le bloc CSS `.stat-board` / `.sbc` / `.stat-*`. **`ICO_HIST` reste** :
ses quatre icônes (balise, court, raquette, bulle) servent aussi à la frise.

⚠ Si l'envie revient, les deux règles qui comptaient : n'y mettre **aucun
chiffre qui n'est pas repris ailleurs sur la page**, et ne faire **lever au
survol que les tuiles qui mènent quelque part** — promettre un clic là où il
n'y en a pas est ce qui rend tout le reste du survol suspect.

### Le rythme (`band: "pale"`)

`band` ne change rien au contenu : il pose une classe, et la section passe en
pleine largeur sur un fond teinté. ⚠ Posé sur **trois** sections seulement
(agenda, comité, contact) — une bande sur deux cesse d'être un repère et
redevient une rayure. ⚠ Le fond déborde, le **contenu reste dans le
conteneur** (`.band-pale > *`) : sans cette règle le texte irait d'un bord à
l'autre de l'écran et ne s'alignerait plus avec les sections voisines.

### La carte d'accès, et comment venir (carte visible depuis le 07.12.2026)

La carte OpenStreetMap se cachait derrière un bouton « Afficher le plan », pour
ne contacter un tiers que sur demande. L'intention était bonne, le résultat
non : **personne ne clique sur un rectangle bleu pour savoir où est un club de
tennis** — la section paraissait simplement cassée. L'`<iframe>` est donc posée
directement.

⚠ **`loading="lazy"` garde l'essentiel de la prudence et ne doit pas être
retiré** : rien n'est demandé à OpenStreetMap tant qu'on n'est pas descendu
jusqu'à la section. Qui ne lit que le haut de la page ne déclenche aucune
requête. ⚠ `referrerpolicy="no-referrer"` de même : sans lui, chaque
chargement dirait à OpenStreetMap depuis quelle page il est appelé.

⚠ Les coordonnées (46.5336098, 6.6258560) viennent de Nominatim pour « Route
des Plaines-du-Loup 7 » — ne pas les deviner, une carte fausse de 300 m envoie
les gens au mauvais bout du stade. ⚠ `.acces-cadre` porte `min-height` **et**
`flex:1` : sans le premier, un `<iframe>` dont le contenu n'est pas encore
chargé retombe à la hauteur par défaut de 150 px et la carte paraît écrasée ;
sans le second, elle ne suit pas la hauteur de la carte d'adresse en face.

**Comment venir** (`sec.acces`, `.acces-modes`) : une carte dit OÙ, elle ne dit
pas COMMENT. Trois colonnes sous la carte — voiture, bus, vélo — avec la sortie
d'autoroute, les lignes tl et les arceaux. ⚠ « Parking payant » est une
**étiquette** (`.acces-tag`) et pas un mot au milieu d'une phrase : c'est la
seule information du bloc qui coûte de l'argent à qui la rate. ⚠ Les trois
icônes (`ICO_ACCES`) reprennent la grille 24, l'épaisseur 1.6 et les bouts
arrondis de `ICO_HIST` — deux familles de dessin dans une même page se voient
tout de suite, même sans savoir dire pourquoi.

## « Nos installations » : quatre cartes vivantes (07.12.2026)

Quatre rectangles muets, sans image et sans geste possible. Elles portent
maintenant une icône, un appel à l'action, et elles **mènent toutes quelque
part** :

| Carte | Où elle mène |
|---|---|
| 12 courts | `data-plan` → la fenêtre du plan des courts |
| Bulle d'hiver | `data-plan` → le même plan (il montre les courts couverts) |
| Restaurant | `data-scroll="resto2"` → la section Restaurant, plus bas |
| Réservation en ligne | `data-login` → `memberAction()`, comme tous les « Réserver un court » |

⚠⚠ **C'est la condition pour qu'elles bougent au survol.** Une carte qui se
lève sous le curseur promet un clic ; une carte morte qui se lève rend tous
les autres survols de la page suspects. C'est la règle de cette page depuis
l'ancien bandeau de chiffres. Si une cinquième installation arrive sans
destination, elle reste inerte (`<div class="feature">` au lieu du
`<button class="feature feature-lien">`) — ou on lui en trouve une.

⚠⚠ **Le visuel de la carte est sur `.feature-in`, et `.feature` ne porte
rien.** La révélation au défilement pose sur `.feature` un `transition-delay`
échelonné (0 / 40 / 80 / 120 ms) pour étaler l'entrée des quatre cartes — et un
`transition-delay` vaut pour **toutes** les transitions de l'élément, pour
toujours. Posé là, le survol de la 4ᵉ carte aurait attendu 120 ms quand la 1ʳᵉ
partait aussitôt : les quatre n'auraient pas répondu au même rythme, et ça se
voit. `transition-delay` **ne s'hérite pas**, donc l'enfant est libre et les
deux mouvements cohabitent sans se gêner. Vérifié :
`getComputedStyle(.feature-in).transitionDelay === "0s"`.

⚠ **L'appel à l'action est visible AU REPOS**, le survol ne fait que l'allumer.
Sur un écran tactile il n'y a pas de survol : une carte dont la seule promesse
de clic se révèle à la souris n'en fait aucune au téléphone.

Le survol : la carte se lève de 6 px, le rail de gauche passe au vert, un
liseré vert pousse par le bas (le geste maison, déjà sur les cartes du
carrousel), la pastille d'icône bascule au vert et la flèche part en diagonale.
Tout est neutralisé sous `prefers-reduced-motion`.

⚠ Les icônes (`ICO_HIST.court`, `ICO_HIST.bulle`, `ICO_RESTO`, `ICO_RESA`)
reprennent la grille 24, l'épaisseur 1.6 et les bouts arrondis des autres :
seule `ICO_RESA` a été dessinée pour l'occasion, le reste existait déjà.

### ⚠⚠ Le piège qui a coûté le plus de temps : les échappements de regex

Ces fichiers sont souvent modifiés par un petit script Node qui contient le
nouveau code dans un *template literal*, lui-même écrit dans un *heredoc*
shell. **Un `\b` ou un `\d` ne survit pas à ces deux couches** : dans un
template literal, `\b` est l'échappement du caractère RETOUR ARRIÈRE (0x08) et
`\d` se réduit à `d`. On obtient donc
`/<section<0x08>([^>]*)<0x08>class="/` et `/^(d+)(.*)$/` — deux regex qui ne
correspondent jamais, **sans la moindre erreur à l'exécution** : la bande ne
se posait pas, le compteur ne comptait pas, et le fichier *paraissait* juste.

⚠ **`grep` et `sed` n'y voient rien** : le terminal rend 0x08 de façon
invisible, et `JSON.stringify` le ré-affiche comme `\b` — ce qui achève de
convaincre que tout va bien. **Seul `od -c` tranche** : deux colonnes (`\`
puis `b`) = correct, une seule (`\b`) = caractère de contrôle.

Donc : pour tout code contenant des échappements de regex, **écrire le script
de modification avec l'outil d'édition de fichier**, jamais par heredoc.

## Le menu « Club » : le panneau de l'académie, porté ici (07.12.2026)

Le déroulant du club était resté celui d'avant : cinq liens à plat, en Acumin
400, sans sous-titres. L'académie, elle, avait remplacé le sien par un panneau
à colonnes titrées. Les deux barres se ressemblaient de loin et ne se
ressemblaient plus de près.

**Ce qui a été porté, à l'identique** : les classes (`.sw-menu`, `.swm-cols`,
`.swm-col`, `.swm-h`, `.swm-l`, `.swm-n`, `.swm-a`), les tailles et les
graisses (chapeau de colonne 700 / .7rem / .09em en capitales, nom 600 /
.95rem, annotation 400 / .75rem en gris), le chrome du panneau (rayon 16,
ombre `0 18px 44px`, rembourrage 18/20), la **pastille scindée** (le nom
ramène en haut du club, le chevron ouvre) et la feuille plein écran au
téléphone.

**Trois choses changent vraiment, pas seulement l'habillage :**

1. **Ça s'ouvre au CLIC, plus au survol.** Au survol, le panneau se refermait
   dès que la souris en sortait ; et comme la règle était
   `:hover, :focus-within`, après un clic sur une entrée le bouton gardait le
   focus et le menu restait posé sur la page qu'on venait de demander. Un clic
   ouvre, un deuxième ferme, Échap ferme, un clic ailleurs ferme.
2. **Il existe enfin sur téléphone.** L'ancienne feuille de style finissait par
   `@media (max-width:760px){.sw-menu{display:none}}` : sur un mobile, il n'y
   avait **aucun** menu — ni déroulant, ni tiroir, rien. Seules les deux
   pilules d'action restaient. C'est maintenant une feuille plein écran avec sa
   croix.
3. **Huit entrées au lieu de cinq**, en trois colonnes : « Jouer ici »
   (Devenir membre · Réserver un court · Nos installations), « La vie du club »
   (Agenda · Restaurant · Le comité), « Le club » (Notre histoire ·
   Contact & accès). Les six ancres ont été vérifiées sur la page rendue.

### ⚠⚠ Le bloc vit maintenant en DOUBLE
`site/style.css` et `club/style.css` portent le même bloc, sous les mêmes noms
de classe. **Si l'un bouge, l'autre doit suivre** — sinon les deux barres
divergent sans que rien ne le signale, et c'est exactement ce qui s'était passé
ici. Les deux dossiers sont publiés séparément : pas de feuille commune
possible, le club ne sert pas `style.css` de la racine.

### ⚠ Le seul écart assumé : `left:0` et non `left:50%`
Sur l'académie le panneau est **centré** sous sa pastille. Ici il est accroché
au **bord gauche** de la pastille. Pourquoi : « Team Lausanne Academy » est une
pastille large au milieu d'une rangée de quatre ; « Club » est une pastille
étroite, première d'une rangée de trois que la barre pousse vers la gauche (les
deux boutons d'action occupent toute la droite). Mesuré à 1280 px, son bord
gauche est à **283 px** — un panneau de 660 px centré dessous commencerait à
**6 px** du bord de l'écran, et cent pixels de fenêtre en moins le faisaient
sortir à gauche, rogné sans un mot. Vérifié sans débordement à 1280, 1001, 900
et 770 px.

### ⚠ Deux pièges de la pastille scindée
- Le chevron est **à l'intérieur** de `.sw[data-world="club"]`, et la dernière
  branche de l'écouteur de clic renvoie toute pastille `.sw` vers
  `location.hash`. Le traitement du menu doit donc rester **en tête** de
  l'écouteur, avec son `return` : sans lui, ouvrir le menu rechargerait le
  monde sous le panneau qui s'ouvre.
- `.sw.sw-split` met son rembourrage à **0** (c'est l'enveloppe qui porte le
  fond et l'arrondi) et le bloc 760 px pose une taille de texte **en dur** sur
  `.sw-part`. Les deux doivent donc être repris dans le bloc 360 px, sinon
  « Club » reste en .85rem pendant que ses deux voisines descendent à .76rem.

### ⚠⚠ Porter un bloc, c'est aussi porter ce que l'AUTRE feuille n'a pas
Vu en ligne, pas en local : six entrées du panneau se dessinaient en petites
**cartes à ombre** et les deux autres restaient plates. La moitié des entrées
sont des `<button>` (sections de la page), l'autre des `<a>` (la page
« Devenir membre », la réservation externe) — et `club/style.css` porte, dans
son bloc « Boutons », une règle que `site/style.css` **n'a pas** :
`button:not(.ghost):not(.nav):not(.chip){box-shadow:0 1px 2px …}`. Le panneau
venait d'un fichier sans cette règle ; il l'a rencontrée en arrivant.

Deux leçons : **vérifier un bloc porté sur la page rendue, pas seulement dans
la feuille** ; et allonger la **liste d'exclusion** (`:not(.swm-l)`) plutôt
qu'écrire `.swm-l{box-shadow:none}` plus bas — ce sélecteur pèse (0,4,1) et
gagne quelle que soit la position dans le fichier (même piège que
`button.ghost` et `button.rt-sign`).

Le petit enfoncement au clic (`button:active{transform:translateY(1px)}`), lui,
est **gardé** : l'académie ne l'a pas, mais ici tous les boutons de la page le
font, et en priver les seules entrées du menu les rendrait étrangères à leur
propre site.

## La page Interclubs (08.12.2026)

Reprise du contenu de l'ancien site (la page « Interclubs », texte + liste des
équipes), avec trois différences assumées.

**1. Les deux cartes du carrousel menaient nulle part.** « Interclubs 2027 » et
« Interclubs juniors 2027 » n'avaient pas de `href` : `pill()` rend alors un
`<span class="ccard-pill-static">` qui garde l'allure d'un bouton, flèche ↗
comprise, et ne fait rien. Elles pointent maintenant sur `#interclubs`.

**2. Les cartes d'équipe ne sont pas des liens.** SwissTennis n'expose pas
d'adresse par équipe qu'on puisse écrire ici à la main sans se tromper. Huit
cartes cliquables menant toutes vers la même page d'accueil sont pires que
huit cartes qui ne le sont pas : le lien vers les résultats est donc **unique**,
en haut de page.

**3. Le filtre cache des GROUPES, pas des cartes.** Cacher les cartes une à une
laisserait le titre « Dames » posé au-dessus d'une grille vide. `hidden` va
donc sur `.ic-groupe`. Et il est posé **par le JavaScript**, jamais dans le
HTML rendu : si `monterEquipes()` ne tourne pas, les deux groupes restent
visibles et la page dit tout. Un groupe caché d'avance qu'on ne saurait plus
rouvrir serait du contenu perdu sans un mot.

### ⚠⚠ Les équipes sont celles du DERNIER ÉTAT CONNU, pas de 2027
L'ancienne page ne porte aucune année, alors que les deux cartes du carrousel
annoncent « 2027 ». Les huit équipes sont donc recopiées telles quelles et
**à confirmer auprès de Dan** avant la mise en ligne. C'est aussi pourquoi la
section s'appelle « Nos équipes » et non « Nos équipes 2027 » : une équipe
annoncée qui ne joue pas se repère tout de suite. Rien ne vient d'une base,
comme l'agenda : à relire chaque saison.

### ⚠ La section « Interclubs juniors » ne liste aucune équipe, exprès
L'ancien site n'en listait pas une seule. Elle existe parce que la carte
« Interclubs juniors 2027 » mène ici : sans elle, on cliquerait « juniors »
pour arriver sur une page qui ne parle que des actifs. Dès que Dan donne les
équipes, elles rejoignent « Nos équipes » dans un troisième groupe
(`cle: "juniors"`) et ce bloc redevient du texte d'introduction.

### ⚠⚠ `goto`, `contact` et `scroll` ne sont PAS interchangeables
`data-contact` appelle `openContact()`, qui fait défiler vers `#contact` — une
section de la **page d'accueil**. Sur une page détaillée elle n'existe pas : le
bouton ne fait alors strictement rien, sans erreur ni message. D'où la branche
`goto` ajoutée à `linkHTML`, qui redessine l'accueil PUIS descend. Et pour
descendre vers une section de la **même** page détaillée — le formulaire des
interclubs — ni l'un ni l'autre : `scroll`, qui ne redessine rien.
**Depuis l'accueil : `contact`. Vers l'accueil : `goto`. Sur place : `scroll`.**

### ⚠ Trois pièges de feuille de style, tous déjà connus ici
- `.ic-filtre` est un `<button>` : la règle générale `button:not(.ghost)…`
  (~5743) lui posait une ombre portée. Son nom est **ajouté à la liste
  d'exclusion** là-haut plutôt qu'annulé plus bas — ce sélecteur pèse (0,5,1)
  et gagne où qu'on écrive. Même piège que `.swm-l` et `button.ghost`.
- `.ic-eq` ne rejoint **pas** l'entrée en cascade de `.feature` / `.ag-item`
  (~7252) : elle pose un `transition-delay` sur l'élément, et un
  transition-delay vaut pour TOUTES ses transitions — le survol de la 4ᵉ carte
  aurait attendu 120 ms. Le `.reveal` de section suffit.
- Le nom `.chip` existe déjà et ressemble, mais il est défini **deux fois**
  (carré de 14 px ~155, puis pastille ~1794 qui ne remet pas width/height,
  d'où la rustine ~1800). Préfixe `ic-`, et rien à rattraper.

## « Rejoindre une équipe » mène à un formulaire (08.12.2026)

Le bouton descendait vers la section Contact de l'accueil : un bouton d'action
qui rend une adresse mail. Il ouvre maintenant un formulaire **au bas de la
page Interclubs** — quatrième formulaire du site, même squelette que les trois
autres (`.cform` / `.cf-row` / `.cf-field`), même destination
(`contact_messages`, d'où un déclencheur recopie dans la boîte `info@`).

Ce qu'il demande, et pourquoi : prénom, nom, email, téléphone, **classement
Swiss Tennis**, **équipe visée**, **déjà membre du club ?**, message libre. Le
classement et l'équipe sont côte à côte et non noyés dans le message : c'est
la première chose que demande un capitaine. Le `source` du message nomme
l'équipe visée, pour qu'elle se lise dans la liste du secrétariat sans
l'ouvrir.

### ⚠⚠ Le menu des équipes et la grille lisent la MÊME liste
`IC_EQUIPES` est **sortie de `DETAILS`** pour cela. Recopiée, elle aurait
dérivé au premier changement — et c'est le menu du formulaire qui serait resté
en arrière, donc l'endroit où personne ne regarde : on aurait proposé de
rejoindre une équipe retirée de la page. Une liste, deux lectrices (même
principe que les compteurs des pastilles de filtre, calculés et non écrits).

### ⚠ `maxlength` sur le message n'est pas de la décoration
La policy `cm_insert` de `contact_messages` refuse un message de plus de
**4 000 caractères**, et le refus arrive APRÈS l'envoi, sous la forme d'un
« new row violates row-level security policy » que personne ne peut
interpréter. Le `maxlength="3000"` arrête la saisie bien avant — les lignes
d'en-tête ajoutées à l'envoi (équipe, classement, téléphone) comptent aussi
dans le total. Vérifié : pire cas 3 122 / 4 000, `source` 51 / 120.

### ⚠ La classe `ic-form` est la CIBLE des deux boutons
« Rejoindre une équipe » et « Demander pour mon enfant » passent par
`data-scroll`, **qui vise une classe et pas une ancre**. La renommer sans
toucher aux deux `scroll:` de `DETAILS` rendrait les boutons muets — sans
erreur ni message, exactement comme `data-contact` sur une page détaillée.

## ⚠⚠ Chaque ancre du site atterrissait SOUS la barre du haut (08.12.2026)

Trouvé en posant ce bouton, mais le défaut valait pour **tout** le site : la
barre est `position:sticky`, et aucun `scroll-margin-top` n'existait nulle
part. Un défilement programmé (`data-scroll`, `data-anchor`, `allerAAncre`)
alignait donc le haut de la section sur le haut de la fenêtre, c'est-à-dire
**derrière la barre** : on arrivait sur un formulaire dont on ne voyait pas le
nom. Corrigé en une règle sur `.wsec` — tous les points d'arrivée du site en
sont, vérifié. `scroll-margin-top` ne déplace rien à l'écran : elle ne dit que
l'endroit où un défilement s'arrête.

### ⚠ La hauteur de la barre n'est pas un nombre
65 px sur un écran large, **111 px sur un téléphone**, où elle passe sur deux
rangées. Un nombre en dur se serait trompé sur l'un des deux, et c'est le
téléphone qui aurait perdu — là où la barre est la plus haute. D'où
`majHauteurBarre()` (index.js), qui la mesure et la publie en `--barre-h`, au
chargement, au redimensionnement et une fois les polices de marque posées
(elles changent la hauteur). La feuille de style lit
`calc(var(--barre-h, 65px) + 16px)`, le repli servant le temps que le script
tourne.

### ⚠⚠ La marge seule ne suffisait pas : les 28 px de l'apparition
Une section pas encore apparue est **décalée de 28 px vers le bas**
(`.reveal{transform:translateY(28px)}`), et `scrollIntoView` vise la boîte
telle qu'elle est **à l'écran**, transformation comprise. On arrivait donc pile
au bon endroit — puis la section remontait de 28 px en apparaissant, et le
titre repassait sous la barre. Ce n'était pas une course entre deux
minuteries : l'écart valait 28 px, exactement, à chaque fois.

Deux gestes, et **l'un sans l'autre laisse les 28 px** : on pose `in` sur la
cible avant de descendre (`revelerCible`, c'est de toute façon ce que
l'observateur lui aurait posé une seconde plus tard), ET on recale une fois le
défilement arrêté — parce que la transformation met 600 ms à retomber et que
`scrollIntoView`, appelé dans la foulée, lit encore une boîte à mi-chemin.

Le recalage n'existait que pour les ancres (`allerAAncre`), pas pour
`data-scroll` : d'où `descendreVers(cible)`, partagée par les deux chemins.
⚠ Son paramètre est une **fonction** qui retrouve la cible et non la cible :
entre le clic et le recalage la page a pu être redessinée (`data-goto` rend un
monde entier), et un élément gardé de côté ne serait plus dans le document.

⚠ Au passage, le test de `recaler` comparait la position à **0**. Avec une
marge de défilement, toute arrivée réussie lui paraissait ratée et il relançait
un saut pour rien : il lit maintenant le `scroll-margin-top` de la section.

Vérifié : les six ancres de l'accueil, les deux boutons du formulaire et le
`data-scroll` du restaurant atterrissent tous à **81 px** pour une barre de
65 px, et à **127 px** pour la barre de 111 px du téléphone.

Vérifié à 1280 px et à 375 px : aucun débordement, les trois pastilles de
filtre tiennent sur une ligne, la grille et le formulaire passent à une
colonne, les deux boutons descendent bien au formulaire, et son titre est
entièrement visible sous la barre dans les deux largeurs. L'envoi lui-même n'a **pas** été
exécuté (il écrirait dans la vraie boîte du secrétariat) : la policy a été
évaluée à part sur le pire cas, et le chemin est celui, déjà éprouvé, des
trois autres formulaires.

## Ce qui reste à faire
- **Le contenu est figé là où Dan s'est arrêté** : l'agenda annonce « 2 mai
  Apéro d'ouverture » et « 23–30 août Lausanne Open » sans année, l'histoire
  s'arrête en 2004, le comité et les horaires du restaurant sont à vérifier.
- ~~**Les entrées du menu déroulant ne descendent pas toujours.**~~ **Réglé le
  02.12.2026.** Les deux causes trouvées le 27.11 suffisaient : le
  `querySelector` tombait sur le lien du menu, qui porte lui aussi
  `data-anchor`, et la page grandit après le rendu. La « troisième cause »
  soupçonnée n'existe pas — remesuré au banc : **les huit cas passent**
  (Agenda, Comité, Restaurant, Contact, depuis le haut de page et depuis le
  milieu). C'était très probablement l'ancien `index.js` encore en cache.
  ⚠ En revanche la parade d'alors était mauvaise : **trois défilements doux
  en rafale** (frame, 250 ms, 700 ms). Relancer un défilement doux pendant
  qu'un autre est en vol le fait repartir — mesuré : 1,3 s de mouvement par
  à-coups, arrivée 27 px à côté. `allerAAncre` vise maintenant **une** fois en
  douceur puis recale d'un coup sec, seulement si c'est nécessaire et
  **jamais si la personne a repris la main** (molette, doigt, clavier) —
  sinon on la ramènerait de force où elle ne veut plus aller. Courbe
  revérifiée : plus aucun palier, arrivée exacte.
- `style.css` est la feuille **entière** du projet (460 Ko) : elle porte la
  console et les trois sites. À dégraisser si ce site part pour de bon.

## Un seul dessin de bouton (04.12.2026)

La page portait **quatre** dessins de bouton pour un seul geste — « clique
ici » :

| classe | ce qu'on voyait |
|---|---|
| `.btn-cta` | pilule blanche, libellé sombre, pastille verte ↗ — **la maquette** |
| `.btn-login` | bleu plein, coins à 10 px |
| `.btn-contact` | pilule blanche cerclée de bleu, sans pastille |
| `.contact-cta` | bleu plein, **ITALIQUE et EN CAPITALES** |

Et « Nous écrire » (`.contact-cta`) est exactement le même geste que
« Réserver un court » juste au-dessus. Le visiteur devait apprendre quatre
fois à quoi ressemble un bouton, et le bouton de la maquette n'était ni le
plus gros ni le plus visible.

Tout est désormais `.btn-cta`, en **trois tailles** : `.btn-cta-nav` (42 px,
entête), `.ccard-pill` (44 px, pilule de carte), et la taille de corps de
page (58 px). `.btn-login`, `.btn-contact` et `.contact-cta` n'existent plus,
ni en CSS ni dans le balisage.

⚠ **La pastille et le disque de survol doivent bouger ensemble.** La pastille
est un `::after` de 40 px et le disque qui inonde la pilule au survol un
`::before` posé au même endroit. `.btn-cta-nav` ne pouvait donc pas se
contenter d'un `padding` plus petit : sans redescendre aussi `::after` et
`::before` à 30 px, le bouton aurait été plus court que sa propre pastille et
le disque serait sorti de la pilule au survol. Trois valeurs, un seul geste.

⚠⚠ **Et ces trois valeurs se redescendent AUSSI en mobile** (07.12.2026).
Sur un téléphone, « Contact » et « Réserver un court » mesuraient 118 et
183 px : avec le logo et les écarts, 380 px dans un écran de 375. Les deux
passaient à la ligne, l'entête montait à **quatre lignes et 209 px** — un
quart de l'écran, et elle est **collante**, donc perdus en permanence. Elle
tient maintenant en deux lignes (107 px) : `@media (max-width:640px)`
resserre les pilules, et `@media (max-width:360px)` descend d'un cran de plus,
les trois pastilles de monde comprises, sans quoi c'est la rangée Club /
Academy / Lausanne Open qui se dédoublait. En dessous de 320 px il faudrait
renoncer à un des deux boutons. ⚠ Le resserrage vit dans les media queries,
pas dans `.btn-cta-nav` : sur grand écran ces boutons sont justes.

⚠ **Flèche en double.** `.btn-cta` pose elle-même un `↗` en `::after` : un
libellé qui en contient déjà un (c'était « Itinéraire ↗ ») en affiche deux.
Le `↗` des liens `.sw` (« Academy ↗ ») reste, lui — ce ne sont pas des
boutons et c'est leur seule flèche.

⚠ **`text-decoration:none` appartient à `.btn-cta`, pas à ses hôtes.** Un
`.btn-cta` posé sur un `<a>` sortait **souligné** ; `.insta-cta .btn-cta`
corrigeait le cas de son coin de page, et c'est bien le signe que la règle de
base était incomplète. La correction est remontée dans `.btn-cta`, et la
rustine a été retirée.

⚠ **La pastille était BLEUE sur ce site et verte sur celui de l'académie**
(`body[data-world="academie"] .ccard-arrow`) — même bouton, même carrousel,
à deux clics d'écart. Elle est verte partout : une pastille qui change de
couleur selon la page ne dit rien, elle fait seulement douter que ce soit le
même geste.

**Ce qui reste volontairement à part** : `.btn-cta.ghost` (« ← Retour à la
page d'accueil ») n'a ni pastille ni flèche. C'est un bouton de **retour** ;
lui coller une flèche qui pointe en avant serait une faute de sens, pas une
incohérence.
