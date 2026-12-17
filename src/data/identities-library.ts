import type { CulturalIdentity, IdentityPalette } from "./identity-types";

/**
 * BIBLIOTHÈQUE CULTURELLE — TCHAKAN IDENTITY COLLECTION
 *
 * Contenu issu d'une recherche documentaire (décembre 2026). Chaque information renvoie à ses sources ;
 * les sources « Wikipédia » sont des sources secondaires, à confirmer auprès d'institutions culturelles
 * ivoiriennes, de chercheurs ou de détenteurs de savoirs avant toute production textile.
 * Un champ à `null` = information NON vérifiée : elle s'affiche « à compléter », elle ne doit pas être devinée.
 *
 * Pour ajouter un peuple : copier une entrée, renseigner les champs sourcés, choisir une palette.
 * Pour ajouter le visuel central : renseigner `visual` (fichier dans /public/images/identites/<slug>/).
 */

const P = {
  ecru: { bg: "#F1EBDD", title: "#7A4A26", text: "#3B2616", accent: "#8C5A33" },
  beige: { bg: "#E4D5BC", title: "#5B3A1E", text: "#2E1E10", accent: "#7A5230" },
  ocre: { bg: "#E9C58E", title: "#6B3A12", text: "#2F1A08", accent: "#8A4B17" },
  terre: { bg: "#7A4A2A", title: "#F3E3C7", text: "#F7EBD6", accent: "#E9C58E" },
  brun: { bg: "#2E1F14", title: "#D9A86C", text: "#EADBC4", accent: "#C08A4E" },
  foret: { bg: "#245B37", title: "#E8DDBF", text: "#F1EBDD", accent: "#A8BD8C" },
  noir: { bg: "#171A17", title: "#E2C9A0", text: "#EDE6D6", accent: "#B98A55" },
  sauge: { bg: "#D6E4BE", title: "#245B37", text: "#1B2A1C", accent: "#397A45" },
} satisfies Record<string, IdentityPalette>;

const W = (title: string) => `Wikipédia FR – ${title} (source secondaire)`;

export const identityLibrary: CulturalIdentity[] = [
  /* ───────────────────────────── MANDÉ ───────────────────────────── */
  {
    slug: "gouro",
    name: "Gouro",
    altNames: ["Guro", "Kweni"],
    family: "Mandé",
    familyNote: "Langue gouro, mandée (branche Mandé-Sud selon Wikipédia, d'après Ethnologue).",
    regions: "Centre-ouest : Bouaflé, Zuénoula, Sinfra, Oumé, Vavoua",
    presentation:
      "Peuple de langue mandée du centre-ouest ivoirien. Les femmes gouro sont devenues l'un des principaux groupes de commerçantes de produits vivriers à Abidjan.",
    arts:
      "Les masques gouro sont réputés. On distingue des danses sacrées (Djè, Djin, Loh, Vroh) et des danses profanes masquées (Djéla, Flaly, Zaouli…). Une trilogie de masques sacrés réunit Zamble, son épouse Gu et Zauli ; les plus sacrés ne sortaient en public que pour les funérailles d'aînés importants (The Met).",
    centralElement: {
      name: "Zaouli — masque, musique et danse",
      description:
        "Musique et danse populaires des communautés gouro des départements de Bouaflé et Zuénoula, inspirées des masques Blou et Djela ; aussi appelé « Djela lou Zaouli » (« Zaouli, fille de Djela »), un hommage à la beauté féminine. Sept types de masques, chacun lié à une légende ; fonctions éducative, ludique, esthétique et de cohésion sociale. Inscrit en 2017 sur la Liste représentative du patrimoine culturel immatériel de l'UNESCO.",
      caution:
        "Patrimoine vivant, public et classé : à présenter comme tel. Ne pas le confondre avec Zauli, masque de la trilogie sacrée Zamble / Gu / Zauli, ni avec les danses sacrées.",
      source: "https://ich.unesco.org/en/RL/zaouli-popular-music-and-dance-of-the-guro-communities-in-cote-divoire-01255",
    },
    symbols: [],
    sources: [
      { label: "UNESCO PCI – Zaouli, musique et danse populaires des communautés gouro (2017)", url: "https://ich.unesco.org/en/RL/zaouli-popular-music-and-dance-of-the-guro-communities-in-cote-divoire-01255" },
      { label: "The Met – Masque Gu (Palani)", url: "https://metmuseum.org/art/collection/search/856902" },
      { label: W("Gouro (peuple)"), url: "https://fr.wikipedia.org/wiki/Gouro_(peuple)" },
    ],
    confidence: "élevée",
    notes: "La date d'origine du Zaouli (années 1950) n'est donnée que par Wikipédia ; la fiche UNESCO ne la précise pas.",
    palette: P.ocre,
    visual: null,
  },
  {
    slug: "dan",
    name: "Dan",
    altNames: ["Yacouba", "Yakouba", "Gio"],
    family: "Mandé",
    familyNote: "Langue dan, mandée.",
    regions: "Ouest : Man, Danané, Biankouma, Zouan-Hounien ; aussi Liberia et Guinée",
    presentation:
      "Peuple de langue mandée de l'ouest ivoirien, présent de part et d'autre de la frontière avec le Liberia et en Guinée. « Yacouba » est le nom le plus courant en Côte d'Ivoire.",
    arts:
      "Le masque dan (gle) désigne à la fois l'objet et l'esprit de la forêt qu'il incarne : l'esprit se révèle en rêve à un villageois, qui commande le masque à un sculpteur. Les Dan sont aussi réputés pour leurs grandes cuillers sculptées (Agnes Etherington Art Centre ; Cleveland Museum of Art).",
    centralElement: {
      name: "Cuiller de fête wunkirmian",
      description:
        "Grande cuiller sculptée, insigne d'honneur d'une femme reconnue pour ses talents agricoles et sa générosité, titrée wunkirle (« femme hospitalière »), et liée à la fête où elle reçoit de nombreux invités. Le cuilleron figure le ventre de l'esprit, « enceint de riz » (Cleveland Museum of Art).",
      caution:
        "La cuiller est réputée habitée par un esprit qui aide sa propriétaire : la présenter comme un insigne d'honneur, pas comme un ustensile décoratif. Les masques gle sont des esprits, et certains sont interdits à la vue des femmes : ne pas les utiliser comme motif.",
      source: "https://www.clevelandart.org/articles/honoring-women",
    },
    symbols: [],
    sources: [
      { label: "Cleveland Museum of Art – Honoring Women (cuiller dan)", url: "https://www.clevelandart.org/articles/honoring-women" },
      { label: "Agnes Etherington Art Centre – Masque dan deangle", url: "https://agnes.queensu.ca/?p=34923" },
      { label: W("Dan (peuple)"), url: "https://fr.wikipedia.org/wiki/Dan_(peuple)" },
    ],
    confidence: "élevée",
    notes: null,
    palette: P.noir,
    visual: null,
  },
  {
    slug: "malinke",
    name: "Malinké",
    altNames: ["Maninka"],
    family: "Mandé",
    familyNote: "Langues mandingues, en continuum avec le bambara et le dioula.",
    regions: "Nord-ouest (région d'Odienné) ; foyer d'origine : le Mandé (Mali, Guinée)",
    presentation:
      "Peuple mandingue dont le foyer est le Mandé, où Soundiata Keïta fonde l'empire du Mali après la bataille de Kirina (vers 1235). La société distingue notamment les nobles et les artisans et griots (nyamakala).",
    arts: "Les griots sont les gardiens des généalogies et les auteurs des chants de louange ; instruments : kora, balafon, n'goni, djembé. Confréries de chasseurs (dozo).",
    centralElement: {
      name: "Kora — l'instrument des griots",
      description: "Harpe-luth citée parmi les instruments des griots malinké, gardiens de la mémoire et des généalogies.",
      caution: null,
      source: "https://fr.wikipedia.org/wiki/Malink%C3%A9s",
    },
    symbols: [],
    sources: [{ label: W("Malinkés"), url: "https://fr.wikipedia.org/wiki/Malink%C3%A9s" }],
    confidence: "faible",
    notes: "Documentation peu centrée sur la Côte d'Ivoire : élément central à confirmer par une source muséale ou ivoirienne.",
    palette: P.terre,
    visual: null,
  },
  {
    slug: "dioula",
    name: "Dioula",
    altNames: ["Jula", "Juula"],
    family: "Mandé",
    familyNote:
      "« Dioula » désigne à l'origine les marchands musulmans de langue mandée, puis une langue véhiculaire. Origine commune avec les Malinké, mais identité distincte.",
    regions: "Nord et est : Kong, Bondoukou ; aussi Burkina Faso et Ghana",
    presentation:
      "Réseaux marchands musulmans (or, sel, kola, tissus). L'empire de Kong, fondé vers 1710 par Sékou Ouattara, diffuse l'islam et fait du dioula une langue véhiculaire ; Samory prend Kong en 1896.",
    arts: "Danses (sagbé, takpé, simpa, goumé…) et masque Dôh. Les mosquées de style soudanais du nord ivoirien sont inscrites au patrimoine mondial depuis 2021.",
    centralElement: {
      name: "Mosquées de style soudanais (Kong, Kouto, Kaouara…)",
      description:
        "Mosquées en terre de style soudano-sahélien (XVIIe–XIXe siècle), à contreforts et charpente saillante, inscrites au patrimoine mondial de l'UNESCO en 2021 comme témoins des échanges entre les aires culturelles gur et mandé.",
      caution: "Lieux de culte en activité et patrimoine partagé par plusieurs communautés : ne pas les attribuer aux seuls Dioula ; représentation architecturale respectueuse uniquement.",
      source: "https://whc.unesco.org/en/list/1648",
    },
    symbols: [],
    sources: [
      { label: "UNESCO – Mosquées de style soudanais du nord ivoirien (2021)", url: "https://whc.unesco.org/en/list/1648" },
      { label: W("Dioulas"), url: "https://fr.wikipedia.org/wiki/Dioulas" },
    ],
    confidence: "moyenne",
    notes: null,
    palette: P.beige,
    visual: null,
  },
  {
    slug: "gagou",
    name: "Gagou",
    altNames: ["Gban", "Gagu"],
    family: "Mandé",
    familyNote: "Langue gban, mandée (Mandé-Sud selon l'usage courant ; la classification interne varie selon les sources).",
    regions: "Centre-ouest : département d'Oumé (Diégonéfla, Tonla, Guépahouo)",
    presentation: null,
    arts: null,
    centralElement: null,
    symbols: [],
    sources: [
      { label: W("Gagou (peuple)"), url: "https://fr.wikipedia.org/wiki/Gagou_(peuple)" },
      { label: "Wikipédia EN – Gban language (source secondaire)", url: "https://en.wikipedia.org/wiki/Gban_language" },
    ],
    confidence: "faible",
    notes: "Aucune donnée fiable trouvée sur l'histoire et les arts. Piste : B. Holas, Le Gagou, 1975.",
    palette: P.sauge,
    visual: null,
  },

  /* ────────────────────────────── KROU ───────────────────────────── */
  {
    slug: "bete",
    name: "Bété",
    altNames: [],
    family: "Krou",
    familyNote: "Langues bété, de la famille krou ; branches est (Gagnoa) et ouest (Daloa, Guibéroua).",
    regions: "Centre-ouest : Gagnoa, Daloa, Issia, Soubré, Guibéroua",
    presentation:
      "Société organisée en conseils d'anciens et chefferies segmentaires. Ouvrage de référence : J.-P. Dozon, La société bété (1985).",
    arts:
      "Danse et chant rythment la vie sociale (alloukou, ziglibithy, gbégbé…). Les masques sont présents vers Daloa et Issia, mais pas chez les Bété de Gagnoa ; masques à cornes et mâchoires saillantes (gela / glaè).",
    centralElement: {
      name: "Masque gela (glaè)",
      description:
        "Masque à cornes et mâchoires menaçantes, porté par les jeunes hommes les plus courageux ; il préside les fêtes de masques pour apporter richesse et prospérité (The Met).",
      caution:
        "Son statut sacré grandit au fil des générations de porteurs : ne pas l'utiliser comme simple décor ; préférer une évocation abstraite validée par des détenteurs de la tradition.",
      source: "https://www.metmuseum.org/art/collection/search/50003568",
    },
    symbols: [],
    sources: [
      { label: "The Met – Masque gela / glaè", url: "https://www.metmuseum.org/art/collection/search/50003568" },
      { label: "Pacific Lutheran University – Masque bété", url: "https://plu.edu/africanartcollection/masks/gre-mask" },
      { label: W("Bétés"), url: "https://fr.wikipedia.org/wiki/B%C3%A9t%C3%A9s" },
    ],
    confidence: "moyenne",
    notes: "Les sources se contredisent sur l'origine des Bété : elle n'est pas reprise ici. C'est aussi la langue dont vient le mot TCHAKAN.",
    palette: P.foret,
    visual: null,
  },
  {
    slug: "dida",
    name: "Dida",
    altNames: [],
    family: "Krou",
    familyNote: "Langue dida (krou).",
    regions: "Sud : Divo, Lakota, Guitry, Zikisso, vers Fresco",
    presentation:
      "Peuple krou du sud ivoirien, réputé pour sa diplomatie : pactes de paix et de non-agression, alliances avec plusieurs peuples voisins.",
    arts: "Pagnes de raphia teints par ligature, danse agbagningnin, festival Djaka, musique funéraire.",
    centralElement: {
      name: "Pagne de prestige en raphia teint",
      description:
        "Raphia tissé à la main, teint par ligature en trois bains successifs (jaune, rouge, noir), qui donnent des formes organiques sur fond sombre et un relief ondulé. Signe de richesse et de rang, porté ou exposé lors des mariages, naissances et grandes funérailles (Dallas Museum of Art ; The Met).",
      caution: null,
      source: "https://artsandculture.google.com/asset/prestige-panel/hQH3tu4NIkKKPQ",
    },
    symbols: [],
    sources: [
      { label: "Dallas Museum of Art (Google Arts & Culture) – Panneau de prestige dida", url: "https://artsandculture.google.com/asset/prestige-panel/hQH3tu4NIkKKPQ" },
      { label: "The Met – Pagne d'homme dida", url: "https://www.metmuseum.org/art/collection/search/320517" },
      { label: W("Didas"), url: "https://fr.wikipedia.org/wiki/Didas" },
    ],
    confidence: "élevée",
    notes: null,
    palette: P.brun,
    visual: null,
  },
  {
    slug: "we",
    name: "Wè",
    altNames: ["Wé", "Guéré", "Wobé"],
    family: "Krou",
    familyNote: "Guéré et Wobé forment un seul peuple et une seule langue ; la distinction remonte à l'administration coloniale.",
    regions: "Ouest : Moyen-Cavally (Duékoué, Guiglo, Toulepleu) ; aussi Liberia",
    presentation: "Société villageoise et agricole, d'organisation clanique et communautaire.",
    arts:
      "Masques portés par des hommes lors des semailles et récoltes du riz, des funérailles et des initiations ; masques féminins sereins, ornés de scarifications courbes, clochettes, perles et cheveux tressés (Allen Memorial Art Museum ; Princeton).",
    centralElement: {
      name: "Masque féminin wè",
      description:
        "Les esprits de la forêt choisissent en rêve d'être représentés par un masque masculin ou féminin ; le masque féminin, serein, sort lors des cérémonies du riz, des funérailles et des initiations (Allen Memorial Art Museum, Oberlin).",
      caution: "Objet chargé de puissance selon le musée : ne pas l'utiliser comme simple décor.",
      source: "https://allenartcollection.oberlin.edu/objects/1944/",
    },
    symbols: [],
    sources: [
      { label: "Allen Memorial Art Museum (Oberlin) – Masque wè", url: "https://allenartcollection.oberlin.edu/objects/1944/" },
      { label: "Princeton University Art Museum – Masque wè", url: "https://artmuseum.princeton.edu/art/collections/objects/137407" },
      { label: W("Wés"), url: "https://fr.wikipedia.org/wiki/W%C3%A9s" },
    ],
    confidence: "moyenne",
    notes: "Danses wè non documentées dans les sources consultées. Piste : A. Gnonsoa, Les masques Wè (1979).",
    palette: P.ecru,
    visual: null,
  },
  {
    slug: "godie",
    name: "Godié",
    altNames: [],
    family: "Krou",
    familyNote: "Variété krou, rattachée à la branche ouest du bété (Glottolog).",
    regions: "Sud-ouest : Sassandra, Fresco, Guéyo",
    presentation: "Peuple krou proche des Dida, Bété, Wè et Néyo.",
    arts: null,
    centralElement: null,
    symbols: [],
    sources: [{ label: W("Godiés"), url: "https://fr.wikipedia.org/wiki/Godi%C3%A9s" }],
    confidence: "faible",
    notes: "Aucune source muséale ou académique trouvée ; aucun objet emblématique vérifié.",
    palette: P.ocre,
    visual: null,
  },
  {
    slug: "kroumen",
    name: "Kroumen",
    altNames: ["Krou", "Kru"],
    family: "Krou",
    familyNote: "« Kroumen » désigne aussi, historiquement, les marins et dockers krou employés sur les navires.",
    regions: "Sud-ouest : Tabou, Sassandra ; aussi Liberia",
    presentation:
      "Du XVIe au XXe siècle, des Krou sont employés comme marins, porteurs, navigateurs et interprètes à bord des navires de la côte ouest-africaine.",
    arts: null,
    centralElement: null,
    symbols: [],
    sources: [
      { label: W("Kroumen"), url: "https://fr.wikipedia.org/wiki/Kroumen" },
      { label: "Wikipédia EN – Kru people (source secondaire)", url: "https://en.wikipedia.org/wiki/Kru_people" },
    ],
    confidence: "faible",
    notes: "Ambiguïté entre le peuple kroumen et l'ensemble krou. Arts non documentés.",
    palette: P.ocre,
    visual: null,
  },

  /* ───────────────────────────── AKAN ────────────────────────────── */
  {
    slug: "baoule",
    name: "Baoulé",
    altNames: ["Baule"],
    family: "Akan",
    familyNote: "Langue baoulé : tano central (akan).",
    regions: "Centre : Bouaké, Yamoussoukro, Sakassou, Tiébissou",
    presentation:
      "Installés au XVIIIe siècle entre le Bandama et la Comoé sous la conduite de la reine Abla Pokou, fondatrice du royaume baoulé, resté indépendant jusqu'en 1893.",
    arts:
      "Sculpture figurative, masques de divertissement (goli, mblo) et masques sacrés réservés aux hommes, poids à peser l'or, orfèvrerie, pagnes tissés par les hommes.",
    centralElement: {
      name: "Masque-portrait mblo",
      description:
        "Masques utilisés dans des danses de divertissement et considérés comme les portraits de personnes connues ; peau lustrée, front haut et yeux baissés traduisent santé, intelligence et admiration (Cleveland Museum of Art).",
      caution:
        "Le mblo est le portrait d'une personne réelle : à évoquer plutôt qu'à reproduire. Ne pas le confondre avec le bo nun amuin, interdit à la vue des femmes et des non-initiés, ni avec les figures blolo bla / blolo bian, objets de dévotion privée.",
      source: "https://clevelandart.org/art/1974.203",
    },
    symbols: [],
    sources: [
      { label: "Cleveland Museum of Art – Masque-portrait mblo", url: "https://clevelandart.org/art/1974.203" },
      { label: "Agnes Etherington – Masque kple kple (goli)", url: "https://agnes.queensu.ca/explore/collections/object/face-mask-kple-kple/" },
      { label: "Lowe Art Museum – Masque-heaume bo nun amuin", url: "https://emuseum.miami.edu/objects/18560/helmet-mask-bo-nun-amuin" },
      { label: W("Baoulés"), url: "https://fr.wikipedia.org/wiki/Baoul%C3%A9s" },
    ],
    confidence: "élevée",
    notes: "Aucun usage des symboles adinkra par les Baoulé n'est documenté dans les sources consultées.",
    palette: P.ecru,
    visual: null,
  },
  {
    slug: "agni",
    name: "Agni",
    altNames: ["Anyi", "Sanwi", "Indénié"],
    family: "Akan",
    familyNote: "Langue anyin, akan (tano central).",
    regions: "Est et sud-est : Abengourou, Aboisso, Bongouanou, Krinjabo ; aussi Ghana",
    presentation:
      "Arrivés au début du XVIIIe siècle depuis l'Aowin (actuel Ghana), ils fondent notamment les royaumes du Sanwi, de l'Indénié et du Moronou. Chefferie héréditaire de type akan.",
    arts: "Têtes et figures funéraires en terre cuite (mma) de la région de Krinjabo.",
    centralElement: {
      name: "Tête commémorative en terre cuite (mma)",
      description:
        "Les mma représentent des membres défunts de la royauté ; modelées par des femmes, elles étaient disposées par rang dans un « village des mma » près du village et sollicitées pour la protection et la fécondité (Agnes Etherington Art Centre).",
      caution: "Objets funéraires liés au culte des ancêtres royaux : évocation respectueuse de la mémoire uniquement, jamais en décor.",
      source: "https://agnes.queensu.ca/explore/collections/object/memorial-head-mma-2/",
    },
    symbols: [],
    sources: [
      { label: "Agnes Etherington – Tête commémorative mma", url: "https://agnes.queensu.ca/explore/collections/object/memorial-head-mma-2/" },
      { label: "Brooklyn Museum – Tête funéraire mma", url: "https://www.brooklynmuseum.org/objects/94870" },
      { label: W("Agni (peuple)"), url: "https://fr.wikipedia.org/wiki/Agni_(peuple)" },
    ],
    confidence: "élevée",
    notes: "Textiles agni et usage des adinkra non vérifiés.",
    palette: P.terre,
    visual: null,
  },
  {
    slug: "abron",
    name: "Abron",
    altNames: ["Bono", "Brong"],
    family: "Akan",
    familyNote: "Langue abron (variété bono du twi, akan).",
    regions: "Est : Bondoukou, Tanda, Koun-Fao ; majoritairement au Ghana",
    presentation:
      "Venus du Ghana, ils atteignent la région de Bondoukou et y fondent le royaume abron du Gyaman (E. Terray, Une histoire du royaume abron du Gyaman, 1995). Succession matrilinéaire.",
    arts: "Danse adowa, tambours, fête de l'igname, littérature orale.",
    centralElement: null,
    symbols: [
      {
        name: "Adinkra (tradition orale d'origine gyaman)",
        meaning:
          "Une tradition orale attribue la création des symboles adinkra au roi Adinkra du Gyaman ; cette origine est contestée. L'usage actuel par les Abron de Côte d'Ivoire n'est pas documenté.",
        source: "https://en.wikipedia.org/wiki/Adinkra_symbols",
      },
    ],
    sources: [
      { label: W("Abrons"), url: "https://fr.wikipedia.org/wiki/Abrons" },
      { label: "Wikipédia EN – Adinkra symbols (source secondaire)", url: "https://en.wikipedia.org/wiki/Adinkra_symbols" },
    ],
    confidence: "moyenne",
    notes: null,
    palette: P.ocre,
    visual: null,
  },
  {
    slug: "attie",
    name: "Attié",
    altNames: ["Akyé (autodésignation)", "Atyé", "Akié"],
    family: "Kwa lagunaire",
    familyNote: "Souvent rattachés aux Akan, mais la langue attié est classée parmi les langues lagunaires (kwa), hors du groupe tano/akan.",
    regions: "Sud-est, au nord d'Abidjan : Anyama, Adzopé, Akoupé, Alépé",
    presentation:
      "Trois grands groupes : Nindin, Bodin et Kétin. Les hommes se répartissent en classes d'âge, et une « fête des générations » marque la transmission des responsabilités.",
    arts: null,
    centralElement: null,
    symbols: [],
    sources: [
      { label: W("Attié (peuple)"), url: "https://fr.wikipedia.org/wiki/Atti%C3%A9_(peuple)" },
      { label: "Wikipédia EN – Potou–Tano languages (source secondaire)", url: "https://en.wikipedia.org/wiki/Potou%E2%80%93Tano_languages" },
    ],
    confidence: "moyenne",
    notes: "« Attié » et « Akyé » désignent le même peuple : une seule fiche.",
    palette: P.sauge,
    visual: null,
  },
  {
    slug: "ebrie",
    name: "Ébrié",
    altNames: ["Tchaman", "Atchan"],
    family: "Kwa lagunaire",
    familyNote: "Langue de la branche potou, distincte de la branche tano (akan). Souvent classés parmi les « Akan lagunaires ».",
    regions: "Sud : lagune Ébrié, Abidjan, Bingerville",
    presentation:
      "Autodésignation : Tchaman. Société de générations : quatre générations (Blessoué, Gnando, Dougbo, Tchagba) composées de classes d'âge ; la fête de génération (Fatchué) a lieu tous les quinze ans.",
    arts: "Hochets, cloches, trompes, lamellophones et tambours, dont le tambour parleur Djidji Ayôkwé.",
    centralElement: {
      name: "Djidji Ayôkwé — le tambour parleur",
      description:
        "Tambour de 430 kg servant à transmettre des messages et à alerter les villages. Confisqué en 1916 par l'administration coloniale, conservé à Paris puis au musée du quai Branly ; sa restitution à la Côte d'Ivoire a été autorisée en 2025 et l'acte de transfert signé le 20 février 2026.",
      caution:
        "Bien patrimonial restitué et symbole communautaire atchan : obtenir l'accord des autorités coutumières ou du Musée des civilisations de Côte d'Ivoire avant toute représentation commerciale.",
      source: "https://www.culture.gouv.fr/actualites/un-tresor-culturel-restitue-a-la-cote-d-ivoire",
    },
    symbols: [],
    sources: [
      { label: "Ministère de la Culture (France) – Un trésor culturel restitué à la Côte d'Ivoire (2026)", url: "https://www.culture.gouv.fr/actualites/un-tresor-culturel-restitue-a-la-cote-d-ivoire" },
      { label: W("Ébriés"), url: "https://fr.wikipedia.org/wiki/%C3%89bri%C3%A9s" },
    ],
    confidence: "élevée",
    notes: null,
    palette: P.noir,
    visual: null,
  },
  {
    slug: "aboure",
    name: "Abouré",
    altNames: ["Abure"],
    family: "Akan",
    familyNote: "Langue tano occidental : akanique au sens large ; peuple « lagunaire » par sa géographie.",
    regions: "Sud-est : Bonoua, Grand-Bassam, Moossou",
    presentation:
      "Royaume constitué autour de Bonoua. Société matrilinéaire dirigée par un roi ; classes d'âge aux fonctions sociales et militaires.",
    arts: "Popo Carnaval de Bonoua, issu de la fête des ignames ; danse fôkwé.",
    centralElement: null,
    symbols: [],
    sources: [{ label: W("Abourés"), url: "https://fr.wikipedia.org/wiki/Abour%C3%A9s" }],
    confidence: "moyenne",
    notes: "Le Popo Carnaval pourrait servir de thème central, à condition de mieux le sourcer.",
    palette: P.beige,
    visual: null,
  },

  /* ──────────────────────── GUR (VOLTAÏQUE) ──────────────────────── */
  {
    slug: "senoufo",
    name: "Sénoufo",
    altNames: ["Senufo", "Siena"],
    family: "Gur",
    familyNote: "Langues sénoufo, du groupe gur (voltaïque).",
    regions: "Nord : Korhogo, Ferkessédougou, Boundiali, Tengréla ; aussi Mali et Burkina Faso",
    presentation:
      "Une trentaine de sous-groupes, dont les Tagbana. Villages dirigés par des conseils d'anciens ; l'initiation du Poro joue un rôle central, sous des formes plus variées qu'on ne l'a longtemps décrit (S. Gagliardi, The Met).",
    arts:
      "Masques kpeliye'e à franges de raphia portés aux funérailles, masques-heaumes zoomorphes, toiles peintes de Korhogo, et le balafon, inscrit au patrimoine immatériel de l'UNESCO.",
    centralElement: {
      name: "Balafon sénoufo",
      description:
        "Xylophone pentatonique de 11 à 21 lames de bois : il anime les fêtes, accompagne prières, musique funéraire et rites agricoles, et transmet les valeurs communautaires. Inscrit par l'UNESCO en 2012 pour la Côte d'Ivoire.",
      caution:
        "Le balafon est aussi joué lors d'initiations : représenter l'instrument dans son contexte festif. Les masques kpeliye'e et les objets liés au Poro sont à exclure de tout usage décoratif.",
      source: "https://ich.unesco.org/en/decisions/7.COM/11.21",
    },
    symbols: [
      { name: "Pintade (toile de Korhogo)", meaning: "Beauté féminine (source tertiaire, à confirmer).", source: "https://en.wikipedia.org/wiki/Korhogo_cloth" },
      { name: "Caméléon (toile de Korhogo)", meaning: "La mort (source tertiaire, à confirmer).", source: "https://en.wikipedia.org/wiki/Korhogo_cloth" },
      { name: "Calao", meaning: "Fécondité, savoir, retenue (source secondaire).", source: "https://fr.wikipedia.org/wiki/S%C3%A9noufos" },
    ],
    sources: [
      { label: "UNESCO – Balafon sénoufo (décision 7.COM 11.21, 2012)", url: "https://ich.unesco.org/en/decisions/7.COM/11.21" },
      { label: "The Met – Senufo Arts and Poro Initiation (S. Gagliardi)", url: "https://www.metmuseum.org/essays/senufo-arts-and-poro-initiation-in-northern-cote-divoire" },
      { label: "Agnes Etherington – Masque kpeliye'e", url: "https://agnes.queensu.ca/explore/collections/object/face-mask-kpeliyee/" },
      { label: W("Sénoufos"), url: "https://fr.wikipedia.org/wiki/S%C3%A9noufos" },
    ],
    confidence: "élevée",
    notes: null,
    palette: P.ecru,
    visual: null,
  },
  {
    slug: "tagbana",
    name: "Tagbana",
    altNames: ["Tagwana"],
    family: "Gur",
    familyNote: "Sous-groupe sénoufo (langue sénoufo).",
    regions: "Centre-nord : Katiola, Fronan, Niakaramandougou",
    presentation:
      "Repoussés vers la vallée du Bandama par les migrants baoulé au milieu du XVIIIe siècle, puis soumis à l'empire de Samory (1878–1898). Société en tribus et clans.",
    arts: null,
    centralElement: null,
    symbols: [],
    sources: [{ label: W("Tagbanas"), url: "https://fr.wikipedia.org/wiki/Tagbanas" }],
    confidence: "faible",
    notes: "Sous-groupe sénoufo, et non peuple gur distinct. Poterie de Katiola et masques tagbana non vérifiés.",
    palette: P.terre,
    visual: null,
  },
  {
    slug: "lobi",
    name: "Lobi",
    altNames: [],
    family: "Gur",
    familyNote: "Langue lobiri (gur).",
    regions: "Nord-est : Bouna ; surtout Burkina Faso et Ghana",
    presentation:
      "Société sans autorité politique centralisée ; villages organisés autour d'un autel de la terre. Migration depuis le nord du Ghana vers 1770, commémorée par l'initiation djôrô, tenue tous les sept ans.",
    arts: "Statuaire et autels ; maisons en terre (soukala) à terrasses.",
    centralElement: {
      name: "Figure bateba",
      description:
        "Figures sculptées considérées comme des esprits protecteurs de la maison : placées sur un autel domestique, elles reçoivent des offrandes et agissent contre ce qui menace la famille (Pacific Lutheran University).",
      caution: "Objets d'autel, traités comme des êtres vivants : usage décoratif à éviter. Pour un print, l'architecture soukala serait une meilleure piste, à sourcer.",
      source: "https://www.plu.edu/africanartcollection/learn-more-lobi-1/",
    },
    symbols: [],
    sources: [
      { label: "Pacific Lutheran University – Learn more: Lobi", url: "https://www.plu.edu/africanartcollection/learn-more-lobi-1/" },
      { label: W("Lobi (peuple)"), url: "https://fr.wikipedia.org/wiki/Lobi_(peuple)" },
    ],
    confidence: "moyenne",
    notes: null,
    palette: P.beige,
    visual: null,
  },
  {
    slug: "koulango",
    name: "Koulango",
    altNames: ["Kulango"],
    family: "Gur",
    familyNote: "Langue koulango (gur).",
    regions: "Nord-est : Bouna, Bondoukou",
    presentation:
      "Le royaume koulango de Bouna, fondé au début du XVIIe siècle, est présenté comme le premier État centralisé formé dans les limites actuelles de la Côte d'Ivoire (J.-L. Boutillier, 1993).",
    arts: null,
    centralElement: null,
    symbols: [],
    sources: [{ label: W("Koulango (peuple)"), url: "https://fr.wikipedia.org/wiki/Koulango_(peuple)" }],
    confidence: "faible",
    notes: "Arts peu documentés. Piste : travaux d'Aka Konin sur les instruments de musique.",
    palette: P.sauge,
    visual: null,
  },
  {
    slug: "birifor",
    name: "Birifor",
    altNames: [],
    family: "Gur",
    familyNote: "Rattachement gur indiqué par des sources secondaires uniquement.",
    regions: "Surtout nord du Ghana et sud du Burkina Faso ; présence au nord de la Côte d'Ivoire",
    presentation: null,
    arts: null,
    centralElement: null,
    symbols: [],
    sources: [{ label: "Wikipédia EN – Birifor people (source secondaire)", url: "https://en.wikipedia.org/wiki/Birifor_people" }],
    confidence: "faible",
    notes: "Présence ivoirienne marginale et très peu documentée : fiche à compléter avec une source spécialisée, ou à retirer.",
    palette: P.foret,
    visual: null,
  },

  /* ─────────────── Peuples ajoutés depuis les prints TCHAKAN ─────────────── */
  {
    slug: "lorhon",
    name: "Lorhon",
    altNames: ["Loron", "Tenbo", "Teguessie", "Thuuna"],
    family: "Gur",
    familyNote: "Langue téén, classée gur ; lexique apparenté au koulango de Bouna. Culture proche des Lobi, mais langue distincte.",
    regions: "Nord-est : sous-préfecture de Téhini (environ 70 %) ; aussi province du Poni, région de Gaoua (Burkina Faso)",
    presentation:
      "Environ 10 000 personnes. Il y a environ 250 ans, des guerres les auraient poussés à quitter la région de Bouna et à remonter la Volta Noire (Mouhoun) jusqu'à la région de l'actuelle Gaoua ; ils ont ensuite adopté de nombreuses coutumes lobi (Leenhouts et Person, 1977, cités par Wikipédia).",
    arts: null,
    centralElement: null,
    symbols: [],
    sources: [
      { label: "Wikipédia EN – Loron people (source secondaire)", url: "https://en.wikipedia.org/wiki/Loron_people" },
      { label: "Wikipédia EN – Lorhon language (source secondaire)", url: "https://en.wikipedia.org/wiki/Lorhon_language" },
    ],
    confidence: "faible",
    notes: "Le cauri du print n'est pas documenté comme symbole propre aux Lorhon. Le nom « Téhinsé » n'apparaît dans aucune source consultée.",
    palette: P.ecru,
    visual: null,
  },
  {
    slug: "peul",
    name: "Peul",
    altNames: ["Fulɓe (pluriel)", "Pullo (singulier)", "Foulani", "Fula", "Fellata"],
    family: "Atlantique",
    familyNote: "Le peul (pulaar, fulfulde) est usuellement classé parmi les langues atlantiques (à confirmer par une source linguistique).",
    regions: "Une quinzaine de pays d'Afrique de l'Ouest et du Sahel ; en Côte d'Ivoire, surtout le nord",
    presentation:
      "Peuple traditionnellement pasteur. En Côte d'Ivoire, l'immigration d'éleveurs peuls vers le nord commence dans les années 1930 et s'accélère avec les sécheresses des années 1970–1980.",
    arts: null,
    centralElement: {
      name: "Tengada — le chapeau conique peul",
      description: "Chapeau traditionnel de forme conique, en paille, porté par les hommes nomades et souvent orné d'une plume d'autruche. Aucune signification symbolique documentée n'a été trouvée.",
      caution: null,
      source: "https://fr.wikipedia.org/wiki/Peuls",
    },
    symbols: [],
    sources: [{ label: W("Peuls"), url: "https://fr.wikipedia.org/wiki/Peuls" }],
    confidence: "moyenne",
    notes: "Les chiffres de population varient selon les sections de la source (40 à 65 millions dans l'introduction).",
    palette: P.ocre,
    visual: null,
  },
  {
    slug: "koro",
    name: "Koro",
    altNames: [],
    family: "Mandé",
    familyNote: "Langue koro (ISO kfo), famille mandé, branche mandingue (Glottolog).",
    regions: "Centre-nord : Korodougou — Tiéningboué, Bouandougou, Marandallah (département de Mankono)",
    presentation:
      "Environ 125 villages et 20 000 habitants. Longtemps assimilés aux Koyaka de Mankono, les Koro affirment aujourd'hui leur identité propre (Agence ivoirienne de presse, 2024).",
    arts:
      "Le Migaro désigne, dans le calendrier koro, la période des mariages qui suit le ramadan ; un festival du même nom valorise la culture koro (4e édition en juin 2024 à Tiéningboué : sport, concours de contes, panels).",
    centralElement: null,
    symbols: [],
    sources: [
      { label: "AIP – Un festival pour promouvoir la valorisation du peuple koro (2024)", url: "https://www.aip.ci/77598/cote-divoire-aip-un-festival-pour-promouvoir-la-valorisation-du-peuple-koro-et-sa-richesse-culturelle-commissaire-generale-adjoint/" },
      { label: "Glottolog – Koro (Côte d'Ivoire)", url: "https://glottolog.org/resource/languoid/id/koro1306" },
    ],
    confidence: "moyenne",
    notes: "L'instrument à cordes du print n'est pas documenté chez les Koro. L'appellation « Korokan » n'a pas été trouvée. À ne pas confondre avec la sous-préfecture de Koro (Bafing).",
    palette: P.beige,
    visual: null,
  },
];
