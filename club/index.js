// Site public dynamique : mondes + pages détaillées (routage par ancre).
import { sb } from "./sb.js";
// ⚠ Ce dossier est publié sur un site Netlify SÉPARÉ (base directory = club) :
// il ne doit JAMAIS importer common.js / config.js de la racine, que cet
// autre site ne sert pas. Même règle que open/ (cf. CLAUDE.md).
// La réservation des courts du club passe par SON outil, pas par
// l'application de l'académie : ce sont deux publics et deux bases de
// membres. (L'intention est de la reprendre un jour dans l'application ;
// ce jour-là, cette seule ligne change.)
const RESERVATION = "https://reservation.lstennis.ch/dashboardV2";
const frDate = (iso) => { const [a, m, j] = String(iso).slice(0, 10).split("-"); return `${j}.${m}.${a}`; };
import "./pretty-select.js";
import "./pretty-date.js";

const $ = (id) => document.getElementById(id);
const CONTACT_TARGET = "info@teamlausanne.ch"; // destinataire de tous les formulaires
const FLAG_CH = '<svg class="flag" viewBox="0 0 16 16" width="15" height="15" aria-label="Suisse"><rect width="16" height="16" fill="#d52b1e"/><rect x="6.6" y="3" width="2.8" height="10" fill="#fff"/><rect x="3" y="6.6" width="10" height="2.8" fill="#fff"/></svg>';
const FLAG_IE = '<svg class="flag" viewBox="0 0 16 16" width="15" height="15" aria-label="Irlande"><rect width="16" height="16" fill="#fff"/><rect width="5.33" height="16" fill="#169b62"/><rect x="10.67" width="5.33" height="16" fill="#ff883e"/></svg>';
const FLAG_FR = '<svg class="flag" viewBox="0 0 16 16" width="15" height="15" aria-label="France"><rect width="16" height="16" fill="#fff"/><rect width="5.33" height="16" fill="#0055a4"/><rect x="10.67" width="5.33" height="16" fill="#ef4135"/></svg>';
const ITF_URL = "https://www.itftennis.com/en/tournament/m25-lausanne/sui/2026/m-itf-sui-2026-004/";
const GAMEZONE_URL = "https://www.mytennis.ch/fr/tournois?keyword=gamezone";

// ===================================================================
//  MONDES
// ===================================================================
const WORLDS = {
  club: {
    tag: "Le Club", logo: "assets/logo-club.webp",
    slogan: "Jouer. Grandir. Vibrer. Ensemble.",
    desc: "Le club de tennis historique de Lausanne, aux Plaines-du-Loup depuis 1911. Devenez membre, jouez toute l'année et vivez la compétition en interclubs.",
    hero: "assets/club/hero-balls.jpg",
    cta: [{ label: "Réserver un court", type: "login" }],
    sections: [
      // Il y avait ici un bandeau de quatre chiffres (1911 · 12 courts ·
      // 3 surfaces · 4 sous bulle), retiré le 07.12.2026 : les quatre faits
      // sont déjà dans « Nos installations » et dans la frise, et répétés en
      // tête ils retardaient simplement l'entrée dans la page.
      { type: "split", anchor: "cotisation", title: "Votre club, toute l'année", photo: "assets/club/club-racket.jpg", body: [
        "Devenez membre du Lausanne-Sports Tennis : jouez librement sur tous les courts extérieurs durant tout l'été, et profitez de conditions avantageuses sur les courts couverts en hiver.",
        "L'adhésion est payante (cotisation annuelle). Elle vous ouvre la réservation en ligne, le club-house et le restaurant, au cœur des Plaines-du-Loup.",
      ], link: { label: "Réserver un court", action: "login" } },
      { type: "carousel", eyebrow: "Le club", title: "Jouer toute l'année, à deux pas du centre",
        sub: "Devenez membre et profitez de tous les courts, du club-house et de la compétition.",
        items: [
          { name: "Devenir membre", photo: "assets/club/devenir-membre.png", href: "#devenir-membre" },
          { name: "Jouer librement", photo: "assets/club/jouer-librement.jpg", login: true },
          { name: "Plan des courts", photo: "assets/club/plan-courts.webp", plan: true },
          // ⚠ Sans `href`, `pill()` rend un `<span class="ccard-pill-static">` :
          // la carte garde l'allure d'un bouton, flèche ↗ comprise, et ne fait
          // rien. Ces deux-là sont restées ainsi depuis le départ. Elles mènent
          // maintenant à la page Interclubs — la juniors y trouve sa propre
          // section, sinon on cliquerait « juniors » pour lire du texte sur
          // les actifs.
          { name: "Interclubs 2027", photo: "assets/club/interclubs.jpg", href: "#interclubs" },
          { name: "Interclubs juniors 2027", photo: "assets/club/interclubs-juniors.jpg", href: "#interclubs" },
        ]},
      { type: "instagram", anchor: "vie", title: "Vie du club", handle: "team_lausanne_academy",
        photos: ["assets/webflow/tennis-day.webp", "assets/webflow/prog-club.webp",
          "assets/webflow/coaching-technique.jpg", "assets/webflow/physical-training.jpg",
          "assets/webflow/stage-development.webp", "assets/webflow/cta-young.jpg"] },
      // ⚠ L'agenda est tenu À LA MAIN : rien ici ne vient d'une base, et rien
      // ne disparaît tout seul une fois la date passée. Le relire à chaque
      // saison — un agenda qui annonce encore l'Apéro d'ouverture du 2 mai en
      // décembre fait plus de mal que pas d'agenda du tout.
      // ⚠ Les dates sont écrites EN TOUTES LETTRES et dans l'ordre : ce sont
      // des étiquettes, pas des dates calculées, donc l'ordre du tableau EST
      // l'ordre d'affichage.
      { type: "agenda", anchor: "agenda", band: "pale", title: "Agenda du club", items: [
        { date: "16 décembre", title: "Noël de l'École de tennis", detail: "" },
        { date: "8 – 12 février", title: "Camp de février", detail: "Vacances scolaires" },
        { date: "30 mars – 2 avril", title: "Camp de Pâques", detail: "1ʳᵉ semaine" },
        { date: "5 – 9 avril", title: "Camp de Pâques", detail: "2ᵉ semaine" },
        { date: "21 – 29 août", title: "Lausanne Open 2027", detail: "ITF M25" },
      ] },
      // ⚠ `an` est l'année qui POSITIONNE la pastille sur l'axe du siècle ;
      // `label` est ce qui s'affiche. Les deux diffèrent pour l'âge d'or, qui
      // est une période : `fin` trace alors une bande de 1965 à 1980 sur l'axe.
      // Les titres sont des étiquettes tirées de la phrase elle-même — aucune
      // information nouvelle n'a été ajoutée à l'histoire du club.
      // ⚠ Le sous-titre est assemblé à partir de faits DÉJÀ présents plus bas
      // (le chemin du Signal, la halle couverte, les Plaines-du-Loup) : il
      // résume, il n'ajoute rien à l'histoire du club. À reformuler librement.
      { type: "timeline", anchor: "histoire", title: "Notre histoire",
        sub: "Du premier court au chemin du Signal à la halle couverte : un siècle aux Plaines-du-Loup.",
        items: [
        { an: 1911, label: "1911", icone: "raquette", titre: "Fondation",
          texte: "Fondation par des personnalités du Montriond F.C. Premier court au chemin du Signal, puis deux courts aux Plaines-du-Loup." },
        { an: 1939, label: "1939", icone: "court", titre: "Huit terrains",
          texte: "Le club compte déjà 8 terrains." },
        { an: 1954, label: "1954", icone: "balise", titre: "Cap sur la Pontaise",
          texte: "12 terrains et installation sur le site du Stade de la Pontaise." },
        { an: 1965, fin: 1980, label: "1965–1980", icone: "trophee", titre: "L'âge d'or", ere: "Âge d'or",
          texte: "Âge d'or : champion de Suisse en 1965, 1967, 1968, 1974 et 1980 — 12 titres, 3ᵉ du palmarès de Ligue nationale A." },
        { an: 1980, label: "1980", icone: "maison", titre: "Le club-house",
          texte: "Inauguration du club-house actuel." },
        { an: 1991, label: "1991", icone: "bulle", titre: "La première bulle",
          texte: "Première bulle hivernale." },
        { an: 2004, label: "2004", icone: "halle", titre: "La halle couverte",
          texte: "Halle couverte avec deux courts en synthétique." },
      ], note: "Le club a vu passer de grands noms : Thierry Grin (finaliste de Coupe Davis 1992), Marie-Gaïané Mikaelian et Timea Bacsinszky." },
      // ⚠⚠ LES QUATRE MÈNENT QUELQUE PART, et c'est la condition pour qu'elles
      // bougent au survol. C'est la règle de toute cette page : une carte qui
      // se lève sous le curseur promet un clic, et une carte morte qui se lève
      // rend tous les autres survols de la page suspects. Si une cinquième
      // installation arrive sans destination, elle reste inerte — ou on lui en
      // trouve une.
      { type: "features", anchor: "installations", title: "Nos installations", items: [
        { ico: "court", t: "12 courts", d: "8 en terre battue, 2 en dur (halle), 2 en synthétique.",
          plan: "assets/club/plan-courts.webp", cta: "Voir le plan" },
        { ico: "bulle", t: "Bulle d'hiver", d: "4 courts en terre battue couverts et chauffés l'hiver.",
          plan: "assets/club/plan-courts.webp", cta: "Voir les courts" },
        { ico: "resto", t: "Restaurant", d: "Restauration et club-house ouverts aux membres et visiteurs.",
          scroll: "resto2", cta: "Horaires & carte" },
        { ico: "resa", t: "Réservation en ligne", d: "Réservez votre terrain d'un clic, depuis votre mobile.",
          login: true, cta: "Réserver un court" },
      ]},
      // ⚠ Les fonctions détaillées (vice-président, trésorier, infrastructures,
      // compétition, communication) ont été ramenées à « Membre du comité » :
      // seul le président est distingué. C'est demandé, pas une perte — les
      // fonctions restaient par ailleurs invérifiables de l'extérieur.
      // ⚠ Orthographes : « Huber » et non Hubert, « Gygax » et non Gigax,
      // « Devaud » et non Deveau, « Hafner » et non Aftner — relevées dans le
      // répertoire, qui fait foi.
      // ⚠ Un membre SANS `photo` sort en case vide avec ses initiales : c'est
      // voulu, le comité doit être complet même quand le portrait manque.
      { type: "committee", anchor: "comite", band: "pale", title: "Le comité",
        sub: "Huit bénévoles élus par l'assemblée générale.",
        members: [
          { nom: "Kazem Huber", role: "Président", photo: "assets/comite/kazem-huber.jpg" },
          { nom: "Bertrand Gygax", role: "Membre du comité", photo: "assets/comite/bertrand-gygax.jpg" },
          { nom: "Loïc Colotti", role: "Membre du comité", photo: "assets/comite/loic-colotti.jpg" },
          { nom: "Philémon Isakov", role: "Membre du comité", photo: "assets/comite/philemon-isakov.jpg" },
          { nom: "Arsalan Huber", role: "Membre du comité", photo: "assets/comite/arsalan-huber.jpg" },
          { nom: "Serge Devaud", role: "Membre du comité", photo: "assets/comite/serge-devaud.jpg" },
          { nom: "Dan Hafner", role: "Membre du comité" },
          { nom: "Laurent Aubert", role: "Membre du comité" },
        ],
        honor: ["Serge Devaud", "Françoise Tribolet", "Remo Zeraschi"] },
      // Photos fournies par le club (03.12.2026), recadrées et reprises en
      // contraste/saturation. ⚠ `w` et `h` sont les dimensions RÉELLES du
      // fichier : elles partent en attributs sur le <img> pour que le
      // navigateur réserve la place avant le chargement. Sans elles la
      // mosaïque est haute de zéro puis se déplie d'un coup, et la page
      // saute sous le doigt. Les remettre à jour si une photo est remplacée.
      // ⚠ Deux photos montrent des clients : cadrage choisi pour qu'aucun
      // visage ne soit reconnaissable (un enfant et un homme de profil ont
      // été recadrés hors champ). Garder cette contrainte si on en ajoute.
      { type: "restaurant", anchor: "resto", title: "Restaurant du Tennis Lausanne-Sports",
        lead: "Chez Paco & Victor — le club-house et son restaurant vous accueillent au cœur des Plaines-du-Loup, membres comme visiteurs. À deux pas des courts, pour se retrouver avant ou après le jeu.",
        atouts: ["Formule à volonté", "Terrasse", "Idéal pour regarder le sport"],
        // ⚠ L'ORDRE N'EST PAS DÉCORATIF : en colonnes, le navigateur remplit
        // dans l'ordre du document, donc c'est lui qui décide si le bas de la
        // mosaïque est droit ou en escalier. Les hauteurs rendues (à largeur
        // de colonne égale) s'apparient 222+244 / 323+142 / 276+166, soit
        // trois colonnes à 24 px près ; l'ordre d'origine donnait 376/611/422,
        // 235 px d'écart. Déplacer une ligne d'ici, c'est déséquilibrer la
        // mosaïque — refaire l'appariement si on ajoute ou retire une photo.
        photos: [
          { src: "assets/resto/croute.jpg", titre: "Croûte au fromage", w: 490, h: 490 },
          { src: "assets/resto/steak-frites.jpg", titre: "Steak, épinards et frites", w: 287, h: 316 },
          { src: "assets/resto/salle.jpg", titre: "La salle", w: 350, h: 510 },
          { src: "assets/resto/steak-riz.jpg", titre: "Steak, sauce et riz", w: 680, h: 434 },
          { src: "assets/resto/escalope.jpg", titre: "Escalope panée et frites", w: 287, h: 357 },
          { src: "assets/resto/bar.jpg", titre: "Le bar", w: 299, h: 224 },
        ],
        phone: "+41 21 646 13 48",
        // ⚠ 00:00 = minuit de FIN de journée, pas début. `restoOuvert` le lit
        // comme 24:00, sinon mardi paraîtrait fermé dès 07h30.
        horaires: [
          { jours: [1], de: "07:30", a: "20:00" },
          { jours: [2, 3, 4, 5], de: "07:30", a: "00:00" },
          { jours: [6, 0], de: "09:00", a: "19:00" },
        ] },
      { type: "contact", anchor: "contact", band: "pale", title: "Contact & accès",
        lines: ["Lausanne-Sports Tennis", "Stade de la Pontaise", "Route des Plaines-du-Loup 7", "1018 Lausanne"],
        phone: "+41 21 646 13 50", contact: "Club — Contact", hours: "Secrétariat : lun–ven, 9h00–12h00 & 13h00–17h00",
        // ⚠ « Payant » est une étiquette à part et pas un mot au milieu d'une
        // phrase : c'est la seule information de ce bloc qui coûte de l'argent
        // à qui l'ignore, et noyée dans le texte elle se saute.
        acces: [
          { ico: "voiture", t: "En voiture", tag: "Parking payant",
            d: "Autoroute A9, sortie 9 Lausanne-Blécherette. Parking du Stade Olympique de la Pontaise, paiement aux horodateurs." },
          { ico: "bus", t: "En bus",
            d: "Lignes tl 1 et 20, arrêt Stade Olympique." },
          { ico: "velo", t: "À vélo",
            d: "Route des Plaines-du-Loup. Arceaux disponibles devant le stade." },
        ] },
    ],
  },

};

// ===================================================================
//  PAGES DÉTAILLÉES
// ===================================================================
// ⚠⚠ LES ÉQUIPES SONT REPRISES DE L'ANCIEN SITE, SANS ANNÉE. La page d'où
// elles viennent ne dit pas de quelle saison elle parle, alors que les deux
// cartes du carrousel annoncent « Interclubs 2027 ». Les huit équipes
// ci-dessous sont donc celles du dernier état connu, et PAS une inscription
// vérifiée pour 2027 : à confirmer auprès de Dan avant la mise en ligne du
// site. C'est aussi pourquoi le titre de la section ne porte pas d'année —
// écrire « Nos équipes 2027 » affirmerait quelque chose que personne n'a
// vérifié, et une équipe annoncée qui ne joue pas est le genre d'erreur
// qu'un visiteur repère tout de suite.
//
// ⚠ Rien ici ne vient d'une base : même règle que l'agenda, c'est tenu à la
// main et ça ne se met pas à jour tout seul. À relire chaque saison.
//
// ⚠⚠ La liste est SORTIE de DETAILS parce qu'elle est lue à DEUX endroits :
// la grille « Nos équipes » ET le menu « Quelle équipe ? » du formulaire plus
// bas. Recopiée, elle aurait dérivé au premier changement — et c'est le menu
// du formulaire qui serait resté en arrière, donc l'endroit où personne ne
// regarde. Une liste, deux lectrices (même principe que les compteurs des
// pastilles de filtre, calculés et non écrits à la main).
const IC_EQUIPES = [
  { cle: "messieurs", nom: "Messieurs", equipes: [
    { court: "LNB", ligue: "Ligue Nationale B", cat: "Actifs" },
    { court: "LNC", ligue: "Ligue Nationale C", cat: "Actifs" },
    { court: "1L", ligue: "1ʳᵉ ligue", cat: "Actifs" },
    { court: "2L", ligue: "2ᵉ ligue", cat: "Actifs" },
    { court: "3L", ligue: "3ᵉ ligue", cat: "Actifs" },
  ]},
  { cle: "dames", nom: "Dames", equipes: [
    { court: "LNB", ligue: "Ligue Nationale B", cat: "Actifs" },
    { court: "1L", ligue: "1ʳᵉ ligue", cat: "+30" },
    { court: "2L", ligue: "2ᵉ ligue", cat: "Actifs" },
  ]},
];

const DETAILS = {
  "devenir-membre": {
    world: "club", title: "Devenir membre", subtitle: "Rejoignez le Lausanne-Sports Tennis aux Plaines-du-Loup",
    hero: "assets/club/devenir-hero.jpg",
    sections: [
      { type: "rich", title: "Jouez toute l'année", body: [
        "En devenant membre du Lausanne-Sports Tennis, vous jouez librement sur les courts extérieurs tout l'été et profitez de conditions avantageuses sur les courts couverts en hiver.",
        "L'adhésion vous ouvre la réservation en ligne, le club-house et le restaurant, au cœur des Plaines-du-Loup.",
      ]},
      // ⚠ La condition d'âge sort du libellé et devient un sous-titre, comme
      // dans les étapes du parcours de l'académie : « Étudiants, apprentis »
      // puis « 25 ans max ». Aucun montant ni aucune condition n'a changé.
      { type: "pricing", title: "Tarifs d'adhésion — Cotisations", items: [
        { nom: "Actifs", prix: "420.00" },
        { nom: "Couples", prix: "700.00" },
        { nom: "Familles", prix: "800.00" },
        { nom: "Étudiants, apprentis", detail: "25 ans max", prix: "270.00" },
        { nom: "Juniors", detail: "jusqu'à 18 ans", prix: "150.00" },
        { nom: "Enfants", detail: "jusqu'à 12 ans", prix: "90.00" },
        { nom: "Membres passifs", prix: "60.00" },
      ], note: "Cotisation annuelle. Choisissez la vôtre ci-dessus : elle accompagnera votre demande. Celle-ci ne vaut pas paiement — le secrétariat vous recontacte pour finaliser." },
      { type: "memberform", title: "Demande d'adhésion",
        lead: "Remplissez le formulaire, le secrétariat revient vers vous pour finaliser votre adhésion." },
    ],
  },

  // Les équipes elles-mêmes sont dans IC_EQUIPES, plus haut (avec les mises
  // en garde qui vont avec) : la grille et le formulaire les lisent toutes
  // les deux.
  interclubs: {
    world: "club", title: "Interclubs",
    subtitle: "Nos équipes aux SwissTennis Rado Interclubs, des actifs de Ligue Nationale à la 3ᵉ ligue",
    hero: "assets/club/interclubs.jpg",
    sections: [
      { type: "rich", title: "Jouer pour le club", body: [
        "Chaque saison, le Lausanne-Sports Tennis engage plusieurs équipes aux SwissTennis Rado Interclubs — la compétition par équipes la plus suivie de Suisse.",
        "De la Ligue Nationale B à la 3ᵉ ligue, nos couleurs sont défendues à tous les niveaux, chez les messieurs comme chez les dames. On y joue le week-end, en équipe, et on y vient autant pour le match que pour ce qui se passe autour.",
      ], link: { label: "Tous les résultats sur swisstennis.ch", href: "https://www.swisstennis.ch" } },

      { type: "equipes", anchor: "equipes", title: "Nos équipes",
        sub: "Filtrez par catégorie. Les ligues vont de la Ligue Nationale B (le plus haut niveau où le club est engagé) à la 3ᵉ ligue.",
        groupes: IC_EQUIPES,
        note: "Équipes du dernier état connu — l'inscription de la saison à venir est à confirmer auprès du secrétariat.",
        link: { label: "Rejoindre une équipe", scroll: "ic-form" } },

      // ⚠ Cette section ne dit RIEN des équipes juniors engagées, et c'est
      // volontaire : l'ancien site n'en listait aucune. Elle existe parce que
      // le carrousel de l'accueil porte une carte « Interclubs juniors 2027 »
      // qui mène ici — sans elle, on cliquerait « juniors » pour arriver sur
      // une page qui ne parle que des actifs. Dès que Dan donne les équipes,
      // elles rejoignent la section « Nos équipes » dans un troisième groupe
      // (`cle: "juniors"`), et ce bloc redevient du texte d'introduction.
      { type: "split", title: "Interclubs juniors", photo: "assets/club/interclubs-juniors.jpg", body: [
        "Les interclubs juniors font jouer les plus jeunes dans le même cadre que les actifs : des rencontres par équipes, le week-end, contre les clubs de la région.",
        "Les équipes engagées pour la saison à venir seront annoncées ici. Pour savoir si votre enfant peut en être, écrivez au secrétariat.",
      ], link: { label: "Demander pour mon enfant", scroll: "ic-form" } },

      { type: "icform", title: "Rejoindre une équipe",
        lead: "Dites-nous votre niveau et l'équipe qui vous intéresse : le responsable des interclubs vous recontacte. Jouer les interclubs suppose d'être membre du club et de posséder une licence Swiss Tennis — si ce n'est pas encore le cas, dites-le, on vous explique la marche à suivre." },
    ],
  },
};

// ===================================================================
//  RENDU
// ===================================================================
const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ⚠ `.btn-cta` et non `.wsec-link` — c'est le bouton de la marque : pilule
// blanche, disque vert qui s'étale au survol, flèche en diagonale. Le site de
// l'académie a fait le même remplacement et a laissé la raison dans sa
// feuille : `.wsec-link` est « italique, capitales et gros souligné mint, qui
// jure à cet endroit et n'invite pas au clic ».
// ⚠⚠ Et sur un `<button>` c'était pire que décrit : un bouton nu hérite du
// style d'interface du projet (pilule bleue, rayon 10) et `.wsec-link` posait
// l'italique et les capitales PAR-DESSUS. D'où le bâtard bleu de la section
// « Votre club, toute l'année ».
function linkHTML(link) {
  if (!link) return "";
  if (link.action === "login")
    return `<button type="button" class="btn-cta" data-login>${esc(link.label)}</button>`;
  if (link.contact)
    return `<button class="btn-cta" data-contact="${esc(link.contact)}">${esc(link.label)}</button>`;
  if (link.scroll)
    return `<button class="btn-cta" data-scroll="${esc(link.scroll)}">${esc(link.label)}</button>`;
  // ⚠ `goto` et `contact` ne sont PAS interchangeables, et c'est le piège de
  // ce fichier. `data-contact` appelle openContact(), qui fait défiler vers
  // `#contact` — une section de la PAGE D'ACCUEIL. Sur une page détaillée
  // (« Devenir membre », « Interclubs ») cette section n'existe pas : le
  // bouton ne fait alors strictement rien, sans erreur ni message. `goto`
  // redessine l'accueil PUIS descend, donc il marche depuis les deux.
  // Depuis une page détaillée, utiliser goto. Depuis l'accueil, contact.
  // Et pour descendre vers une section de la MÊME page détaillée (le
  // formulaire des interclubs), ni l'un ni l'autre : `scroll`, qui ne
  // redessine rien.
  if (link.goto)
    return `<button class="btn-cta" data-goto="${esc(link.goto.world)}" data-anchor="${esc(link.goto.anchor)}">${esc(link.label)}</button>`;
  const ext = link.href.startsWith("http");
  return `<a class="btn-cta" href="${esc(link.href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(link.label)}</a>`;
}

// Icônes de la frise « Notre histoire ».
// Dessinées à la main, toutes au même trait (1.6, bouts et angles ronds, sur
// une grille de 24) pour qu'elles forment une famille : une icône empruntée
// ailleurs se verrait tout de suite. Elles héritent de currentColor, donc la
// pastille active les recolore sans règle supplémentaire.
// ⚠ Jamais d'emoji ici : le rendu change d'un système à l'autre et la ligne
// perdrait son unité au premier Windows venu.
// Les trois façons de venir au club. Même grille 24, même épaisseur et même
// jeu de bouts arrondis que ICO_HIST : trois familles de dessin dans une même
// page se voient tout de suite, même sans savoir dire pourquoi.
const ICO_ACCES = (() => {
  const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  return {
    voiture: svg(`<path d="M4.5 16.5v2.1a.9.9 0 0 1-.9.9H2.9a.9.9 0 0 1-.9-.9v-2.1"/>
      <path d="M22 16.5v2.1a.9.9 0 0 1-.9.9h-.7a.9.9 0 0 1-.9-.9v-2.1"/>
      <path d="M2 16.5v-3.1l2-4.7A2 2 0 0 1 5.8 7.5h12.4a2 2 0 0 1 1.8 1.2l2 4.7v3.1z"/>
      <path d="M4 13.4h16"/><circle cx="6.8" cy="15.6" r=".9"/><circle cx="17.2" cy="15.6" r=".9"/>`),
    bus: svg(`<rect x="3.5" y="3.5" width="17" height="13.5" rx="2.2"/>
      <path d="M3.5 11h17"/><path d="M8 3.5v7.5"/><path d="M16 3.5v7.5"/>
      <circle cx="7.6" cy="14.2" r=".9"/><circle cx="16.4" cy="14.2" r=".9"/>
      <path d="M6.5 17v2.2"/><path d="M17.5 17v2.2"/>`),
    velo: svg(`<circle cx="5.6" cy="16.4" r="3.6"/><circle cx="18.4" cy="16.4" r="3.6"/>
      <path d="M8.6 16.4h4.1l3.1-7.2"/><path d="M9.6 9.2h4.6"/>
      <path d="M12.7 16.4 9.6 9.2"/><path d="M15.2 9.2h2.6"/>`),
  };
})();

const ICO_HIST = (() => {
  const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  return {
    // Raquette : tamis, cordage en croix DANS le tamis, manche dans l'axe.
    // ⚠ La première version ne se lisait pas à 38 px : deux cordes
    // horizontales décalées, pas de croix centrée, et un manche qui partait
    // de côté — on y voyait une sucette griffonnée. Les cordes vont
    // maintenant d'un bord à l'autre du tamis et le manche prolonge l'axe.
    raquette: svg(`<ellipse cx="9.7" cy="8.8" rx="6.3" ry="7.3"/>
      <path d="M9.7 1.5v14.6M3.4 8.8h12.6"/>
      <path d="m13.6 14.6 5.2 5.9"/><path d="m16.1 17.4-1.7 1.5"/>`),
    // Court vu du ciel : lignes de fond, couloirs, filet au milieu.
    court: svg(`<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M12 5v14"/>
      <path d="M6.5 5v14M17.5 5v14"/><path d="M6.5 12h11"/>`),
    // Balise : le déménagement à la Pontaise.
    balise: svg(`<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>`),
    // Trophée : coupe, anses, pied.
    trophee: svg(`<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5.5A2.5 2.5 0 0 0 8 10"/>
      <path d="M16 5.5h2.5A2.5 2.5 0 0 1 16 10"/><path d="M12 13v3.5"/><path d="M9 20h6"/>
      <path d="M10 16.5h4L15 20H9z"/>`),
    // Club-house : toit, façade, porte.
    maison: svg(`<path d="M4 10.5 12 4l8 6.5"/><path d="M5.8 9.8V20h12.4V9.8"/>
      <path d="M10 20v-5.2h4V20"/>`),
    // Bulle d'hiver : la coque gonflée posée sur le court.
    bulle: svg(`<path d="M3 17a9 9 0 0 1 18 0"/><path d="M2 17h20"/>
      <path d="M9 17a3.2 6 0 0 1 6 0"/><path d="M12 20.5v-1.6"/>`),
    // Halle couverte : toiture franche, deux courts dessous.
    halle: svg(`<path d="M3 10 12 4.5 21 10"/><path d="M4.5 9.4V19.5h15V9.4"/>
      <path d="M12 12.5v7"/><path d="M8 12.5v7M16 12.5v7"/>`),
  };
})();

// Couverts, au même trait que les icônes de la frise (1.6, bouts ronds, 24).
const ICO_RESTO = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
  stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M6 2.5v7a2.5 2.5 0 0 0 5 0v-7"/><path d="M8.5 2.5v7"/><path d="M8.5 12v9.5"/>
  <path d="M18 2.5c-1.6 1.2-2.4 3.2-2.4 5.6 0 1.7.8 2.9 2.4 3.3v10.1"/></svg>`;

// Réservation en ligne : un téléphone et une coche. Même grille 24, même
// épaisseur 1.6 et mêmes bouts arrondis que ICO_HIST, ICO_ACCES et ICO_RESTO.
const ICO_RESA = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
  stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="6.3" y="2.5" width="11.4" height="19" rx="2.4"/><path d="M10.4 5.2h3.2"/>
  <path d="M9.1 13.1l2.2 2.2 4.4-4.5"/></svg>`;

// Ouvert ou fermé, maintenant. Rend aussi la phrase à afficher.
// ⚠ « 00:00 » est minuit de FIN de journée : lu tel quel (0 minute), mardi
// serait « fermé » dès 07h30. On le traite donc comme 24:00.
// ⚠ Pas de passage après minuit : aucun créneau ne déborde sur le lendemain
// (le plus tardif ferme à minuit pile). Si cela changeait, il faudrait aussi
// regarder le créneau de la veille.
function restoOuvert(horaires, maintenant) {
  const n = maintenant || new Date();
  const j = n.getDay(), min = n.getHours() * 60 + n.getMinutes();
  const enMin = (t) => { const [h, m] = t.split(":").map(Number); return (h === 0 && m === 0) ? 1440 : h * 60 + m; };
  const duJour = horaires.find((h) => h.jours.includes(j));
  const fmt = (t) => (t === "00:00" ? "minuit" : t.replace(":", "h"));
  if (duJour) {
    const d = enMin(duJour.de), f = enMin(duJour.a);
    if (min >= d && min < f) return { ouvert: true, texte: `Ouvert — ferme à ${fmt(duJour.a)}` };
    if (min < d) return { ouvert: false, texte: `Fermé — ouvre à ${fmt(duJour.de)}` };
  }
  // Fermé pour aujourd'hui : on cherche le prochain jour qui ouvre.
  const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  for (let k = 1; k <= 7; k++) {
    const jj = (j + k) % 7;
    const h = horaires.find((x) => x.jours.includes(jj));
    if (h) return { ouvert: false, texte: `Fermé — ouvre ${k === 1 ? "demain" : JOURS[jj]} à ${fmt(h.de)}` };
  }
  return { ouvert: false, texte: "Fermé" };
}

// ⚠ `band` ne change RIEN au contenu : il pose une classe, et la section
// passe en pleine largeur sur un fond teinté. C'est du rythme, pas de la
// décoration — la page alignait neuf sections blanches sur fond blanc, toutes
// de la même forme (un titre, une grille de cartes), et c'est précisément ce
// qui la faisait paraître interminable. Alterner donne au regard un repère
// tous les deux écrans. ⚠ Ne pas en mettre partout : une bande sur deux cesse
// d'être un repère et redevient une rayure.
function sectionWrap(sec) {
  let html = sectionHTML(sec);
  if (sec.anchor) html = html.replace("<section ", `<section data-anchor="${sec.anchor}" `);
  if (sec.band) html = html.replace(/<section\b([^>]*)\bclass="/, `<section$1class="band-${sec.band} `);
  return html;
}

function sectionHTML(sec) {
  switch (sec.type) {
    case "split":
      return `<section class="split${sec.video ? " split-hasvideo" : ""}">
        ${sec.video
          ? `<div class="split-media split-video"><iframe src="https://www.youtube.com/embed/${esc(sec.video)}" title="${esc(sec.title)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`
          : `<div class="split-media" style="background-image:url('${sec.photo}')"></div>`}
        <div class="split-body"><h2>${esc(sec.title)}</h2>
          ${sec.body.map((p) => `<p>${esc(p)}</p>`).join("")}${linkHTML(sec.link)}</div>
      </section>`;

    // ⚠ Le visuel de la carte vit sur `.feature-in`, PAS sur `.feature`.
    // La révélation au défilement pose sur `.feature` un `transition-delay`
    // échelonné (0, 40, 80, 120 ms) pour que les cartes entrent l'une après
    // l'autre — et un transition-delay vaut pour TOUTES les transitions de
    // l'élément, pour toujours. Posé sur `.feature`, le survol de la 4ᵉ carte
    // aurait attendu 120 ms quand la 1ʳᵉ partait aussitôt. `transition-delay`
    // ne s'hérite pas : l'enfant est libre, et les deux mouvements cohabitent.
    case "features": {
      const ICOS = { court: ICO_HIST.court, bulle: ICO_HIST.bulle, resto: ICO_RESTO, resa: ICO_RESA };
      const carte = (it) => {
        const dedans = `<span class="feature-in">
          <span class="feature-ico" aria-hidden="true">${ICOS[it.ico] || ""}</span>
          <span class="feature-h">${esc(it.t)}</span>
          <span class="feature-d">${esc(it.d)}</span>
          ${it.cta ? `<span class="feature-cta">${esc(it.cta)}<i aria-hidden="true">↗</i></span>` : ""}
        </span>`;
        // ⚠ `data-scroll` vise une CLASSE et non une ancre (voir le
        // gestionnaire de clics) : « resto2 » est la classe de la section du
        // restaurant. Passer par data-goto redessinerait tout le monde pour un
        // simple défilement.
        const quoi = it.plan ? ` data-plan="${esc(it.plan)}"`
          : it.scroll ? ` data-scroll="${esc(it.scroll)}"`
          : it.login ? " data-login" : "";
        return quoi
          ? `<button type="button" class="feature feature-lien"${quoi}>${dedans}</button>`
          : `<div class="feature">${dedans}</div>`;
      };
      return `<section class="wsec">${sec.title ? `<h2>${esc(sec.title)}</h2>` : ""}
        <div class="feature-grid">${sec.items.map(carte).join("")}</div>
        ${linkHTML(sec.link)}</section>`;
    }

    case "cards":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div class="card-grid">${sec.items.map((o) =>
          `<a class="pcard" href="${esc(o.href)}">
            <div class="pcard-media" style="background-image:url('${o.photo}')"></div>
            <div class="pcard-body"><div class="offer-top"><h3>${esc(o.name)}</h3>
              ${o.meta ? `<span class="offer-meta">${esc(o.meta)}</span>` : ""}</div>
              <p>${esc(o.detail)}</p><span class="pcard-more">En savoir plus →</span></div>
          </a>`).join("")}</div></section>`;

    case "offers":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div class="offer-grid">${sec.items.map((o) =>
          `<div class="offer"><div class="offer-top"><h3>${esc(o.name)}</h3>
            ${o.meta ? `<span class="offer-meta">${esc(o.meta)}</span>` : ""}</div>
            <p>${esc(o.detail)}</p></div>`).join("")}</div>
        ${sec.note ? `<p class="wsec-note">${esc(sec.note)}</p>` : ""}</section>`;

    case "timeline": {
      // Frise du siècle : les pastilles sont posées à leur VRAIE place sur
      // l'axe 1911 → 2004. L'écart de 28 ans entre la fondation et 1939 se
      // voit donc, là où une liste le gommait. C'est tout l'intérêt d'une
      // frise : sans positions proportionnelles, ce n'est qu'une liste
      // couchée. Les repères de décennie (.hist-tick) sont ce qui dit au
      // lecteur que l'espacement veut dire quelque chose.
      const ans = sec.items.map((i) => i.an);
      const A = Math.min(...ans), B = Math.max(...sec.items.map((i) => i.fin || i.an));
      const pos = (an) => ((an - A) / (B - A)) * 100;

      const ticks = [];
      for (let d = Math.ceil(A / 10) * 10; d <= B; d += 10)
        ticks.push(`<i class="hist-tick" style="left:${pos(d).toFixed(3)}%"></i>`);

      const eres = sec.items.filter((i) => i.fin).map((i) =>
        `<span class="hist-ere" style="left:${pos(i.an).toFixed(3)}%;width:${(pos(i.fin) - pos(i.an)).toFixed(3)}%">
           <b>${esc(i.ere || i.titre)}</b></span>`).join("");

      // Les marqueurs sont des points NUS. Sept icônes de 22 px alignées sur un
      // rail bleu ne se lisent pas : elles se valent toutes et font du bruit.
      // L'icône n'apparaît qu'UNE fois, grande, à côté du millésime géant — là
      // elle a un travail.
      const noeuds = sec.items.map((i, n) =>
        `<button type="button" class="hist-node" role="tab" id="hist-t${n}"
                 aria-controls="hist-p${n}" aria-selected="${n === 0}" tabindex="${n === 0 ? 0 : -1}"
                 style="left:${pos(i.an).toFixed(3)}%">
           <span class="hist-dot"></span>
           <span class="hist-y">${esc(i.label)}</span>
         </button>`).join("");

      // ⚠ « 1965–1980 » fait neuf signes là où « 1911 » en fait quatre : au même
      // corps il déborderait la colonne. La classe `long` le ramène, plutôt que
      // de régler tout le monde sur le plus long (ce qui raboterait le moment).
      const panneaux = sec.items.map((i, n) =>
        `<div class="hist-panel" role="tabpanel" id="hist-p${n}" aria-labelledby="hist-t${n}"
              ${n === 0 ? "" : "hidden"}>
           <span class="hist-an${i.label.length > 6 ? " long" : ""}" aria-hidden="true">${esc(i.label)}</span>
           <div class="hist-txt">
             <span class="hist-ico">${ICO_HIST[i.icone] || ""}</span>
             <h3>${esc(i.titre)}</h3>
             <p>${esc(i.texte)}</p>
           </div>
         </div>`).join("");

      // Pas de data-anchor ici : sectionWrap le pose déjà à partir de sec.anchor,
      // et un second attribut du même nom est ignoré par le navigateur sans un mot.
      return `<section class="wsec hist">
        <div class="hist-in">
          <div class="hist-head">
            <h2>${esc(sec.title)}</h2>
            ${sec.sub ? `<p class="hist-sub">${esc(sec.sub)}</p>` : ""}
          </div>
          <div class="hist-panels">${panneaux}</div>
          <div class="hist-scroll">
            <div class="hist-rail">
              <div class="hist-track">
                <i class="hist-axis"></i>
                <i class="hist-fill" style="width:0%"></i>
                ${ticks.join("")}${eres}
                <div class="hist-nodes" role="tablist" aria-label="${esc(sec.title)}">${noeuds}</div>
              </div>
            </div>
          </div>
          ${sec.note ? `<p class="hist-note">${esc(sec.note)}</p>` : ""}
        </div></section>`;
    }

    // Portraits du comité, sur le modèle des cartes de coachs de l'académie :
    // on réemploie `.coach-grid` / `.coach` / `.coach-photo`, déjà dans cette
    // feuille, plutôt que de fabriquer un second vocabulaire pour la même chose.
    case "committee": {
      // Initiales pour une case sans portrait. Le nom de famille peut être
      // composé (« De Palma ») : on prend la première lettre du premier et du
      // dernier mot, jamais les deux premières lettres du prénom.
      const initiales = (n) => {
        const m = n.trim().split(/\s+/);
        return ((m[0]?.[0] || "") + (m.length > 1 ? m[m.length - 1][0] : "")).toUpperCase();
      };
      // ⚠ La carte est celle de `/nos-coachs` sur teamlausanne.ch, portée telle
      // quelle : `.cch-carte` (rayon 32, corps gris), pastille de fonction
      // blanche en haut, nom en Acumin capitales, portrait en bas sur toute la
      // largeur. Au survol la carte se soulève de 4 px, le portrait grossit de
      // 4 % et la pastille passe au vert — « les deux bouts de la carte
      // réagissent ensemble ».
      //
      // ⚠ Ce qu'on NE porte PAS : le bouton « En savoir plus » et sa fiche. Le
      // comité n'a pas de biographies ; un bouton qui n'ouvre rien serait un
      // mensonge. C'est la pastille de fonction qui porte la réaction au
      // survol, exactement comme sur l'original où les deux s'allument.
      // Corollaire : pas de `cursor:pointer` non plus — la carte ne clique pas.
      // ⚠ `data-auto="0"` : le carrousel ne part JAMAIS tout seul. C'est le
      // réglage de celui des coachs sur teamlausanne.ch, et la raison y vaut
      // ici aussi — un mouvement qu'on n'a pas demandé, sur une page qu'on
      // parcourt, gêne la lecture. Les flèches et le doigt suffisent.
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        ${sec.sub ? `<p class="wsec-sub">${esc(sec.sub)}</p>` : ""}
        <div class="cch-carrousel" data-carrousel data-auto="0">
          <button type="button" class="carr-nav carr-prec" data-carr="-1"
                  aria-label="Membres précédents" hidden></button>
          <button type="button" class="carr-nav carr-suiv" data-carr="1"
                  aria-label="Membres suivants" hidden></button>
          <div class="cch-piste" data-piste tabindex="0" role="group"
               aria-label="${esc(sec.title)}, liste défilante">${sec.members.map((m) => {
          // ⚠⚠ Les six portraits sont NORMALISÉS (21.12.2026) : 772×680 — le
          // cadre 386/340 de `.cch-photo` en double résolution — fond blanc pur,
          // tête (haut des cheveux au menton) à 62 % de la hauteur, haut des
          // cheveux à 10 %. C'est ce qui les fait lire comme une seule série :
          // avant, Bertrand était en 1024×683 avec une tête deux fois plus
          // petite et Arsalan en 1066×1600, et chacun ressortait à une échelle
          // différente du `object-fit:cover`. Un portrait ajouté plus tard doit
          // être recadré aux mêmes mesures, sinon il se verra aussitôt.
          // ⚠ `pos` reste disponible pour un portrait hors norme, mais plus
          // aucun ne s'en sert : Arsalan portait `50% 13%`, son recadrage l'a
          // rendu inutile. Même idée que `portraitPos` dans site/contenu.js.
          // Ne pas le remettre pour rattraper un cadrage : c'est le FICHIER
          // qu'il faut reprendre.
          const visuel = m.photo
            ? `<img src="${m.photo}" alt="${esc(m.nom)}" loading="lazy"${m.pos ? ` style="object-position:${m.pos}"` : ""} />`
            : `<span class="cch-vide" aria-hidden="true">${esc(initiales(m.nom))}</span>`;
          return `<article class="cch-carte">
            <div class="cch-txt">
              <span class="cch-role">${esc(m.role)}</span>
              <div><h3 class="cch-nom">${esc(m.nom)}</h3>
                ${m.photo ? "" : `<p class="cch-attente">Portrait à venir</p>`}</div>
            </div>
            <div class="cch-photo">${visuel}</div>
          </article>`;
        }).join("")}</div>
        </div>
        ${sec.honor ? `<p class="wsec-note">Membres d'honneur : ${sec.honor.map(esc).join(" · ")}</p>` : ""}</section>`;
    }

    // ⚠ LA CARTE EST VISIBLE D'EMBLÉE (07.12.2026). Elle se cachait derrière
    // un bouton « Afficher le plan » pour ne contacter OpenStreetMap que sur
    // demande — mais personne ne clique sur un rectangle bleu pour savoir où
    // est un club de tennis : la carte paraissait simplement cassée.
    // ⚠ `loading="lazy"` garde l'essentiel de cette prudence : rien n'est
    // demandé à OpenStreetMap tant qu'on n'est pas descendu jusqu'ici, donc
    // pas un octet pour qui ne lit que le haut de la page. Ne pas le retirer.
    // ⚠ `referrerpolicy="no-referrer"` : sans lui, chaque chargement dirait à
    // OpenStreetMap depuis quelle page il est appelé.
    // ⚠ Coordonnées relevées sur Nominatim pour « Route des Plaines-du-Loup 7,
    // 1018 Lausanne » — ne pas les deviner, une carte fausse de 300 m envoie
    // les gens au mauvais bout du stade.
    case "contact": {
      const LAT = "46.5336098", LON = "6.6258560";
      const bbox = "6.61986,46.5311,6.63186,46.5361";
      const osm = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${LAT},${LON}`;
      const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LON}`;
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div class="contact-grid">
          <div class="contact-card"><p>${sec.lines.map(esc).join("<br>")}</p>
            <p><a href="tel:${esc(sec.phone.replace(/\s/g, ""))}">${esc(sec.phone)}</a></p>
            ${sec.hours ? `<p class="muted">${esc(sec.hours)}</p>` : ""}
            <button class="btn-cta" data-contact="${esc(sec.contact || sec.title)}">Nous écrire</button></div>
          <div class="acces">
            <iframe class="acces-cadre" src="${esc(osm)}" loading="lazy"
              title="Plan d'accès au Lausanne-Sports Tennis"
              referrerpolicy="no-referrer"></iframe>
            <a class="btn-cta acces-itineraire" href="${esc(itineraire)}" target="_blank" rel="noopener">Itinéraire</a>
          </div>
        </div>
        ${(sec.acces || []).length ? `<ul class="acces-modes">${sec.acces.map((m) => `
          <li class="acces-mode">
            <span class="acces-mode-ico" aria-hidden="true">${ICO_ACCES[m.ico] || ""}</span>
            <h3>${esc(m.t)}${m.tag ? ` <span class="acces-tag">${esc(m.tag)}</span>` : ""}</h3>
            <p>${esc(m.d)}</p>
          </li>`).join("")}</ul>` : ""}
        </section>`;
    }

    case "rich":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div class="rich">${sec.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        ${sec.note ? `<p class="wsec-note">${esc(sec.note)}</p>` : ""}${linkHTML(sec.link)}</section>`;

    case "podium":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div class="podium">${sec.items.map(([n, w], i) =>
          `<div class="pod pod-${i + 1}"><div class="pod-rank">${esc(String(w))}</div>
            <b>${esc(n)}</b><span>victoires</span></div>`).join("")}</div>
        ${linkHTML(sec.link)}</section>`;

    case "ranking":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <table class="ranking"><thead><tr>${sec.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
        <tbody>${sec.rows.map((row) => `<tr>${row.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>
        ${sec.note ? `<p class="wsec-note">${esc(sec.note)}</p>` : ""}</section>`;

    case "sponsors":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div class="sponsor-wall">${sec.items.map((n) =>
          `<div class="sponsor">${esc(n)}</div>`).join("")}</div></section>`;

    case "carousel": {
      const pill = (o) => {
        const inner = `${esc(o.name)}<span class="ccard-arrow" aria-hidden="true">↗</span>`;
        if (o.plan) return `<button class="ccard-pill" data-plan="${esc(o.photo)}">${inner}</button>`;
        if (o.login) return `<button class="ccard-pill" data-login>${inner}</button>`;
        if (o.goto) return `<button class="ccard-pill" data-goto="${esc(o.goto.world)}" data-anchor="${esc(o.goto.anchor)}">${inner}</button>`;
        if (!o.href) return `<span class="ccard-pill ccard-pill-static">${inner}</span>`;
        const ext = o.href.startsWith("http");
        const tgt = ext ? ' target="_blank" rel="noopener"' : "";
        return `<a class="ccard-pill" href="${esc(o.href)}"${tgt}>${inner}</a>`;
      };
      return `<section class="wsec carousel-sec">
        <div class="carousel-head">
          ${sec.eyebrow ? `<span class="eyebrow">${esc(sec.eyebrow)}</span>` : ""}
          <h2>${esc(sec.title)}</h2>
          ${sec.sub ? `<p class="carousel-sub">${esc(sec.sub)}</p>` : ""}
        </div>
        <div class="carousel">${sec.items.map((o) =>
          `<article class="ccard"><div class="ccard-media${o.plan ? " ccard-media-plan" : ""}" style="background-image:url('${o.photo}')"></div>
            ${pill(o)}</article>`).join("")}</div></section>`;
    }

    // Les équipes d'interclubs, groupées par catégorie, avec un filtre.
    //
    // ⚠ Le filtre montre et cache des GROUPES entiers, pas des cartes une à
    // une : cacher des cartes laisserait le titre « Dames » posé au-dessus
    // d'une grille vide. C'est aussi pourquoi `hidden` est mis sur
    // `.ic-groupe` et non sur `.ic-eq`.
    //
    // ⚠ Les cartes ne sont PAS des liens. SwissTennis n'expose pas d'adresse
    // par équipe qu'on puisse écrire ici à la main sans se tromper, et une
    // carte qui a l'air cliquable mais renvoie huit fois vers la même page
    // d'accueil est pire qu'une carte qui ne l'est pas. Le lien vers les
    // résultats est donc UNIQUE, en haut de page.
    //
    // ⚠ Les compteurs du filtre sont calculés, jamais écrits à la main :
    // ajouter une équipe et oublier le chiffre donnerait « Messieurs (5) »
    // au-dessus de six cartes.
    case "equipes": {
      const total = sec.groupes.reduce((n, g) => n + g.equipes.length, 0);
      const pastille = (cle, nom, n, actif) =>
        `<button type="button" class="ic-filtre" data-ic="${esc(cle)}" aria-pressed="${actif}">`
        + `${esc(nom)}<span class="ic-filtre-n">${n}</span></button>`;
      return `<section class="wsec ic-sec"${sec.anchor ? ` data-anchor="${esc(sec.anchor)}"` : ""}>
        <h2>${esc(sec.title)}</h2>
        ${sec.sub ? `<p class="wsec-sub">${esc(sec.sub)}</p>` : ""}
        <div class="ic-filtres" role="group" aria-label="Filtrer les équipes">
          ${pastille("tout", "Toutes", total, true)}
          ${sec.groupes.map((g) => pastille(g.cle, g.nom, g.equipes.length, false)).join("")}
        </div>
        <div class="ic-groupes">${sec.groupes.map((g) =>
          `<div class="ic-groupe" data-grp="${esc(g.cle)}">
            <h3 class="ic-groupe-h">${esc(g.nom)}</h3>
            <div class="ic-grid">${g.equipes.map((e) =>
              `<article class="ic-eq">
                <span class="ic-eq-court">${esc(e.court)}</span>
                <span class="ic-eq-ligue">${esc(e.ligue)}</span>
                <span class="ic-eq-cat">${esc(e.cat)}</span>
              </article>`).join("")}</div>
          </div>`).join("")}</div>
        ${sec.note ? `<p class="wsec-note">${esc(sec.note)}</p>` : ""}
        ${linkHTML(sec.link)}</section>`;
    }

    // Demande pour rejoindre une équipe d'interclubs. Même squelette que les
    // trois autres formulaires du site (.cform / .cf-row / .cf-field) : ce
    // n'est pas le moment d'inventer un quatrième habillage de champ.
    //
    // ⚠ La classe `ic-form` n'est pas décorative : c'est la CIBLE des deux
    // boutons « Rejoindre une équipe » et « Demander pour mon enfant », qui
    // passent par `data-scroll` (lequel vise une classe, pas une ancre).
    // La renommer sans toucher aux deux `scroll:` plus haut rendrait les
    // boutons muets — sans erreur ni message, comme `data-contact` sur une
    // page détaillée.
    //
    // ⚠⚠ Le menu des équipes est construit depuis IC_EQUIPES, la même liste
    // que la grille : une équipe retirée là-haut disparaît des deux côtés le
    // jour même. Ne jamais le recopier à la main — on se retrouverait à
    // proposer d'intégrer une équipe qui n'existe plus.
    case "icform": {
      const opt = (v) => `<option>${esc(v)}</option>`;
      return `<section class="wsec ic-form">
        <h2>${esc(sec.title)}</h2>
        ${sec.lead ? `<p class="muted" style="max-width:680px;margin:-6px 0 22px">${esc(sec.lead)}</p>` : ""}
        <form id="ic-form" class="cform" style="max-width:720px">
          <div class="cf-row">
            <label class="cf-field"><span>Prénom</span><input type="text" id="ic-first" autocomplete="given-name" required /></label>
            <label class="cf-field"><span>Nom</span><input type="text" id="ic-last" autocomplete="family-name" required /></label>
          </div>
          <div class="cf-row">
            <label class="cf-field"><span>Email</span><input type="email" id="ic-email" autocomplete="email" required /></label>
            <label class="cf-field"><span>Téléphone</span><input type="tel" id="ic-phone" autocomplete="tel" required /></label>
          </div>
          <div class="cf-row">
            <!-- Le classement est la première chose que demande un capitaine :
                 il est à côté de l'équipe visée, pas noyé dans le message. -->
            <label class="cf-field"><span>Classement Swiss Tennis</span>
              <input type="text" id="ic-rank" placeholder="ex. R6, R3, N4 — ou sans classement" /></label>
            <label class="cf-field"><span>Équipe qui vous intéresse</span>
              <select id="ic-team">
                ${opt("Je ne sais pas encore — conseillez-moi")}
                ${IC_EQUIPES.map((g) => `<optgroup label="${esc(g.nom)}">${g.equipes.map((e) =>
                  opt(`${g.nom} — ${e.ligue}${e.cat && e.cat !== "Actifs" ? ` (${e.cat})` : ""}`)).join("")}</optgroup>`).join("")}
                ${opt("Interclubs juniors")}
              </select></label>
          </div>
          <label class="cf-field"><span>Êtes-vous déjà membre du club ?</span>
            <select id="ic-member">
              ${opt("Oui, je suis membre")}
              ${opt("Non, pas encore")}
              ${opt("Mon adhésion est en cours")}
            </select></label>
          <!-- ⚠ Le maxlength n'est pas de la décoration : la policy
               cm_insert de contact_messages refuse un message de plus de
               4 000 caractères, et le refus arriverait APRÈS l'envoi, sous la
               forme d'un « new row violates row-level security policy » que
               personne ne peut interpréter. Le navigateur arrête la saisie
               bien avant (les lignes d'en-tête ajoutées à l'envoi — équipe,
               classement, téléphone — comptent aussi dans le total). -->
          <label class="cf-field"><span>Votre parcours, vos disponibilités, vos questions</span>
            <textarea id="ic-message" rows="4" maxlength="3000" placeholder="Club précédent, dernières saisons jouées, week-ends où vous n'êtes pas là…"></textarea></label>
          <button type="submit" id="ic-btn">Envoyer ma demande</button>
          <p id="ic-error" class="error" hidden></p>
        </form>
        <div id="ic-done" class="hidden" style="max-width:720px;background:var(--accent-soft);border-radius:16px;padding:24px;text-align:center">
          <p style="font-size:1.15rem;font-weight:800;color:var(--blue-ink);margin:0 0 6px">Merci, votre demande est envoyée !</p>
          <p class="muted" style="margin:0">Le responsable des interclubs vous recontacte pour en parler.</p>
        </div></section>`;
    }

    case "formules":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        ${sec.intro ? `<p class="stg-intro">${sec.intro}</p>` : ""}
        <div class="formula-grid">${sec.items.map((f) =>
          `<div class="formula${f.pro ? " formula-pro" : ""}"><h3>${esc(f.name)}</h3>
            <div class="formula-age">${esc(f.age)}</div>
            <ul>${f.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
            <div class="formula-price">${esc(f.price)}</div></div>`).join("")}</div>
        ${linkHTML(sec.link)}</section>`;

    case "stageform":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div id="stgp-list" class="stg-pub-list"><p class="muted">Chargement…</p></div></section>`;

    // Tarifs : les lignes reprennent le vocabulaire des étapes du parcours de
    // l'académie (.path-step) — fond gris, grand rayon, nom en capitales,
    // précision en dessous, pastille ronde à droite — mais toutes de la MÊME
    // largeur : ce n'est pas une progression, c'est un tarif.
    //
    // ⚠⚠ Ce sont de VRAIS boutons radio, visuellement masqués, dans un
    // <label>. Le clavier (Tab puis flèches), le survol et la restitution
    // vocale fonctionnent alors sans une ligne de JavaScript. Ne pas les
    // remplacer par des <div> « stylés » : il faudrait réécrire tout cela à la
    // main, et mal.
    case "pricing":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div class="tar-liste" role="radiogroup" aria-label="${esc(sec.title)}">${sec.items.map((it, i) => {
          const val = `${it.nom}${it.detail ? ` (${it.detail})` : ""} — ${it.prix} CHF`;
          return `<label class="tar-row">
            <input type="radio" name="cotisation" class="tar-radio" value="${esc(val)}" id="tar-${i}" />
            <span class="tar-txt">
              <span class="tar-nom">${esc(it.nom)}</span>
              ${it.detail ? `<span class="tar-det">${esc(it.detail)}</span>` : ""}
            </span>
            <span class="tar-prix">${esc(it.prix)} <i>CHF</i></span>
            <span class="tar-go" aria-hidden="true"></span>
          </label>`;
        }).join("")}</div>
        ${sec.note ? `<p class="wsec-note">${esc(sec.note)}</p>` : ""}</section>`;

    case "memberform":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        ${sec.lead ? `<p class="muted" style="max-width:640px;margin:-6px 0 22px">${esc(sec.lead)}</p>` : ""}
        <form id="member-form" class="cform" style="max-width:720px">
          <!-- ⚠ Rappel de la cotisation choisie plus haut. Il est VISIBLE avant
               l'envoi : la personne doit voir ce qui part en son nom. Caché
               tant que rien n'est choisi — le champ reste facultatif, on ne
               bloque pas une demande pour ça. -->
          <p id="m-tarif" class="m-tarif" hidden></p>
          <div class="cf-row">
            <label class="cf-field"><span>Prénom</span><input type="text" id="m-first" required /></label>
            <label class="cf-field"><span>Nom</span><input type="text" id="m-last" required /></label>
          </div>
          <div class="cf-row">
            <label class="cf-field"><span>Email</span><input type="email" id="m-email" autocomplete="email" required /></label>
            <label class="cf-field"><span>Téléphone</span><input type="tel" id="m-phone" autocomplete="tel" required /></label>
          </div>
          <div class="cf-row">
            <label class="cf-field"><span>Date de naissance</span><input type="date" id="m-birth" required /></label>
            <label class="cf-field"><span>Adresse</span><input type="text" id="m-address" required /></label>
          </div>
          <div class="cf-row">
            <label class="cf-field"><span>NPA</span><input type="text" id="m-npa" required /></label>
            <label class="cf-field"><span>Localité</span><input type="text" id="m-city" required /></label>
          </div>
          <label class="cf-field"><span>Message</span><textarea id="m-message" rows="3"></textarea></label>
          <label class="m-consent"><input type="checkbox" id="m-consent" required />
            <span>J'ai lu et j'accepte le <a href="assets/Reglement_TCLS_2026.pdf" target="_blank" rel="noopener">règlement du club (PDF)</a>.</span></label>
          <button type="submit" id="m-btn">Envoyer ma demande d'adhésion</button>
          <p id="m-error" class="error" hidden></p>
        </form>
        <div id="m-done" class="hidden" style="max-width:720px;background:var(--accent-soft);border-radius:16px;padding:24px;text-align:center">
          <p style="font-size:1.15rem;font-weight:800;color:var(--blue-ink);margin:0 0 6px">Merci, votre demande est envoyée !</p>
          <p class="muted" style="margin:0">Le secrétariat vous recontacte pour finaliser votre adhésion.</p>
        </div></section>`;

    case "gzphotos":
      return `<section class="wsec"><div id="gz-photos-carousel" class="gz-carousel"></div></section>`;

    case "gzwinners":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div id="gz-winners"><p class="muted">Chargement…</p></div></section>`;

    case "logos":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div class="logo-wall">${sec.items.map((src) => `<img src="${src}" alt="" loading="lazy" />`).join("")}</div></section>`;

    case "agenda":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        <div class="agenda">${sec.items.map((e) =>
          `<div class="ag-item"><div class="ag-date">${esc(e.date)}</div>
            <div class="ag-body"><b>${esc(e.title)}</b>${e.detail ? `<span>${esc(e.detail)}</span>` : ""}</div></div>`).join("")}</div>
        ${sec.note ? `<p class="wsec-note">${esc(sec.note)}</p>` : ""}</section>`;

    // Restaurant : mosaïque de photos à gauche, carte d'informations à droite.
    // ⚠ L'état « ouvert / fermé » est calculé À L'AFFICHAGE (restoOuvert), pas
    // écrit en dur : un horaire figé dans le texte ment la moitié du temps.
    case "restaurant": {
      const JOURS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
      const auj = new Date().getDay();
      // Un créneau par jour de la semaine, lundi d'abord.
      const semaine = [1, 2, 3, 4, 5, 6, 0].map((j) => ({
        j, nom: JOURS[j], cr: (sec.horaires || []).find((h) => h.jours.includes(j)) || null,
      }));
      const etat = restoOuvert(sec.horaires || []);

      const cases = (sec.photos || []).map((p, i) => `
        <figure class="rp-case" data-rp="${i}">
          <img src="${esc(p.src)}" alt="${esc(p.titre)}" loading="lazy"${
            p.w && p.h ? ` width="${p.w}" height="${p.h}"` : ""} />
          <figcaption class="rp-attente"><span class="rp-ico">${ICO_RESTO}</span>${esc(p.titre)}</figcaption>
          <figcaption class="rp-nom">${esc(p.titre)}</figcaption>
        </figure>`).join("");

      return `<section class="wsec resto2"><h2>${esc(sec.title)}</h2>
        ${sec.lead ? `<p class="resto-lead">${esc(sec.lead)}</p>` : ""}
        <div class="resto-grille">
          <div class="rp-mosaique">${cases}</div>
          <aside class="resto-carte">
            <p class="resto-etat ${etat.ouvert ? "on" : "off"}">
              <span class="resto-point" aria-hidden="true"></span>${esc(etat.texte)}</p>
            ${(sec.atouts || []).length ? `<ul class="resto-atouts">${
              sec.atouts.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
            <table class="resto-horaires"><tbody>${semaine.map((d) => `
              <tr${d.j === auj ? ' class="auj"' : ""}>
                <th scope="row">${esc(d.nom)}${d.j === auj ? ' <span class="resto-auj">aujourd\'hui</span>' : ""}</th>
                <td>${d.cr ? `${esc(d.cr.de.replace(":", "h"))} – ${esc(d.cr.a === "00:00" ? "minuit" : d.cr.a.replace(":", "h"))}` : "fermé"}</td>
              </tr>`).join("")}</tbody></table>
            ${sec.phone ? `<a class="btn-cta resto-tel" href="tel:${esc(sec.phone.replace(/\s/g, ""))}">${esc(sec.phone)}</a>` : ""}
          </aside>
        </div>
        <!-- La visionneuse vit DANS la section : #world-main est refait à
             chaque rendu, elle repart donc avec, et monterResto la retrouve.
             En position:fixed, sa place dans le document est sans importance. -->
        <div class="rp-vue" id="rp-vue" hidden role="dialog" aria-modal="true" aria-label="Photo du restaurant">
          <button type="button" class="rp-fermer" aria-label="Fermer">✕</button>
          <button type="button" class="rp-prec" aria-label="Photo précédente">‹</button>
          <img alt="" />
          <button type="button" class="rp-suiv" aria-label="Photo suivante">›</button>
          <p class="rp-vue-nom"></p>
        </div></section>`;
    }

    case "instagram": {
      // Le bandeau du site public, porté ici. Les photos du dossier sont le
      // REPLI : si la fonction edge rend de vraies publications, le chargeur
      // plus bas remplace la piste. Sans jeton, sans réseau, ou si une
      // adresse du CDN Meta a expiré, ces photos restent — une bande
      // d'images ne doit jamais faire un trou dans la page.
      const photos = sec.photos || [];
      const vignette = (src) => `<img src="${src}" alt="" loading="lazy" />`;
      // Trois séries : copie, série réelle, copie. Les copies remplissent la
      // gauche et la droite du cadre dès le premier affichage, et rendent la
      // boucle continue.
      const copie = `<li class="insta-clone" aria-hidden="true">${photos.map(vignette).join("")}</li>`;
      const serie = photos.map((src) => `<li>${vignette(src)}</li>`).join("");
      const lien = `https://www.instagram.com/${esc(sec.handle)}/`;
      return `<section class="wsec insta" data-anchor="${esc(sec.anchor || "vie")}">
        <div class="insta-head">
          <h2>${esc(sec.title)}</h2>
          <p class="insta-sub">${esc(sec.sub || "Entraînements, tournois, vie du club — tout se passe sur Instagram.")}</p>
        </div>
        <div class="insta-stage">
          <div class="insta-strip"><ul class="insta-track">${copie}${serie}${copie}</ul></div>
          <button type="button" class="insta-arrow insta-prev" aria-label="Photos précédentes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
          <button type="button" class="insta-arrow insta-next" aria-label="Photos suivantes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>
          <div class="insta-frame" aria-hidden="true">
            <div class="if-head">
              <img class="if-ava" src="assets/logo-club.webp" alt="" />
              <span class="if-id"><b>${esc(sec.handle)}</b><small>Lausanne, Suisse</small></span>
            </div>
            <div class="if-window"></div>
            <div class="if-actions"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1l8.8 8.8 8.8-8.8a5 5 0 0 0 0-7.1z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-3.8-.9L3 20.5l1.6-4.9A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg><svg class="if-save" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1z"/></svg></div>
          </div>
        </div>
        <div class="insta-cta"><a class="btn-cta" href="${lien}" target="_blank" rel="noopener">Suivez-nous</a></div>
      </section>`;
    }

    case "pyramid":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        ${sec.sub ? `<p class="wsec-sub">${esc(sec.sub)}</p>` : ""}
        <div class="pyramid-wrap">
          <div class="pyramid">${sec.levels.map((l, i) => {
            const w = sec.levels.length > 1 ? 46 + i * (54 / (sec.levels.length - 1)) : 100;
            const inner = `<b>${esc(l.name)}</b><span>${esc(l.meta)}</span>`;
            return l.href
              ? `<a class="pyr-level" href="${esc(l.href)}" style="width:${w}%">${inner}<span class="pyr-arrow">↗</span></a>`
              : `<div class="pyr-level" style="width:${w}%">${inner}</div>`;
          }).join("")}</div>
          ${sec.club ? `<aside class="pyr-club">
            <h3>${esc(sec.club.title)}</h3>
            ${sec.club.body.map((p) => `<p>${esc(p)}</p>`).join("")}
            ${sec.club.href ? `<a class="pyr-club-link" href="${esc(sec.club.href)}">Découvrir le Club ↗</a>` : ""}
          </aside>` : ""}
        </div>
        ${sec.note ? `<p class="wsec-note">${esc(sec.note)}</p>` : ""}</section>`;

    case "team": {
      const n = sec.count || (sec.items ? sec.items.length : 0);
      const av = '<div class="coach-photo ph-avatar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8.5" r="3.7"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg></div>';
      const tiles = Array.from({ length: n }, () => `<figure class="coach team-ph">${av}<figcaption><b>À venir</b><span>Team member</span></figcaption></figure>`).join("");
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        ${sec.sub ? `<p class="wsec-sub">${esc(sec.sub)}</p>` : ""}
        <div class="coach-grid">${tiles}</div></section>`;
    }

    case "coaches":
      return `<section class="wsec"><h2>${esc(sec.title)}</h2>
        ${sec.sub ? `<p class="wsec-sub">${sec.sub}</p>` : ""}
        <div class="coach-grid">${sec.items.map((c) =>
          `<figure class="coach"><div class="coach-photo" style="background-image:url('${c.photo}')"></div>
            <figcaption><b>${esc(c.name)}</b><span>${esc(c.role)}</span>
              ${c.private ? `<span class="coach-priv">Cours privés · ${c.phone ? `<a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a>` : "sur demande"}</span>` : ""}
            </figcaption></figure>`).join("")}</div>
        ${sec.note ? `<p class="wsec-note">${esc(sec.note)}</p>` : ""}</section>`;

    case "gallery":
      return `<section class="wsec"><div class="gallery">${sec.items.map((it) => {
        const src = typeof it === "string" ? it : it.src;
        const pos = (typeof it === "object" && it.pos) ? `;background-position:${it.pos}` : "";
        return `<div class="gphoto" style="background-image:url('${src}')${pos}"></div>`;
      }).join("")}</div></section>`;

    case "contactform":
      return `<section class="wsec biz-contact" data-anchor="${esc(sec.anchor || "contact")}">
        <h2>${esc(sec.title)}</h2>
        ${sec.lead ? `<p class="muted" style="max-width:640px;margin:-6px 0 22px">${esc(sec.lead)}</p>` : ""}
        <div class="biz-contact-grid">
          <div class="biz-raph">
            <div class="biz-raph-name">${esc(sec.person)}</div>
            <div class="biz-raph-role">${esc(sec.role)}</div>
            <a class="biz-phone" href="tel:${esc((sec.tel || "").replace(/\s/g, ""))}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L7.8 9.8a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>
              ${esc(sec.telLabel)}</a>
          </div>
          <form id="biz-form" class="cform">
            <label class="cf-field"><span>Votre demande</span>
              <select id="biz-subject">
                <option>Devenir partenaire</option>
                <option>Privatisation / événement d'entreprise</option>
                <option>Club des Présidents</option>
                <option>Sponsoring</option>
                <option>Autre</option>
              </select></label>
            <div class="cf-row">
              <label class="cf-field"><span>Nom et prénom</span><input type="text" id="biz-name" required /></label>
              <label class="cf-field"><span>Entreprise / fonction</span><input type="text" id="biz-company" /></label>
            </div>
            <div class="cf-row">
              <label class="cf-field"><span>Email</span><input type="email" id="biz-email" required /></label>
              <label class="cf-field"><span>Téléphone</span><input type="tel" id="biz-phone" /></label>
            </div>
            <label class="cf-field"><span>Message</span><textarea id="biz-message" rows="4"></textarea></label>
            <button type="submit" id="biz-btn">Envoyer ma demande</button>
            <p id="biz-error" class="error" hidden></p>
          </form>
          <div id="biz-done" class="hidden biz-done">
            <p style="font-size:1.15rem;font-weight:800;color:var(--blue-ink);margin:0 0 6px">Merci, c'est envoyé !</p>
            <p class="muted" style="margin:0">Nous revenons vers vous très vite.</p>
          </div>
        </div></section>`;

    case "enroll":
      return `<section class="wsec"><h2>${esc(sec.title || "Demande d'inscription")}</h2>
        ${sec.lead ? `<p class="muted" style="max-width:640px;margin:-6px 0 22px">${esc(sec.lead)}</p>` : ""}
        <form id="enroll-form" class="cform" style="max-width:720px" data-filiere="${esc(sec.filiere)}">
          <div class="cf-row">
            <label class="cf-field"><span>Prénom</span><input type="text" id="en-first" required /></label>
            <label class="cf-field"><span>Nom</span><input type="text" id="en-last" required /></label>
          </div>
          <div class="cf-row">
            <label class="cf-field"><span>Date de naissance</span><input type="date" id="en-birth" required /></label>
            <label class="cf-field"><span>N° AVS</span><input type="text" id="en-avs" placeholder="756.XXXX.XXXX.XX" /></label>
          </div>
          <div class="cf-row">
            <label class="cf-field"><span>Téléphone</span><input type="tel" id="en-phone" autocomplete="tel" required /></label>
            <label class="cf-field"><span>Email</span><input type="email" id="en-email" autocomplete="email" required /></label>
          </div>
          ${sec.ranking ? `<label class="cf-field"><span>Classement</span><input type="text" id="en-ranking" placeholder="ex. R4, N3, sans classement…" /></label>` : ""}
          <label class="cf-field"><span>Commentaire</span><textarea id="en-comment" rows="3"></textarea></label>
          <button type="submit" id="en-btn">Envoyer ma demande d'inscription</button>
          <p id="en-error" class="error" hidden></p>
        </form>
        <div id="en-done" class="hidden" style="max-width:720px;background:var(--accent-soft);border-radius:16px;padding:24px;text-align:center">
          <p style="font-size:1.15rem;font-weight:800;color:var(--blue-ink);margin:0 0 6px">Merci, votre demande est envoyée !</p>
          <p class="muted" style="margin:0">Le secrétariat vous recontacte rapidement.</p>
        </div></section>`;

    default: return "";
  }
}

function paintHero({ logo, hero, tag, slogan, desc, ctaHTML }) {
  $("nav-logo").src = logo;
  $("hero-bg").style.backgroundImage = `url("${hero}")`;
  $("hero-logo").src = logo;
  $("hero-tag").textContent = tag;
  // Chaque mot du slogan est son propre <span class="hs-w"> : c'est lui qui
  // porte le trait qui se déplie au survol. Même découpage que le site
  // public, où « Jouer. Progresser. Ensemble. » s'anime mot à mot.
  // ⚠ On passe par textContent sur chaque span plutôt que par une chaîne
  // HTML : le slogan vient des données, et une apostrophe ou un & y
  // casserait le balisage.
  const slogEl = $("hero-slogan");
  slogEl.textContent = "";
  String(slogan || "").split(/\s+/).filter(Boolean).forEach((mot, i) => {
    if (i) slogEl.appendChild(document.createTextNode(" "));
    const s = document.createElement("span");
    s.className = "hs-w";
    s.textContent = mot;
    slogEl.appendChild(s);
  });
  $("hero-desc").textContent = desc;
  $("hero-cta").innerHTML = ctaHTML;
}

function renderWorld(key) {
  const w = WORLDS[key];
  document.body.dataset.world = key;
  document.querySelectorAll(".sw").forEach((b) => b.classList.toggle("active", b.dataset.world === key));
  const ctaHTML = w.cta.map((c) =>
    c.type === "contact" ? `<button class="btn-cta" data-contact="${esc(c.source)}">${esc(c.label)}</button>`
    : c.type === "scroll" ? `<button class="btn-cta" data-scroll="${esc(c.target)}">${esc(c.label)}</button>`
    : `<button class="btn-cta" data-cta="${c.type}">${esc(c.label)}</button>`).join("");
  paintHero({ logo: w.logo, hero: w.hero, tag: w.tag, slogan: w.slogan, desc: w.desc, ctaHTML });
  $("world-main").innerHTML = w.sections.map(sectionWrap).join("");
  animate();
}

function renderDetail(id) {
  const d = DETAILS[id];
  const w = WORLDS[d.world];
  document.body.dataset.world = d.world;
  document.querySelectorAll(".sw").forEach((b) => b.classList.toggle("active", b.dataset.world === d.world));
  // ⚠ Disait « ← Retour undefined » sur TOUTES les pages de détail : `retour`
  // est un reste du site multi-mondes de la racine, où chaque monde portait
  // son libellé. Ici il n'y a qu'un monde et la propriété n'a jamais existé.
  // Le texte est donc écrit en clair plutôt que lu d'un champ absent.
  const ctaHTML = `<button class="btn-cta ghost" data-back="${d.world}">← Retour à la page d'accueil</button>`;
  paintHero({ logo: w.logo, hero: d.hero, tag: w.tag, slogan: d.title, desc: d.subtitle, ctaHTML });
  $("world-main").innerHTML = d.sections.map(sectionWrap).join("");
  animate();
  // (le site du club n'a ni stages ni GameZone : ils vivent sur teamlausanne.ch)
  if ($("gz-winners") || $("gz-photos-carousel")) loadGamezone();
}

let revealCheck = null;
function animate() {
  // Le carrousel se remonte à chaque rendu : renderWorld refait #world-main
  // de zéro, donc la piste et ses écouteurs disparaissent avec.
  setTimeout(monterBandeauSocial, 0);
  setTimeout(monterFrise, 0);
  setTimeout(monterCarrousels, 0);
  setTimeout(monterResto, 0);
  setTimeout(monterEquipes, 0);
  for (const el of [$("hero-content"), $("world-main")]) {
    el.classList.remove("fade-in"); void el.offsetWidth; el.classList.add("fade-in");
  }
  // Révélation au défilement (approche scroll : robuste, jamais de contenu
  // bloqué invisible même si un observer échoue).
  if (revealCheck) window.removeEventListener("scroll", revealCheck);
  const secs = [...document.querySelectorAll("#world-main > section")];
  secs.forEach((s) => s.classList.add("reveal"));
  revealCheck = () => {
    for (const s of secs)
      if (!s.classList.contains("in") && s.getBoundingClientRect().top < window.innerHeight * 0.88) s.classList.add("in");
    if (secs.every((s) => s.classList.contains("in"))) { window.removeEventListener("scroll", revealCheck); revealCheck = null; }
  };
  revealCheck();
  window.addEventListener("scroll", revealCheck, { passive: true });
}

function route() {
  const h = location.hash.replace("#", "");
  if (DETAILS[h]) renderDetail(h);
  else renderWorld(WORLDS[h] ? h : "club");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

// ---- Réserver un court : vers l'outil de réservation du club ----
// Le site du club n'a PAS de connexion à lui : un deuxième écran de login
// sur un deuxième domaine, c'est un mot de passe perdu de plus. Les quatre
// boutons « Réserver un court » du site — bouton en haut à droite, entrée du
// menu, appel du hero, lien de la carte « Devenez membre » — mènent donc tous
// au même endroit, et c'est RESERVATION. S'ils divergeaient, cliquer le menu
// et cliquer le bouton n'enverraient pas au même service.
function memberAction() { location.href = RESERVATION; }

// ---- Contact : page à part (contact.html?src=…) ----
function openContact() {
  // Pas de page contact.html sur ce site : la section « Contact & accès » du
  // club porte déjà l'adresse, le téléphone et les horaires.
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

// Descendre jusqu’à une section du monde affiché.
// ⚠ Deux pièges, et les deux faisaient que le menu ne menait nulle part :
//  1. on cherche DANS #world-main — les liens du menu portent eux aussi
//     data-anchor, et un querySelector sur tout le document tombait sur le
//     lien lui-même, donc on « descendait » vers le haut de la page ;
//  2. la page GRANDIT après le rendu (images, sections révélées) : viser une
//     seule fois à la frame suivante marchait pour une section proche et
//     ratait toutes les autres.
// ⚠⚠ La première parade — trois défilements DOUX en rafale (frame, 250 ms,
//    700 ms) — arrivait bien à destination, mais relancer un défilement doux
//    pendant qu'un autre est en vol le fait repartir : mesuré au banc, le
//    mouvement durait 1,3 s par à-coups et s'arrêtait 27 px à côté. On vise
//    donc UNE fois en douceur, puis on recale d'un coup sec, seulement si
//    c'est nécessaire — et jamais si la personne a repris la main entre-temps,
//    sinon on la ramènerait de force où elle ne veut plus aller.
// ⚠⚠ Une section pas encore apparue est DÉCALÉE DE 28 PX vers le bas
// (`.reveal{transform:translateY(28px)}`), et `scrollIntoView` vise la boîte
// telle qu'elle est À L'ÉCRAN, transformation comprise : on arrivait pile au
// bon endroit, puis la section remontait de 28 px en apparaissant et le titre
// passait sous la barre. Ce n'était pas une course entre deux minuteries — le
// décalage était exactement de 28 px, à chaque fois. On la fait donc
// apparaître AVANT de descendre ; `in` est de toute façon ce que l'observateur
// lui aurait posé une seconde plus tard.
// ⚠ Poser `in` ne suffit PAS à soi seul : la transformation s'efface en 600 ms
// (`transition`), et `scrollIntoView`, appelé dans la foulée, lit une boîte
// encore à mi-chemin. D'où le recalage une fois le défilement arrêté, plus
// bas — les deux vont ensemble, l'un sans l'autre laisse les 28 px.
function revelerCible(el) { el?.classList.add("in"); }

// Descendre vers une section et s'assurer qu'on y est VRAIMENT arrivé.
// ⚠ Le paramètre est une FONCTION qui retrouve la cible, pas la cible : entre
// le clic et le recalage, la page a pu être redessinée (data-goto rend un
// monde entier), et l'élément gardé de côté ne serait plus dans le document.
function descendreVers(cible) {
  revelerCible(cible());
  requestAnimationFrame(() => cible()?.scrollIntoView({ behavior: "smooth", block: "start" }));

  let repris = false;                       // la personne a fait défiler elle-même
  const mainMise = () => { repris = true; };
  addEventListener("wheel", mainMise, { passive: true, once: true });
  addEventListener("touchstart", mainMise, { passive: true, once: true });
  addEventListener("keydown", mainMise, { once: true });

  const recaler = () => {
    removeEventListener("wheel", mainMise);
    removeEventListener("touchstart", mainMise);
    removeEventListener("keydown", mainMise);
    if (repris) return;
    const el = cible();
    if (!el) return;
    // ⚠ Le bon endroit n'est PAS 0 : c'est la marge de défilement de la
    // section (la hauteur de la barre collante). Comparer à 0 faisait croire
    // à un ratage à chaque arrivée réussie, et relançait un saut pour rien.
    const marge = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    if (Math.abs(Math.round(el.getBoundingClientRect().top) - marge) > 8) {
      el.scrollIntoView({ behavior: "auto", block: "start" });
    }
  };
  // `scrollend` dit exactement quand le défilement s'arrête, mais il manque
  // aux Safari d'avant la 18.2 — il y a des MacBook dans l'équipe. D'où le
  // délai de secours, qui ne coûte rien quand l'événement existe (recaler
  // appelé deux fois ne fait rien la seconde : on est déjà en place).
  if ("onscrollend" in window) addEventListener("scrollend", recaler, { once: true });
  setTimeout(recaler, 1100);
}

// Par ancre, dans le monde affiché.
function allerAAncre(a) {
  if (!a) return;
  descendreVers(() => document.querySelector(`#world-main [data-anchor="${a}"]`));
}

// ===================================================================
//  Interactions globales (délégation)
// ===================================================================
// Choix d'une cotisation : on marque la ligne et on le redit dans le
// formulaire, plus bas. ⚠ L'écouteur est sur « change » et non sur « click » :
// le clavier (Tab jusqu'au groupe, puis flèches) change la sélection sans
// qu'aucun clic ne se produise, et la ligne serait restée au mauvais endroit.
document.addEventListener("change", (e) => {
  const r = e.target.closest(".tar-radio");
  if (!r) return;
  document.querySelectorAll(".tar-row").forEach((l) =>
    l.classList.toggle("on", l.contains(r) ));
  const p = document.getElementById("m-tarif");
  if (p) { p.textContent = "Cotisation choisie : " + r.value; p.hidden = false; }
});

// ---- Le panneau des sections du club ----
// Repris de la barre de l'académie, mot pour mot. Il s'ouvre au CLIC et jamais
// au survol : au survol, le panneau se refermait dès que la souris en sortait,
// et après un clic sur une entrée le bouton gardait le focus (`:focus-within`)
// — la souris n'ayant pas bougé, le déroulant restait posé sur la page qu'on
// venait de demander. Au clic il n'y a rien à deviner : un clic ouvre, un
// deuxième ferme, Échap ferme, un clic ailleurs ferme.
function swFermer() {
  document.querySelectorAll(".sw-wrap.open").forEach((w) => {
    w.classList.remove("open");
    w.querySelector("[data-menu-ouvrir]")?.setAttribute("aria-expanded", "false");
  });
  document.body.classList.remove("menu-ouvert");
}
function swOuvrir(wrap) {
  wrap.classList.add("open");
  wrap.querySelector("[data-menu-ouvrir]")?.setAttribute("aria-expanded", "true");
  // Au téléphone le panneau est une feuille plein écran : la page derrière ne
  // doit pas défiler sous le doigt (`body.menu-ouvert{overflow:hidden}`).
  document.body.classList.add("menu-ouvert");
}
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const wrap = document.querySelector(".sw-wrap.open");
  if (!wrap) return;
  const bouton = wrap.querySelector("[data-menu-ouvrir]");
  swFermer();
  bouton?.focus();
});

document.addEventListener("click", (e) => {
  // ⚠⚠ Ce bloc doit rester EN TÊTE de l'écouteur. Le chevron vit à l'intérieur
  // de `.sw[data-world="club"]`, et la toute dernière branche d'ici renvoie
  // toute pastille `.sw` vers `location.hash` : sans le `return` ci-dessous,
  // ouvrir le menu rechargerait le monde sous le panneau qui s'ouvre.
  if (e.target.closest("[data-menu-fermer]")) { swFermer(); return; }
  const chev = e.target.closest("[data-menu-ouvrir]");
  if (chev) {
    const wrap = chev.closest(".sw-wrap"), ouvert = wrap.classList.contains("open");
    swFermer();
    if (!ouvert) swOuvrir(wrap);
    return;
  }
  // Une entrée choisie : on referme, puis on laisse le lien ou le bouton agir.
  // Pas de `return` ici — la plupart des entrées sont des boutons data-goto,
  // traités plus bas dans ce même écouteur.
  if (e.target.closest(".swm-l")) swFermer();
  // Clic ailleurs que dans la pastille ou son panneau : on referme.
  if (!e.target.closest(".sw-wrap")) swFermer();

  const login = e.target.closest("[data-login]");
  if (login) { memberAction(); return; }
  const contact = e.target.closest("[data-contact]");
  if (contact) { openContact(contact.dataset.contact); return; }
  const cta = e.target.closest("[data-cta]");
  if (cta) {
    const t = cta.dataset.cta;
    if (t === "login") memberAction();
    else if (t === "stages") location.hash = "stages";
    else if (t === "gamezone") location.hash = "gamezone";
    return;
  }
  const plan = e.target.closest("[data-plan]");
  if (plan) { $("plan-img").src = plan.dataset.plan; $("plan-modal").classList.remove("hidden"); return; }
  const scroll = e.target.closest("[data-scroll]");
  if (scroll) {
    // ⚠ Même mécanique que les ancres — révélation PUIS recalage. Sans elle,
    // le bouton « Rejoindre une équipe » arrivait 28 px trop haut et le titre
    // du formulaire restait sous la barre : la cible venait d'apparaître, sa
    // transformation n'était pas encore retombée.
    const cls = scroll.dataset.scroll;
    descendreVers(() => document.querySelector("." + cls));
    return;
  }
  // ⚠ Distinct de [data-goto], qui CHANGE de monde et redessine toute la page.
  // Ici on est déjà au bon endroit : on descend, c'est tout. Passer par
  // data-goto ferait un renderWorld complet pour un simple défilement, et la
  // section visée serait reconstruite sous les pieds de la personne.
  const goto = e.target.closest("[data-goto]");
  if (goto) {
    const w = goto.dataset.goto, a = goto.dataset.anchor;
    history.replaceState(null, "", "#" + w);
    renderWorld(w);
    allerAAncre(a);
    return;
  }
  const back = e.target.closest("[data-back]");
  if (back) { location.hash = back.dataset.back; return; }
  const sw = e.target.closest(".sw, .flow-step");
  if (sw && sw.dataset.world) { location.hash = sw.dataset.world; }
});

// Popup "Plan des courts" : fermeture
$("plan-close").addEventListener("click", () => $("plan-modal").classList.add("hidden"));
$("plan-modal").addEventListener("click", (e) => { if (e.target === $("plan-modal")) $("plan-modal").classList.add("hidden"); });

// Formulaire de demande d'adhésion (page "Devenir membre")
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "member-form") return;
  e.preventDefault();
  if (!$("m-consent").checked) { const er = $("m-error"); er.textContent = "Merci d'accepter le règlement du club."; er.hidden = false; return; }
  const err = $("m-error"); err.hidden = true;
  const btn = $("m-btn"); btn.disabled = true; btn.textContent = "Envoi…";
  const v = (id) => $(id).value.trim();
  // La cotisation choisie dans le tableau des tarifs. En tête du message :
  // c'est la première chose que le secrétariat a besoin de savoir, et elle
  // manquait — une demande arrivait sans qu'on sache laquelle était visée.
  const coti = document.querySelector(".tar-radio:checked");
  const msg = [
    coti ? "Cotisation souhaitée : " + coti.value : "Cotisation souhaitée : (non précisée)",
    "Téléphone : " + v("m-phone"),
    "Date de naissance : " + v("m-birth"),
    "Adresse : " + v("m-address") + ", " + v("m-npa") + " " + v("m-city"),
    "Règlement du club : accepté ✔",
    v("m-message") ? "\nMessage : " + v("m-message") : "",
  ].join("\n");
  const { error } = await sb.from("contact_messages").insert({
    source: "Adhésion — Club",
    name: v("m-first") + " " + v("m-last"),
    email: v("m-email"),
    message: msg,
  });
  btn.disabled = false; btn.textContent = "Envoyer ma demande d'adhésion";
  if (error) { err.textContent = "Erreur : " + error.message; err.hidden = false; return; }
  $("member-form").classList.add("hidden");
  $("m-done").classList.remove("hidden");
});

// Formulaire de contact business (en bas de la page "business")
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "biz-form") return;
  e.preventDefault();
  const err = $("biz-error"); err.hidden = true;
  const btn = $("biz-btn"); btn.disabled = true; btn.textContent = "Envoi…";
  const parts = [];
  if ($("biz-company").value.trim()) parts.push("Entreprise / fonction : " + $("biz-company").value.trim());
  if ($("biz-phone").value.trim()) parts.push("Téléphone : " + $("biz-phone").value.trim());
  const m = $("biz-message").value.trim();
  if (m) { if (parts.length) parts.push(""); parts.push(m); }
  const { error } = await sb.from("contact_messages").insert({
    source: "Business — " + $("biz-subject").value,
    name: $("biz-name").value.trim(),
    email: $("biz-email").value.trim(),
    message: parts.join("\n") || null,
  });
  btn.disabled = false; btn.textContent = "Envoyer ma demande";
  if (error) { err.textContent = "Erreur : " + error.message; err.hidden = false; return; }
  $("biz-form").classList.add("hidden");
  $("biz-done").classList.remove("hidden");
});

// Demande pour rejoindre une équipe d'interclubs (page « Interclubs »).
// Même destination que l'adhésion et le contact business : contact_messages,
// d'où un déclencheur recopie dans la boîte du secrétariat. Le `source`
// nomme l'équipe visée — c'est la première information utile, et elle doit se
// lire dans la liste des messages sans avoir à l'ouvrir.
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "ic-form") return;
  e.preventDefault();
  const err = $("ic-error"); err.hidden = true;
  const btn = $("ic-btn"); btn.disabled = true; btn.textContent = "Envoi…";
  const v = (id) => $(id).value.trim();
  const msg = [
    "Équipe visée : " + $("ic-team").value,
    "Classement : " + (v("ic-rank") || "(non précisé)"),
    "Membre du club : " + $("ic-member").value,
    "Téléphone : " + v("ic-phone"),
    v("ic-message") ? "\n" + v("ic-message") : "",
  ].join("\n");
  const { error } = await sb.from("contact_messages").insert({
    source: "Interclubs — " + $("ic-team").value,
    name: v("ic-first") + " " + v("ic-last"),
    email: v("ic-email"),
    message: msg,
  });
  btn.disabled = false; btn.textContent = "Envoyer ma demande";
  if (error) { err.textContent = "Erreur : " + error.message; err.hidden = false; return; }
  $("ic-form").classList.add("hidden");
  $("ic-done").classList.remove("hidden");
});

// Demande d'inscription (pages de filière : Compétition, Performance, Club, KidsTennis)
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "enroll-form") return;
  e.preventDefault();
  const err = $("en-error"); err.hidden = true;
  const btn = $("en-btn"); btn.disabled = true; btn.textContent = "Envoi…";
  const v = (id) => ($(id) ? $(id).value.trim() : "");
  const row = {
    filiere: e.target.dataset.filiere,
    first_name: v("en-first"), last_name: v("en-last"),
    birthdate: $("en-birth").value || null,
    avs: v("en-avs") || null, phone: v("en-phone") || null, email: v("en-email") || null,
    ranking: $("en-ranking") ? (v("en-ranking") || null) : null,
    comment: v("en-comment") || null,
  };
  const { error } = await sb.from("enrollment_requests").insert(row);
  btn.disabled = false; btn.textContent = "Envoyer ma demande d'inscription";
  if (error) { err.textContent = "Erreur : " + error.message; err.hidden = false; return; }
  $("enroll-form").classList.add("hidden");
  $("en-done").classList.remove("hidden");
});

// Hauteur de la barre du haut, publiée en variable CSS pour que les
// défilements programmés ne glissent pas la section sous elle (cf.
// scroll-margin-top sur .wsec).
// ⚠ Elle n'est PAS constante : 65 px sur un écran large, 111 px sur un
// téléphone, où la barre passe sur deux rangées. Écrire un nombre en dur,
// c'était se tromper sur l'un des deux — et c'est le téléphone qui aurait
// perdu, puisque c'est là que la barre est la plus haute.
function majHauteurBarre() {
  const h = document.querySelector("header.nav")?.offsetHeight;
  if (h) document.documentElement.style.setProperty("--barre-h", h + "px");
}
majHauteurBarre();
window.addEventListener("resize", majHauteurBarre);
// Les polices de marque arrivent après le script : elles changent la hauteur
// de la barre, donc on remesure quand elles sont posées.
document.fonts?.ready.then(majHauteurBarre);

window.addEventListener("hashchange", route);
route();

// Arrivée depuis une autre page avec ?at=<ancre> : défiler vers la section.
(() => {
  const at = new URLSearchParams(location.search).get("at");
  if (!at) return;
  allerAAncre(at);
  history.replaceState(null, "", location.pathname + location.hash);
})();


// ===================================================================
//  Bandeau Instagram — porté tel quel du site public
// ===================================================================
// ⚠ Ce dossier est publié seul : l'adresse de la fonction edge est écrite
// en clair plutôt qu'importée d'un config.js de la racine, que l'autre site
// ne sert pas (même règle que sb.js).
let instaRecaler = null;          // le dernier ecouteur de resize, pour le retirer
// ===================================================================
//  Restaurant — cases en attente et visionneuse
// ===================================================================
// ⚠ On ne peut pas savoir en CSS qu'une image manque. Chaque case est donc
// marquée au chargement : `data-pret` si la photo est arrivée (elle devient
// cliquable), `data-vide` sinon (on retire l'image, sans quoi le navigateur
// peint son icône de fichier cassé, et le sujet attendu reste lisible).
// ===================================================================
//  INTERCLUBS — le filtre des équipes
// ===================================================================
// ⚠ Rien à désabonner ici, contrairement à `revealCheck` : les écouteurs sont
// posés sur des nœuds que `renderWorld`/`renderDetail` jettent en refaisant
// #world-main de zéro. Ils partent avec eux. Même raison que les carrousels.
//
// ⚠⚠ Le filtre est un CONFORT, jamais une condition : si ce code ne tourne
// pas (JavaScript en panne, erreur plus haut dans animate()), les trois
// groupes restent simplement tous visibles et la page dit tout ce qu'elle a
// à dire. C'est pourquoi `hidden` est posé ICI et pas dans le HTML rendu —
// un groupe caché d'avance qu'on ne saurait plus rouvrir serait du contenu
// perdu sans un mot, le piège du bac « Sans date » du Social.
function monterEquipes() {
  const sec = document.querySelector(".ic-sec");
  if (!sec) return;
  const btns = [...sec.querySelectorAll(".ic-filtre")];
  const grps = [...sec.querySelectorAll(".ic-groupe")];
  if (!btns.length || !grps.length) return;
  for (const b of btns) {
    b.addEventListener("click", () => {
      const cle = b.dataset.ic;
      for (const x of btns) x.setAttribute("aria-pressed", String(x === b));
      for (const g of grps) g.hidden = cle !== "tout" && g.dataset.grp !== cle;
    });
  }
}

function monterResto() {
  const mos = document.querySelector("#world-main .rp-mosaique");
  if (!mos || mos.dataset.monte) return;
  mos.dataset.monte = "1";

  const cases = [...mos.querySelectorAll(".rp-case")];
  cases.forEach((f) => {
    const img = f.querySelector("img");
    if (!img) { f.dataset.vide = "1"; return; }
    const ok = () => {
      f.dataset.pret = "1";
      f.setAttribute("role", "button");
      f.setAttribute("tabindex", "0");
      f.setAttribute("aria-label", "Agrandir : " + (img.alt || "photo"));
    };
    const ko = () => { delete f.dataset.pret; f.dataset.vide = "1"; };
    // ⚠ `complete` est vrai aussi pour une image en ERREUR : c'est
    // naturalWidth qui tranche. Sans ce test, une case vide se déclarait prête
    // et s'ouvrait sur du blanc.
    if (img.complete) (img.naturalWidth > 0 ? ok : ko)();
    else { img.addEventListener("load", ok); img.addEventListener("error", ko); }
  });

  const vue = document.getElementById("rp-vue");
  if (!vue) return;
  const grande = vue.querySelector("img"), nom = vue.querySelector(".rp-vue-nom");
  let i = 0;
  const pretes = () => cases.filter((f) => f.dataset.pret);
  const montrer = (n) => {
    const l = pretes(); if (!l.length) return;
    i = (n + l.length) % l.length;
    const img = l[i].querySelector("img");
    grande.src = img.currentSrc || img.src; grande.alt = img.alt;
    nom.textContent = img.alt;
    vue.hidden = false;
    vue.querySelector(".rp-fermer").focus();
  };
  const fermer = () => { vue.hidden = true; grande.removeAttribute("src"); };

  mos.addEventListener("click", (e) => {
    const f = e.target.closest(".rp-case[data-pret]");
    if (f) montrer(pretes().indexOf(f));
  });
  mos.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const f = e.target.closest(".rp-case[data-pret]");
    if (f) { e.preventDefault(); montrer(pretes().indexOf(f)); }
  });
  vue.querySelector(".rp-fermer").addEventListener("click", fermer);
  vue.querySelector(".rp-prec").addEventListener("click", () => montrer(i - 1));
  vue.querySelector(".rp-suiv").addEventListener("click", () => montrer(i + 1));
  // Le fond ferme, l'image non : cliquer la photo ne doit pas la faire
  // disparaître sous le doigt.
  vue.addEventListener("click", (e) => { if (e.target === vue) fermer(); });
  document.addEventListener("keydown", (e) => {
    if (vue.hidden) return;
    if (e.key === "Escape") fermer();
    else if (e.key === "ArrowLeft") montrer(i - 1);
    else if (e.key === "ArrowRight") montrer(i + 1);
  });
}

// ===================================================================
//  Carrousel — porté de teamlausanne.ch (index.js, carrPas/carrGlisser/carrMaj)
// ===================================================================
// Relevé dans la source du site de l'académie, pas réécrit d'après l'allure :
// même pas, même durée, même adoucissement, mêmes tolérances de 4 px.
//
// ⚠ Ce qui n'est PAS porté : le défilement automatique (`carrAutomatique`,
// ses minuteurs et ses observateurs). Le carrousel des coachs le désactive
// déjà par `data-auto="0"`, et c'est le seul réglage dont on se sert ici —
// porter la machinerie pour la tenir éteinte n'aurait laissé que du code mort.
// Du même coup le drapeau `data-anime` disparaît : il n'existait que pour que
// le défilement automatique ne prenne pas nos propres pas pour un geste.

function carrPas(piste) {
  const carte = piste.firstElementChild;
  // ⚠ L'écart vient de la feuille de style, il n'est pas écrit en dur. Sur le
  // site d'origine la valeur 18 était dictée par l'autre piste qui partage la
  // fonction ; ici la piste a 20, et une constante fausse décale le pas d'une
  // carte sur quatre.
  const ecart = parseFloat(getComputedStyle(piste).columnGap) || 20;
  return carte ? carte.getBoundingClientRect().width + ecart : piste.clientWidth * 0.8;
}

function carrGlisser(piste, delta, duree = 380) {
  const max = piste.scrollWidth - piste.clientWidth;
  const depart = piste.scrollLeft;
  const cible = Math.max(0, Math.min(max, depart + delta));
  if (Math.abs(cible - depart) < 1) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { piste.scrollLeft = cible; return; }
  const t0 = performance.now();
  const pas = (t) => {
    const k = Math.min(1, (t - t0) / duree);
    // Adoucissement aux deux bouts : ni départ ni arrêt secs.
    piste.scrollLeft = depart + (cible - depart) * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
    if (k < 1) requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}

// Les flèches disparaissent quand tout tient à l'écran, et se désactivent aux
// deux bouts. ⚠ Tolérance de 4 px et non 1 : au repos `scrollLeft` vaut 2 et
// non 0 — le retrait intérieur de la piste — et la flèche de gauche restait
// active alors qu'on était déjà au début.
function carrMaj(shell) {
  const piste = shell.querySelector("[data-piste]");
  if (!piste) return;
  const reste = piste.scrollWidth - piste.clientWidth;
  const rien = reste <= 4;
  const prec = shell.querySelector(".carr-prec"), suiv = shell.querySelector(".carr-suiv");
  if (prec) { prec.hidden = rien; prec.disabled = piste.scrollLeft <= 4; }
  if (suiv) { suiv.hidden = rien; suiv.disabled = piste.scrollLeft >= reste - 4; }
}

// Se remonte à chaque rendu, comme le reste : #world-main est refait de zéro.
function monterCarrousels() {
  document.querySelectorAll("#world-main [data-carrousel]").forEach((shell) => {
    if (shell.dataset.pret) return;
    shell.dataset.pret = "1";
    const piste = shell.querySelector("[data-piste]");
    if (!piste) return;
    piste.addEventListener("scroll", () => carrMaj(shell), { passive: true });
    shell.querySelectorAll("[data-carr]").forEach((b) => b.addEventListener("click", () => {
      carrGlisser(piste, Number(b.dataset.carr) * carrPas(piste));
    }));
    carrMaj(shell);
  });
}
// ⚠ Les flèches dépendent de la largeur : sans ce rappel, elles restent
// masquées après un agrandissement de fenêtre qui fait déborder la piste.
window.addEventListener("resize", () => {
  document.querySelectorAll("#world-main [data-carrousel]").forEach(carrMaj);
});

// ===================================================================
//  Frise « Notre histoire »
// ===================================================================
// Se remonte à chaque rendu, comme le bandeau : #world-main est refait de
// zéro et les écouteurs partent avec.
//
// ⚠ Le texte des sept entrées est TOUJOURS dans le document, un seul panneau
// visible à la fois via [hidden]. Rien n'est fabriqué au clic : sans
// JavaScript, ou si cette fonction échoue, le premier panneau reste lisible
// et les pastilles restent des boutons inertes — jamais une page vide.
function monterFrise() {
  const sec = document.querySelector("#world-main .hist");
  if (!sec || sec.dataset.monte) return;
  sec.dataset.monte = "1";

  const scroll = sec.querySelector(".hist-scroll");
  const fill = sec.querySelector(".hist-fill");
  const noeuds = [...sec.querySelectorAll(".hist-node")];
  const panneaux = [...sec.querySelectorAll(".hist-panel")];
  if (!noeuds.length) return;

  const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let actif = -1;

  // Amener la pastille dans la fenêtre quand la frise déborde (téléphone).
  // ⚠ Un seul défilement, et seulement si la pastille manque vraiment de
  // place : relancer un défilement doux pendant qu'un autre est en vol le
  // fait repartir — mesuré le 02.12.2026 sur les ancres du menu.
  //
  // ⚠⚠ Mesuré à la frame SUIVANTE. Un clic qui arrive pendant que la mise en
  // page se pose encore — chargement, changement de largeur de fenêtre — lit
  // sinon des dimensions périmées et ne bouge pas du tout : constaté une fois
  // au banc, sur un redimensionnement arrivé dans la même frame que le
  // chargement. Une frame d'attente coûte 16 ms et supprime le cas.
  const amener = (b) => {
    requestAnimationFrame(() => {
      const max = scroll.scrollWidth - scroll.clientWidth;
      if (max <= 1) return;                       // tout tient : rien à faire
      const r = b.getBoundingClientRect(), s = scroll.getBoundingClientRect();
      const marge = 28;
      if (r.left >= s.left + marge && r.right <= s.right - marge) return;
      // Hors de la fenêtre : on la CENTRE au lieu de la pousser contre le
      // bord. Collée au bord, la pastille suivante reste invisible et plus
      // rien ne dit qu'il y a une suite.
      const cible = scroll.scrollLeft + (r.left + r.width / 2) - (s.left + s.width / 2);
      scroll.scrollTo({ left: Math.max(0, Math.min(max, cible)), behavior: doux ? "smooth" : "auto" });
    });
  };

  const choisir = (n, bouger) => {
    if (n === actif) return;
    actif = n;
    noeuds.forEach((b, i) => {
      b.setAttribute("aria-selected", i === n);
      b.tabIndex = i === n ? 0 : -1;
    });
    panneaux.forEach((p, i) => {
      p.hidden = i !== n;
      if (i === n && doux) { p.classList.remove("hist-arrive"); void p.offsetWidth; p.classList.add("hist-arrive"); }
    });
    // L'axe se remplit jusqu'à la pastille choisie : le siècle avance avec
    // la lecture. C'est le seul moment composé de la section.
    fill.style.width = noeuds[n].style.left || "0%";
    if (bouger) amener(noeuds[n]);
  };

  noeuds.forEach((b, i) => {
    b.addEventListener("click", () => { choisir(i, true); b.focus(); });
    b.addEventListener("keydown", (e) => {
      const pas = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      let c = null;
      if (pas) c = (i + pas + noeuds.length) % noeuds.length;
      else if (e.key === "Home") c = 0;
      else if (e.key === "End") c = noeuds.length - 1;
      if (c === null) return;
      e.preventDefault();
      choisir(c, true);
      noeuds[c].focus();
    });
  });

  choisir(0, false);
}

function monterBandeauSocial() {
  const piste = document.querySelector(".insta-track");
  const scene = document.querySelector(".insta-stage");
  if (!piste || !scene) return;
  const vues = [...piste.querySelectorAll("li:not(.insta-clone) img")];
  const n = vues.length;
  if (!n) return;
  if (instaRecaler) removeEventListener("resize", instaRecaler);

  // La piste contient trois series : copie, serie reelle, copie. On demarre
  // sur la serie reelle (position n) pour que le cadre soit entoure de photos
  // des les deux cotes — sinon la gauche reste vide au chargement.
  let i = n;

  // Pas = largeur d'une vignette + espacement, lus au moment du calcul :
  // les deux dependent du viewport (clamp et gap en CSS).
  const pas = () => {
    const l = vues[0].getBoundingClientRect().width;
    const g = parseFloat(getComputedStyle(piste).gap) || 0;
    return l + g;
  };
  const placer = (anime) => {
    const l = vues[0].getBoundingClientRect().width;
    const x = scene.clientWidth / 2 - (i * pas() + l / 2);
    piste.style.transition = anime ? "transform .45s cubic-bezier(.4,0,.2,1)" : "none";
    if (anime) void piste.offsetWidth;   // force le recalcul, sinon la transition ne demarre pas
    piste.style.transform = `translateX(${x}px)`;
  };

  const aller = (d) => {
    // Repli AVANT de bouger, et non a la fin de l'animation precedente : rien ne
    // depend donc d'une minuterie ni d'un evenement de fin, qui se ratent ou se
    // font attendre (onglet en arriere-plan) et figeaient les fleches.
    // La vignette k et la vignette k+n portent la meme photo : se recaler d'une
    // serie, sans transition, ne se voit pas.
    if (i >= 2 * n) { i -= n; placer(false); }
    else if (i < n) { i += n; placer(false); }
    i += d;
    placer(true);
  };

  // .onclick et non addEventListener : remonter le bandeau ne doit pas
  // empiler un second ecouteur, qui ferait avancer de deux vignettes.
  const prec = document.querySelector(".insta-prev");
  const suiv = document.querySelector(".insta-next");
  if (prec) prec.onclick = () => aller(-1);
  if (suiv) suiv.onclick = () => aller(1);

  // Les images se chargent en differe : on replace des que les dimensions sont
  // connues, sinon le premier calage tombe a cote.
  const recaler = () => placer(false);
  vues.forEach((v) => v.complete || v.addEventListener("load", recaler, { once: true }));
  instaRecaler = recaler;
  addEventListener("resize", recaler);
  requestAnimationFrame(recaler);
}
monterBandeauSocial();

// ---- Bandeau social : les VRAIES publications ----
// La fonction edge « instagram » sert un cache des publications de
// @team_lausanne_academy. Le site ne parle jamais a Meta : le jeton reste
// cote serveur et Meta ne voit pas nos visiteurs.
//
// Le bandeau du HTML (photos du site) reste le repli, et il n'est remplace

(async () => {
  const piste = document.querySelector(".insta-track");
  if (!piste) return;
  const secours = piste.innerHTML;

  let posts = [];
  try {
    const r = await fetch("https://lnrmtwamuaqcubohontn.supabase.co/functions/v1/instagram");
    if (!r.ok) return;
    posts = ((await r.json()).posts || []).filter((p) => p && p.media_url && p.permalink);
  } catch (_e) { return; }          // hors ligne, panne : les photos restent

  // Moins de quatre publications ne remplissent pas la bande : on garde les
  // photos du site plutot que de montrer un bandeau clairsemé.
  if (posts.length < 4) return;

  // On ESSAIE une image avant de toucher au bandeau. Les adresses du CDN Meta
  // expirent toutes ensemble — elles viennent du meme appel — donc une seule
  // suffit a savoir. Sans cet essai, le repli ne se declenchait qu'au moment
  // ou la vignette entrait dans l'ecran (loading="lazy") : le bandeau se
  // remplacait sous les yeux du visiteur, en plein defilement.
  const charge = (url) => new Promise((ok) => {
    const t = new Image();
    const fin = (v) => { t.onload = t.onerror = null; ok(v); };
    t.onload = () => fin(true);
    t.onerror = () => fin(false);
    setTimeout(() => fin(false), 6000);      // CDN qui ne repond pas : on n'attend pas la page
    t.referrerPolicy = "no-referrer";
    t.src = url;
  });
  if (!(await charge(posts[0].media_url))) return;

  const img = (p) => `<img src="${p.media_url}" alt="" loading="lazy" referrerpolicy="no-referrer" />`;
  const clone = `<li class="insta-clone" aria-hidden="true">${posts.map(img).join("")}</li>`;
  const serie = posts.map((p) =>
    `<li><a href="${p.permalink}" target="_blank" rel="noopener">${img(p)}</a></li>`).join("");
  piste.innerHTML = clone + serie + clone;

  // Une vignette isolee qui ne charge pas (publication supprimee entre deux
  // rafraichissements) : on retire CETTE vignette, on ne refait pas tout le
  // bandeau. Et s'il n'en reste pas assez, on revient aux photos du site.
  piste.querySelectorAll("img").forEach((im) => im.addEventListener("error", () => {
    const li = im.closest("li");
    if (li && !li.classList.contains("insta-clone")) li.remove(); else im.remove();
    if (piste.querySelectorAll("li:not(.insta-clone)").length < 4) piste.innerHTML = secours;
    monterBandeauSocial();
  }, { once: true }));

  monterBandeauSocial();
})();

// ---- Formulaire « Nous ecrire » ----
// Il ne partait qu'a Netlify, dont les envois n'atterrissent que dans le tableau
// de bord de l'hebergeur — personne dans l'equipe ne les y lisait. Il ecrit
// desormais dans contact_messages, d'ou un declencheur les recopie dans la boite
// de la console (voir db/59_contact_vers_messagerie.sql).
// L'envoi a Netlify est conserve, mais au mieux : c'est l'ecriture en base qui
