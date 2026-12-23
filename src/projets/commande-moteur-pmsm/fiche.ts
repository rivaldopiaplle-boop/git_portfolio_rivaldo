import type { Projet } from "../types";
import alarme from "./alarme.webp";
import frein from "./frein.webp";
import regulation from "./regulation.webp";
import schemaVivant from "./schema.webp";

const fiche: Projet = {
  slug: "commande-moteur-pmsm",
  ordre: 76,
  titre: "Commande d'un moteur synchrone",
  accroche: "Un moteur synchrone piloté par un STM32F446, dont la commande embarquée tourne aujourd'hui dans un navigateur : on freine l'arbre, et elle tient sa consigne.",
  resume:
    "Travaux sur la commande d'un moteur synchrone à aimants permanents : micrologiciel temps réel sur carte Nucleo F446 avec son étage de puissance, modélisation de la commande par schémas-blocs, et interface de bureau qui pilote le moteur par le bus CAN. La base de commande est fournie par l'enseignant ; l'étude, l'intégration sur la carte et l'interface de pilotage constituent le travail réalisé. Le banc ayant été rendu à l'école, le code embarqué produit par le schéma-blocs a été compilé en WebAssembly : il pilote désormais un moteur simulé, dans un atelier en ligne où l'on freine l'arbre à la souris.",
  categorie: "robotique",
  // En ligne : la commande embarquée du projet tourne dans un navigateur.
  statut: "en-ligne",
  annee: "2026",
  cadre: "ENIB · commande des machines",
  equipe: "Projet d'équipe",
  role: [
    "Étude des schémas de commande du moteur synchrone et de la modulation vectorielle",
    "Modélisation de la commande par schémas-blocs sous pysimCoder",
    "Intégration sur carte Nucleo STM32F446 : mesure des courants, codeur incrémental, découpage",
    "Interface de pilotage en Qt reliée par le bus CAN, avec une version à bus simulé",
    "Essais sur l'étage de puissance triphasé",
    "Remise en marche du projet après restitution du matériel : code embarqué compilé en WebAssembly, moteur et charge simulés, banc manipulable en ligne",
  ],
  couleur: "#b5542b",
  puce: "STM32F446",
  stack: ["c", "stm32", "freertos", "can", "qt", "python"],
  probleme:
    "Faire tourner un moteur synchrone régulièrement demande de calculer, à chaque période de découpage, trois tensions qui composent le bon champ tournant. Le calcul doit tenir dans quelques dizaines de microsecondes, sans virgule flottante.",
  solution:
    "Un micrologiciel temps réel qui échantillonne les courants et calcule la modulation vectorielle en virgule fixe, et une interface séparée qui donne les consignes par le bus CAN : le moteur ne dépend jamais de l'interface pour tourner.",
  sections: [
    {
      titre: "Qui a écrit quoi",
      texte: "Un projet d'école honnête dit ce qui lui est fourni.",
      points: [
        "Base de commande (modulation vectorielle en virgule fixe) : fournie par l'enseignant",
        "pysimCoder, l'éditeur de schémas-blocs : outil libre tiers",
        "Travail réalisé : étude des schémas de commande, intégration sur la carte, interface de pilotage sur bus CAN",
      ],
    },
    {
      titre: "Le code embarqué, exécuté dans un navigateur",
      texte:
        "Le banc a été rendu à l'école. L'atelier ne rejoue pas le projet : il l'exécute.",
      points: [
        "Le schéma-blocs produit le code embarqué par pysimCoder, et ce code est compilé en WebAssembly par Emscripten",
        "La compilation pose le drapeau __STM32__ : c'est la branche de la carte qui s'exécute, celle qui lit Ia_pysim et écrit duty1_pysim",
        "Seuls le sinus et le cosinus en virgule fixe de CMSIS-DSP sont remplacés, à moins d'un bit près : ils ne se compilent pas hors d'un coeur ARM",
        "Le moteur, l'onduleur et la charge sont calculés à côté, avec des constantes plausibles et affichées, la machine ayant été rendue",
        "Le calage du codeur a été retrouvé en balayant trois cent soixante degrés : la commande ne tient sa consigne qu'entre cent quatre-vingts et deux cent cinquante-cinq",
      ],
    },
    {
      titre: "La chaîne complète",
      points: [
        "Carte Nucleo STM32F446 et étage de puissance triphasé",
        "Mesure des courants, codeur incrémental, découpage par timer",
        "Interface de bureau en Qt, reliée par le bus CAN, avec une version à bus simulé pour travailler sans matériel",
      ],
    },
  ],
  extraits: [
    {
      fichier: "PMSM_PYSIM/ihm_clean/mainwindow.cpp",
      langage: "cpp",
      commentaire: "L'interface s'ouvre sur le bus CAN comme sur un fichier. Le bus simulé permet de développer les écrans sans le banc moteur.",
      code: `if (socket_can.open("can0") == SocketCanMock::STATUS_OK) {
    // bus ouvert : les consignes partent vers la carte
} else {
    // bus absent : on reste en mode simulé, l'interface fonctionne quand même
}

SocketCanMock::CanFrame frame;   // consigne de vitesse ou de couple`,
    },
  ],
  film: {
    src: "/videos/commande-moteur-pmsm.mp4",
    affiche: "/videos/commande-moteur-pmsm.webp",
    duree: "5 min 43, commenté à la voix",
    legende:
      "L'atelier en ligne, manipulé geste par geste : le frein posé contre le disque pendant que la vitesse tient, un volant d'inertie qui ralentit la réponse, la consigne tournée jusqu'au décrochage sous 24 volts puis rattrapée à 48, les réglages du correcteur du plus mou à l'instable, le calage du codeur faussé puis retrouvé, une phase coupée, et le schéma du projet dessiné depuis son propre fichier.",
    chapitres: [
      { instant: 0, titre: "Un banc rendu à l'école" },
      { instant: 10, titre: "Le vrai code, dans un navigateur" },
      { instant: 20, titre: "Qui a écrit quoi" },
      { instant: 34, titre: "Cinq panneaux, un banc d'essai" },
      { instant: 44, titre: "La commande démarre" },
      { instant: 53, titre: "Quatre signes vitaux, au vert" },
      { instant: 63, titre: "Un tour toutes les 200 µs" },
      { instant: 72, titre: "Je freine l'arbre" },
      { instant: 80, titre: "La vitesse tient, le courant monte" },
      { instant: 90, titre: "Je relâche, le courant retombe" },
      { instant: 97, titre: "Un volant sur l'arbre" },
      { instant: 105, titre: "Un coup de consigne" },
      { instant: 115, titre: "La réponse est jugée" },
      { instant: 123, titre: "Sans volant, plus vif" },
      { instant: 132, titre: "Le potentiomètre, comme sur la carte" },
      { instant: 141, titre: "À 24 volts, il décroche" },
      { instant: 153, titre: "À 48 volts, il repart" },
      { instant: 164, titre: "Et dans l'autre sens" },
      { instant: 172, titre: "Le réglage du projet" },
      { instant: 183, titre: "Stable en moins d'une seconde" },
      { instant: 192, titre: "Trop mou" },
      { instant: 200, titre: "Instable : le moniteur rougit" },
      { instant: 211, titre: "Connaître la limite" },
      { instant: 219, titre: "Les gains, dans le code compilé" },
      { instant: 229, titre: "Le calage du codeur" },
      { instant: 240, titre: "Calage faux : le rotor tremble" },
      { instant: 250, titre: "Retrouvé par un balayage" },
      { instant: 263, titre: "Je coupe une phase" },
      { instant: 268, titre: "Sur deux fils, le couple bat" },
      { instant: 277, titre: "Le schéma, depuis son fichier" },
      { instant: 289, titre: "Les signaux circulent" },
      { instant: 297, titre: "Le correcteur de vitesse" },
      { instant: 306, titre: "Ce qui est simulé" },
      { instant: 317, titre: "Chercher avant d'écrire" },
      { instant: 332, titre: "À vous d'essayer" },
    ],
  },
  demos: [
    {
      libelle: "L'atelier, à manipuler dans le navigateur",
      url: "https://atelier-moteur-pmsm.vercel.app",
      detail:
        "La commande embarquée du projet, compilée en WebAssembly, pilote un moteur simulé. On tire le frein contre le disque et le courant de couple monte pendant que la vitesse ne bouge pas, on glisse un volant d'inertie sur l'arbre, on tourne la consigne, on coupe une phase. Un bouton « coup de consigne » juge la réponse comme sur un vrai banc, dépassement et temps de stabilisation, et un bandeau d'état vital passe au rouge quand la commande décroche",
    },
  ],
  couverture: {
    src: regulation,
    alt: "L'atelier : la commande tient mille deux cents tours par minute, et le schéma du projet est dessiné à droite",
  },
  galerie: [
    {
      src: regulation,
      alt: "La commande du projet régule la vitesse, et le schéma-blocs est dessiné depuis son propre fichier",
      legende:
        "Le coup de consigne, celui qu'on fait sur un vrai banc : on demande brutalement une autre vitesse et l'atelier juge la réponse. Ici, frein serré à 6 mN·m : dépassement de quatorze pour cent, stabilisé en quarante-six centièmes de seconde, erreur résiduelle d'un tour par minute. À gauche, les trois correcteurs du schéma, dont les gains sont lus et écrits dans la commande compilée. Au-dessus des courbes, l'état vital de l'entraînement.",
      format: "ecran",
    },
    {
      src: schemaVivant,
      alt: "Le schéma-blocs du projet, ouvert en grand, avec les valeurs sous chaque bloc",
      legende:
        "Le schéma du projet, ouvert sur toute la fenêtre, avec la molette pour zoomer et le glisser pour se déplacer. Ce n'est pas une image refaite : pysimCoder enregistre ses schémas en JSON, et l'atelier lit le fichier du projet. Chaque bloc affiche la valeur qu'il vient de produire, lue dans le code compilé, et des points circulent le long des liaisons d'autant plus vite que le signal est fort, comme dans le simulateur de circuits de Paul Falstad.",
      format: "ecran",
    },
    {
      src: alarme,
      alt: "Le moniteur passe au rouge quand la commande décroche : la vitesse tombe à plat",
      legende:
        "Le réglage « Instable », choisi d'un clic. L'écart de régulation passe à mille cent quatre-vingt-deux tours par minute, le courant arrive en butée à cinq ampères, la modulation sature, et la vitesse tombe à plat comme sur un moniteur d'hôpital. Derrière, en gris, la réponse de l'essai précédent, celle du réglage du projet, reste affichée pour la comparaison.",
      format: "ecran",
    },
    {
      src: frein,
      alt: "Le frein posé contre le disque : le courant de couple monte, la vitesse ne bouge pas",
      legende:
        "Le geste qui prouve la régulation. On tire le frein contre le disque, le couple résistant passe à trente-huit millinewtons mètre, le courant de couple monte de zéro virgule zéro cinq à zéro virgule huit cinq ampère, et la vitesse reste à mille deux cents tours par minute. C'est la commande du projet qui tient, pas une aiguille qu'on aurait poussée.",
      format: "ecran",
    },
  ],
  depots: [{ libelle: "Micrologiciel, schémas et interface", url: "https://github.com/rivaldopiaplle-boop/git_commande-moteur", visibilite: "prive", detail: "Dépôt privé : il mêle du code fourni par le cours. Les extraits de la fiche montrent le travail personnel" }],
};

export default fiche;
