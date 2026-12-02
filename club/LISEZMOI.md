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
