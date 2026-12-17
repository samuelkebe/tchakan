import type { IdentityPrint, IdentityVisual } from "./identity-types";

/**
 * Prints TCHAKAN Identity existants (hoodies publiés sur la page Facebook de la marque, album pcb.1419154433724936).
 * - `text` : transcription fidèle du texte imprimé au dos (fautes comprises), pour référence.
 * - `review` : vérification documentaire de ce texte. Le texte imprimé n'est PAS utilisé comme source :
 *   les fiches s'appuient sur les sources citées dans identities-library.ts.
 * - L'objet central a été détouré depuis la photo du print (public/images/identites/<slug>/objet.webp).
 */

const FB = (fbid: string) => `https://www.facebook.com/photo?fbid=${fbid}&set=pcb.1419154433724936`;

export const identityPrints: Record<string, IdentityPrint> = {
  lobi: {
    src: "/images/identites/lobi/print.jpg",
    sourceUrl: FB("1419153587058354"),
    objectName: "Arc, flèches et carquois",
    text: [
      "Les Lobis constituent un peuple d'Afrique de l'Ouest présent au sud-ouest du Burkina Faso, au nord-ouest du Ghana et au nord-est de la Côte d'Ivoire. Leur origine est connue au travers de récits oraux, leur migration serait partie de l'actuel nord Ghana, traversant la région de Wa et la Volta noire, au XVIIIe siècle.",
      "Aujourd'hui, les populations du royaume Lobi sont essentiellement connues et appréciées pour leur art du statuaire et leurs autels. Pourtant, leur culture ne se limite pas à cet aspect formel et matériel. Leur cosmogonie et cultes sont autant d'éléments originaux dans la mosaïque de cultures des groupes de populations d'Afrique de l'Ouest.",
    ],
    review: [
      {
        "status": "vérifié",
        "claim": "sud-ouest du Burkina Faso, nord-ouest du Ghana et nord-est de la Côte d'Ivoire",
        "note": "Conforme à la source.",
        "source": "https://fr.wikipedia.org/wiki/Lobi_(peuple)"
      },
      {
        "status": "vérifié",
        "claim": "migration depuis le nord du Ghana, par Wa et la Volta noire, au XVIIIe siècle",
        "note": "Vers 1770 selon la source.",
        "source": "https://fr.wikipedia.org/wiki/Lobi_(peuple)"
      },
      {
        "status": "vérifié",
        "claim": "art du statuaire et autels",
        "note": "Conforme.",
        "source": "https://fr.wikipedia.org/wiki/Lobi_(peuple)"
      },
      {
        "status": "à corriger",
        "claim": "royaume Lobi",
        "note": "Société sans pouvoir centralisé : écrire « les populations lobi ».",
        "source": "https://fr.wikipedia.org/wiki/Lobi_(peuple)"
      },
      {
        "status": "vérifié",
        "claim": "arc et carquois (objet central)",
        "note": "Les Lobi « ne se séparaient jamais de leurs arcs et carquois » ; un « chef de l'arc » dirigeait guerre et chasse.",
        "source": "https://fr.wikipedia.org/wiki/Lobi_(peuple)"
      }
    ],
  },
  lorhon: {
    src: "/images/identites/lorhon/print.jpg",
    sourceUrl: FB("1419153600391686"),
    objectName: "Cauri",
    text: [
      "Le peuple Lorhon, également connu sous le nom de Téhinsé, est une communauté autochtone d'Afrique de l'Ouest établie à cheval entre le sud-ouest du Burkina Faso et le nord-est de la Côte d'Ivoire.",
      "Reconnus comme les premiers occupants et propriétaires terriens de la région de Gaoua, les Lorhon possèdent une histoire ancrée dans la traversée du fleuve Mouhoun. Bien qu'ils partagent de fortes similarités culturelles avec leurs voisins Lobis, ils se distinguent par une langue et une identité propre.",
    ],
    review: [
      {
        "status": "non vérifié",
        "claim": "également connu sous le nom de Téhinsé",
        "note": "Les sources donnent Loron, Tenbo, Teguessie, Thuuna."
      },
      {
        "status": "vérifié",
        "claim": "à cheval entre le sud-ouest du Burkina Faso et le nord-est de la Côte d'Ivoire",
        "note": "Téhini (CI) et Poni (BF).",
        "source": "https://en.wikipedia.org/wiki/Loron_people"
      },
      {
        "status": "non vérifié",
        "claim": "premiers occupants et propriétaires terriens de la région de Gaoua",
        "note": "Les sources indiquent seulement leur installation dans la région de Gaoua."
      },
      {
        "status": "à corriger",
        "claim": "traversée du fleuve Mouhoun",
        "note": "Les sources parlent d'une remontée le long du Mouhoun (Volta Noire) depuis la région de Bouna, il y a environ 250 ans.",
        "source": "https://en.wikipedia.org/wiki/Loron_people"
      },
      {
        "status": "vérifié",
        "claim": "proches des Lobi, avec une langue et une identité propres",
        "note": "Langue téén, apparentée au koulango.",
        "source": "https://en.wikipedia.org/wiki/Loron_people"
      },
      {
        "status": "non vérifié",
        "claim": "cauri (objet central)",
        "note": "Aucune signification propre aux Lorhon n'est documentée."
      }
    ],
  },
  peul: {
    src: "/images/identites/peul/print.jpg",
    sourceUrl: FB("1419153630391683"),
    objectName: "Chapeau conique peul",
    text: [
      "Les Peuls, qui s'identifient sous le nom de Fulbe au singulier Pullo et sont également appelés Foulani, fula ou Fellata selon les régions, constituent un peuple traditionnellement pasteur établi dans une quinzaine de pays de l'Afrique de l'Ouest et de la bande sahélo-saharienne. Leur population totale est estimée entre 40 et 65 millions de personnes. Ils communiquent en peul, une langue localement désignée sous le nom de pulaar au Sénégal ou de fulfulde au Cameroun. Les Peuls sont particulièrement nombreux au Nigeria, au Niger, dans le nord et l'ouest du Cameroun, au Mali, au Sénégal, en Mauritanie et en Guinée. On les retrouve également au Tchad, en Gambie, au Burkina Faso, au Bénin, en Guinée-Bissau, en Sierra Leone, au Ghana, en Côte d'Ivoire, au Togo, au Soudan, ainsi qu'en France en raison des flux migratoires amorcés depuis le milieu du XXe siècle.",
    ],
    review: [
      {
        "status": "à corriger",
        "claim": "Fulbe au singulier Pullo",
        "note": "Écrire : « Fulɓe (pluriel), Pullo (singulier) ».",
        "source": "https://fr.wikipedia.org/wiki/Peuls"
      },
      {
        "status": "vérifié",
        "claim": "Foulani, fula, Fellata ; peuple pasteur d'une quinzaine de pays ; pulaar et fulfulde",
        "note": "Conforme.",
        "source": "https://fr.wikipedia.org/wiki/Peuls"
      },
      {
        "status": "vérifié",
        "claim": "entre 40 et 65 millions de personnes",
        "note": "Chiffre de l'introduction de la source ; d'autres sections donnent des valeurs différentes.",
        "source": "https://fr.wikipedia.org/wiki/Peuls"
      },
      {
        "status": "non vérifié",
        "claim": "liste détaillée des pays",
        "note": "Non contrôlée pays par pays."
      },
      {
        "status": "vérifié",
        "claim": "chapeau conique (objet central)",
        "note": "Le tengada, chapeau de paille des hommes nomades ; aucune signification symbolique documentée.",
        "source": "https://fr.wikipedia.org/wiki/Peuls"
      }
    ],
  },
  baoule: {
    src: "/images/identites/baoule/print.jpg",
    sourceUrl: FB("1419153937058319"),
    objectName: "Masque-portrait",
    text: [
      "Les Baoulés possèdent des masques, sans doute, sous l'influence de leurs voisins Gouro ou Sénoufo. Il existe des masques Baoulé d'ancêtres mais qui maintenant ont un rôle laïc et apparaissent lors de danses de divertissements. Ces portraits possèdent les mêmes caractéristiques que la statuaire : élégants, sculptés finement et polis. Ils montrent une grande diversité régionale dans les coiffures et les tatouages. Le masque Baoulé double représente le mariage du soleil et de la lune ou des jumeaux dont la naissance est toujours un bon signe.",
    ],
    review: [
      {
        "status": "à corriger",
        "claim": "masques sans doute sous l'influence des Gouro ou Sénoufo",
        "note": "Seule influence documentée : le goli, emprunté aux Wan.",
        "source": "https://agnes.queensu.ca/explore/collections/object/face-mask-kple-kple/"
      },
      {
        "status": "non vérifié",
        "claim": "masques d'ancêtres devenus laïcs",
        "note": "Les sources décrivent les mblo comme masques de divertissement et portraits de personnes connues.",
        "source": "https://clevelandart.org/art/1974.203"
      },
      {
        "status": "vérifié",
        "claim": "élégants, finement sculptés et polis, comme la statuaire",
        "note": "Peau lustrée, idéalisation.",
        "source": "https://clevelandart.org/art/1974.203"
      },
      {
        "status": "vérifié",
        "claim": "diversité des coiffures et des scarifications",
        "note": "Coiffures élaborées et scarifications (la dimension régionale n'est pas vérifiée).",
        "source": "https://clevelandart.org/art/1974.203"
      },
      {
        "status": "vérifié",
        "claim": "le masque double représente des jumeaux",
        "note": "Masque nda (jumeaux) d'une performance mblo.",
        "source": "https://metmuseum.org/art/collection/search/312517"
      },
      {
        "status": "non vérifié",
        "claim": "mariage du soleil et de la lune ; « toujours un bon signe »",
        "note": "Aucune source trouvée."
      },
      {
        "status": "vérifié",
        "claim": "masque-portrait (objet central)",
        "note": "Cohérent avec le mblo : à évoquer, pas à reproduire comme portrait d'une personne réelle.",
        "source": "https://clevelandart.org/art/1974.203"
      }
    ],
  },
  gouro: {
    src: "/images/identites/gouro/print.jpg",
    sourceUrl: FB("1419153943724985"),
    objectName: "Masque à cornes et anneau",
    text: [
      "Venant du Nord, les Gouros, population Mandé, sont arrivés dans cette région au XVIème siècle. Les Gouro sont appelés Lo ou Golo et se nomment eux-mêmes Kwéni. Les Baoulé les nomment Gouro.",
      "Les masques Gu ou Gou sont principalement des masques féminins qui accompagnent les masques Zamble et Zaouli. Ces masques suivent le masque homme dans les cérémonies.",
    ],
    review: [
      {
        "status": "non vérifié",
        "claim": "venus du Nord, arrivés au XVIe siècle",
        "note": "Aucune source académique trouvée."
      },
      {
        "status": "vérifié",
        "claim": "population mandé",
        "note": "Conforme.",
        "source": "https://fr.wikipedia.org/wiki/Gouro_(peuple)"
      },
      {
        "status": "non vérifié",
        "claim": "appelés Lo ou Golo ; « les Baoulé les nomment Gouro »",
        "note": "Seulement des sources non académiques."
      },
      {
        "status": "non vérifié",
        "claim": "se nomment eux-mêmes Kwéni",
        "note": "Kweni est une variante attestée, mais pas confirmée comme autodésignation."
      },
      {
        "status": "vérifié",
        "claim": "Gu, masque féminin qui suit le masque masculin",
        "note": "Gù est l'épouse de Zamble et le suit lors des funérailles (C. Haxaire).",
        "source": "https://journals.openedition.org/ethnoecologie/6216"
      },
      {
        "status": "à corriger",
        "claim": "accompagnent les masques Zamble et Zaouli",
        "note": "Le masque sacré de la triade s'écrit Zauli ; le Zaouli (UNESCO) est une danse profane distincte.",
        "source": "https://journals.openedition.org/ethnoecologie/6216"
      },
      {
        "status": "non vérifié",
        "claim": "masque à cornes et anneau (objet central)",
        "note": "Type non identifiable avec certitude ; les masques de la triade sont sacrés : prudence."
      }
    ],
  },
  koro: {
    src: "/images/identites/koro/print.jpg",
    sourceUrl: FB("1419153977058315"),
    objectName: "Harpe-luth à cordes",
    text: [
      "Le peuple Koro (ou Korokan) est un groupe ethnique et linguistique mandingue de Côte d'Ivoire, établi principalement dans la région du Korodougou autour de Tiéningboué dans le département de Mankono. Longtemps assimilés aux Koyaka, les Koro s'affirment aujourd'hui à travers leur propre identité culturelle et leur langue.",
      "Culture et territoire — Localisation : ils vivent dans le département de Mankono (district du Woroba). Langue : le koro ou korokan, une langue mandée proche des autres parlers mandingues de la région. Événements : le Migaro festival a été créé pour valoriser la culture et l'histoire de ce peuple.",
    ],
    review: [
      {
        "status": "vérifié",
        "claim": "groupe mandingue",
        "note": "Famille mandé, branche mandingue.",
        "source": "https://glottolog.org/resource/languoid/id/koro1306"
      },
      {
        "status": "vérifié",
        "claim": "Korodougou, Tiéningboué, département de Mankono",
        "note": "Conforme.",
        "source": "https://www.aip.ci/77598/cote-divoire-aip-un-festival-pour-promouvoir-la-valorisation-du-peuple-koro-et-sa-richesse-culturelle-commissaire-generale-adjoint/"
      },
      {
        "status": "vérifié",
        "claim": "longtemps assimilés aux Koyaka",
        "note": "Conforme.",
        "source": "https://www.aip.ci/77598/cote-divoire-aip-un-festival-pour-promouvoir-la-valorisation-du-peuple-koro-et-sa-richesse-culturelle-commissaire-generale-adjoint/"
      },
      {
        "status": "non vérifié",
        "claim": "appellation Korokan",
        "note": "Non trouvée dans les sources."
      },
      {
        "status": "vérifié",
        "claim": "le Migaro festival valorise la culture koro",
        "note": "4e édition en 2024 ; le Migaro est d'abord la saison des mariages qui suit le ramadan.",
        "source": "https://www.aip.ci/77598/cote-divoire-aip-un-festival-pour-promouvoir-la-valorisation-du-peuple-koro-et-sa-richesse-culturelle-commissaire-generale-adjoint/"
      },
      {
        "status": "non vérifié",
        "claim": "harpe-luth (objet central)",
        "note": "Aucun instrument de ce type documenté chez les Koro."
      }
    ],
  },
  kroumen: {
    src: "/images/identites/kroumen/print.jpg",
    sourceUrl: FB("1419154327058280"),
    objectName: "Masque allongé à chevilles",
    text: [
      "Les Kroumen étaient initialement une communauté d'Africains du peuple Krou de Côte d'Ivoire, employés comme marins et portefaix du XVIe au XXe siècle. Par la suite, ce nom a désigné l'ensemble des travailleurs libériens et ivoiriens au service des colons dans de nombreux pays. Venus notamment de la région de Sassandra, ils embarquaient depuis les ports pour assurer la manutention des marchandises le long du golfe de Guinée. Ils se spécialisaient en particulier dans le transport et la manipulation des lourdes grumes d'okoumé. Ces immenses troncs d'arbres pouvaient mesurer jusqu'à vingt mètres de long. Leur poids considérable atteignait également jusqu'à quarante tonnes, nécessitant une grande force de travail.",
    ],
    review: [
      {
        "status": "vérifié",
        "claim": "marins et portefaix krou du XVIe au XXe siècle ; nom étendu aux travailleurs libériens et ivoiriens",
        "note": "Conforme, mais source secondaire uniquement.",
        "source": "https://fr.wikipedia.org/wiki/Kroumen"
      },
      {
        "status": "vérifié",
        "claim": "Sassandra, golfe de Guinée, grumes d'okoumé (20 m, 40 t)",
        "note": "Repris de la même source secondaire.",
        "source": "https://fr.wikipedia.org/wiki/Kroumen"
      },
      {
        "status": "non vérifié",
        "claim": "masque allongé à chevilles (objet central)",
        "note": "Rappelle de loin les masques kru/grebo du Liberia ; aucun type de masque propre aux Kroumen de Côte d'Ivoire n'est documenté."
      }
    ],
  },
  senoufo: {
    src: "/images/identites/senoufo/print.jpg",
    sourceUrl: FB("1419154343724945"),
    objectName: "Masque à oiseau et ailettes latérales",
    text: [
      "Les Sénoufos (ou Siéna, nom qui se donne et qui signifie ceux qui parlent le séné, le sénoufo) constituent une ethnie africaine, présente au Burkina Faso, dans le sud du Mali (principalement dans la région de Sikasso) et en Côte d'Ivoire (au nord, autour des villes de Boundiali et Korhogo), comptant environ 1,5 million de membres, soit 9,7 % de la population de Côte d'Ivoire.",
      "Les sociétés initiatiques, dont le poro est la plus importante, jouent un rôle déterminant dans la vie des Sénoufos.",
    ],
    review: [
      {
        "status": "vérifié",
        "claim": "nom Siéna qu'ils se donnent",
        "note": "Conforme.",
        "source": "https://fr.wikipedia.org/wiki/S%C3%A9noufos"
      },
      {
        "status": "non vérifié",
        "claim": "« ceux qui parlent le séné »",
        "note": "Sens non confirmé."
      },
      {
        "status": "vérifié",
        "claim": "Burkina Faso, sud du Mali (Sikasso), nord de la Côte d'Ivoire (Korhogo, Boundiali)",
        "note": "Conforme.",
        "source": "https://fr.wikipedia.org/wiki/S%C3%A9noufos"
      },
      {
        "status": "à corriger",
        "claim": "environ 1,5 million, soit 9,7 % de la population ivoirienne",
        "note": "Deux chiffres sans rapport l'un avec l'autre : 1,5 million (toutes zones, selon l'introduction ; l'infobox donne environ 4,9 millions) et 9,7 % (part de la population ivoirienne). À dissocier.",
        "source": "https://fr.wikipedia.org/wiki/S%C3%A9noufos"
      },
      {
        "status": "vérifié",
        "claim": "le Poro, principale société initiatique",
        "note": "Conforme.",
        "source": "https://fr.wikipedia.org/wiki/S%C3%A9noufos"
      },
      {
        "status": "à corriger",
        "claim": "masque de type kpeliye'e (objet central)",
        "note": "Masque porté par les initiés du Poro aux funérailles : objet lié à l'initiation, à ne pas utiliser comme simple décor.",
        "source": "https://agnes.queensu.ca/explore/collections/object/face-mask-kpeliyee/"
      }
    ],
  },
};

/** Visuel central détouré depuis le print TCHAKAN. */
export function printVisual(slug: string, name: string): IdentityVisual | null {
  const p = identityPrints[slug];
  if (!p) return null;
  return {
    src: `/images/identites/${slug}/objet.webp`,
    alt: `${p.objectName} — visuel du print TCHAKAN Identity ${name}`,
    credit: "TCHAKAN by Ellysha — visuel de la collection Identity (détouré depuis le print du hoodie)",
    license: "Visuel de la marque TCHAKAN",
    sourceUrl: p.sourceUrl,
    restrictions:
      "Rendu graphique créé pour la marque : ce n'est pas la photographie d'un objet de musée identifié. Son attribution culturelle reste à vérifier (voir la vérification du texte et la précaution culturelle de la fiche).",
  };
}
