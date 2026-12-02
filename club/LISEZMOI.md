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
