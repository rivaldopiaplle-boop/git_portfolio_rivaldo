import type { Projet } from "../types";

const fiche: Projet = {
  slug: "rivhirondelle",
  ordre: 24,
  titre: "RivHirondelle",
  accroche:
    "Prévoir la courbe de température d'un équipement frigorifique à vingt-quatre heures, pour envoyer le technicien avant la perte et non après.",
  resume:
    "Le second axe de RivVigie. La plateforme constate la rupture quand le seuil est franchi, c'est-à-dire quand la marchandise se perd déjà : le préavis est de zéro heure. Ce projet vise à le porter à six heures en prévoyant la trajectoire au lieu de classer un état. Trois modèles comparés : la prévision naïve comme référence, un réseau séquentiel entraîné en PyTorch, et un modèle de fondation de séries temporelles utilisé sans entraînement, parce qu'un magasin qui ouvre n'a aucun historique. Un autoencodeur attrape ce qu'un seuil ne verra jamais : un compresseur qui met chaque jour un peu plus longtemps à redescendre en froid.",
  categorie: "ia-donnees",
  statut: "en-cours",
  annee: "2026",
  cadre: "Projet personnel · second axe de RivVigie",
  couleur: "#7c3aed",
  puce: "Séries temporelles",
  stack: ["python", "pandas", "numpy", "pytorch", "mlflow", "onnx", "fastapi", "docker"],
  chiffres: [
    { valeur: 0, suffixe: " h", libelle: "de préavis aujourd'hui : l'alerte et la perte sont simultanées" },
    { valeur: 6, suffixe: " h", libelle: "de préavis visé, assez pour déplacer un technicien" },
    { valeur: 0.76, libelle: "fois le compte en euros d'aujourd'hui avec le réseau, rejoué sur le test, pour un préavis médian de 2 h seulement" },
    { valeur: 260, libelle: "fois plus cher, environ, qu'une visite pour rien : un épisode subi (21 000 euros contre 80)" },
  ],
  probleme:
    "Un seuil ne prévient de rien : il constate. Et la tentation est de régler le problème en classant, panne ou pas panne, ce qui redonne exactement le projet de détection de faux billets que j'ai déjà fait. Le vrai besoin n'est pas une étiquette, c'est une trajectoire et une date : dans combien d'heures cette courbe croise-t-elle le seuil, et avec quelle incertitude.",
  solution:
    "Prévoir la courbe des vingt-quatre prochaines heures, avec son intervalle, et lire le préavis dedans. La référence n'est pas une exactitude mais la prévision naïve, qui capture toute la saisonnalité journalière et qu'il faut battre. Le seuil d'alerte se calcule à partir du coût des deux erreurs, dans un rapport d'environ deux cent soixante pour un : cent préavis inutiles coûtent moins cher qu'une seule perte.",
  sections: [
    {
      titre: "Ce qui est fait, et ce qui ne l'est pas",
      texte:
        "Le projet avance par lots. Chaque chiffre ci-dessous est recalculé depuis les fichiers de résultats, et toujours lu à côté de la prévision naïve, demain comme hier à la même heure, sur les mêmes heures.",
      points: [
        "**Fait** : les séries réelles. 38 congélateurs de la Biobanque danoise ramenés à l'heure, les trous marqués et jamais bouchés, une empreinte par fichier ; le découpage par équipement, 22 pour apprendre, 8 pour régler, 8 pour le test, et les échelles tirées des seuls congélateurs d'apprentissage",
        "**Fait** : le futur interdit, et prouvé. Un test brouille tout ce qui suit l'instant de la prévision et vérifie qu'elle ne bouge pas d'un bit ; deux fuites plantées exprès sont bien attrapées",
        "**Fait** : trois modèles de fondation notés sans entraînement, Chronos-3 tiny et small, et TimesFM 2.5. À une heure, Chronos-3 small fait trois fois moins d'erreur que la naïve ; à vingt-quatre heures, aucun ne fait nettement mieux qu'elle, et TimesFM fait un peu moins bien",
        "**Fait** : le réseau GRU de 40 681 paramètres, entraîné sur Kaggle et suivi dans MLflow. Le premier entraînement s'arrêtait trop tôt ; le second, plus long, bat la naïve à une et six heures, mais pas encore à vingt-quatre heures, où il perd sur trois congélateurs sur huit",
        "**Fait** : la garde du modèle. Un nouveau réseau n'entre en service que s'il fait mieux que l'ancien sur les congélateurs de réglage ; le second l'a passée, et une version abîmée exprès a bien été refusée",
        "**Fait** : le préavis rejoué heure par heure, sur 605 152 heures des congélateurs du test. Le réseau ramène le compte à 2,72 millions d'euros contre 3,57 aujourd'hui, soit 0,76 fois ; mais son préavis médian n'est que de 2 heures, loin des 6 visées, et 108 franchissements sur 170 restent subis. Lu depuis la dernière visite plutôt que la première, le gain tombe à 0,87",
        "**Fait** : le jour du relais. Sur 1 à 56 jours d'historique, le réseau entraîné ne passe jamais durablement devant Chronos-3 tiny : la fondation n'est pas qu'une solution du premier jour",
        "**Fait** : l'autoencodeur des cycles du compresseur, 4 744 paramètres, appris sur 400 000 cycles normaux et appliqué aux 5,7 millions relevés. Il voit venir 3 appels au technicien sur 8, jusqu'à 28 jours avant ; le simple suivi de la durée des cycles en voit 2, et le hasard 0,77. C'est une indication, pas une preuve",
        "**Fait** : l'export ONNX. Le réseau et l'autoencodeur rendent les mêmes valeurs que PyTorch, sous la borne fixée avant la mesure. Chronos-3 tiny la manque : il reste calculé hors ligne, et la borne n'a pas été relâchée pour le faire passer",
        "**Fait** : les neuf écrans, en local pour l'instant, relus par une sonde au bureau et au téléphone. Le réseau et l'autoencodeur s'y calculent dans le navigateur et rendent les mêmes valeurs que Python, sous la borne fixée avant la mesure ; un fichier déposé par le visiteur est lu sans quitter son appareil. Les calculs rejoués une seconde fois redonnent les mêmes valeurs, au bit près",
        "**Fait** : le service de prévision, en local, FastAPI et onnxruntime dans Docker. Aux limites d'un hébergement gratuit, il répond à 20 appels sur 20 en moins d'une seconde ; quand un modèle manque ou ne tient pas sa parité, il sert la naïve et dit pourquoi",
        "**À venir** : la mise en ligne des écrans et du service, pour les manipuler depuis ce portfolio",
      ],
    },
    {
      titre: "Pourquoi un modèle de fondation, et pas par curiosité",
      texte:
        "Un réseau entraîné demande des mois de mesures par équipement. Un magasin qui ouvre, un équipement remplacé, et il n'a rien à dire.",
      points: [
        "Un modèle de fondation de séries temporelles prévoit **dès la première journée de données**, sans entraînement : c'est la réponse au premier jour, pas une démonstration",
        "On attendait que le réseau entraîné prenne le relais quand l'historique existe. Mesuré de 1 à 56 jours, il ne le prend jamais durablement : la fondation reste devant à une et six heures",
        "Les comparaisons publiques de 2026 ne désignent aucun gagnant : le classement change avec l'horizon, la métrique et le jeu. C'est notre mesure qui tranchera, pas un palmarès",
      ],
    },
    {
      titre: "Des données réelles, et leurs défauts sont le sujet",
      texte:
        "Aucun jeu public de meubles de supermarché avec de vraies pannes et une licence claire n'a été trouvé. Les mesures viennent donc de la chaîne du froid au sens large : les 53 congélateurs à -80 °C de la Biobanque nationale danoise, jusqu'à dix ans de relevés et 42 pannes datées, versés au domaine public. Une chambre froide de pommes, publiée sur Mendeley Data, servira plus tard à juger un équipement jamais vu ; elle n'entre encore dans aucun chiffre.",
      points: [
        "Les trous sont réels : l'article des congélateurs montre des périodes sans relevé, et un compresseur dont les cycles s'allongent de 2016 à 2019, sans qu'aucune alerte ne parte. La dérive n'a pas à être inventée",
        "Un modèle qui exige une série régulière ne survivra pas au premier magasin : les trous se marquent, ils ne se bouchent pas en silence",
        "Le découpage se fait dans le temps et par équipement, jamais au hasard, et un test automatique vérifie qu'aucune valeur postérieure à la coupure n'entre dans l'entraînement",
      ],
    },
    {
      titre: "Ce que ce projet n'est pas",
      points: [
        "Pas une classification : ni matrice de confusion, ni précision, ni rappel. On juge sur MASE, sur la couverture de l'intervalle, et sur le préavis en heures",
        "Pas un grand modèle de langue : prévoir une température par un transformeur de texte coûterait cent fois plus cher pour un résultat moins bon",
        "Pas de SageMaker ni de Kubeflow : l'un facture à l'heure et cache ce qu'on cherche à apprendre, l'autre demande trois jours pour ce que MLflow couvre",
      ],
    },
  ],
  feuilleDeRoute: [
    { titre: "Les écrans, à manipuler en ligne", detail: "Le tableau de bord, le préavis rejoué et les cycles, ouverts depuis ce portfolio et branchés sur le service, par un script qui se rejoue.", etat: "en-cours" },
    { titre: "La dérive, et la chaîne qui refuse", detail: "Un été chaud décale toutes les températures ; un modèle moins bon que le précédent ne passe pas.", etat: "prevu" },
  ],
  lecons: [
    {
      titre: "Refaire ce qu'on sait déjà faire n'apprend rien",
      texte:
        "La première version de ce projet était une classification sur un jeu déséquilibré : matrice de confusion, précision, rappel, seuil calculé par le coût. Tout cela, mon projet de détection d'empoisonnement le faisait déjà, avec d'autres données. Un second projet qui répète le premier donne deux lignes de CV qui racontent la même chose.",
    },
    {
      titre: "La bonne référence n'est pas l'exactitude",
      texte:
        "En classification, la solution la plus bête atteint 96 pour cent quand les cas rares font 4 pour cent. En prévision, la solution la plus bête est la prévision naïve, demain sera comme hier à la même heure, et elle capture toute la saisonnalité : elle est bien plus difficile à battre. Changer de problème change la référence, et c'est la première chose à poser.",
    },
  ],
  film: {
    src: "/videos/rivhirondelle.mp4",
    affiche: "/videos/rivhirondelle.webp",
    duree: "5 min 27, commenté à la voix",
    legende:
      "Tourné sur l'interface construite en local, avant sa mise en ligne, avec le service lancé lui aussi en local : les relevés réels de la Biobanque nationale danoise, le futur caché derrière un rideau jusqu'à ce qu'on le lève, le réseau GRU calculé dans le navigateur à côté de ses deux témoins naïfs ; le préavis rejoué sur 605 152 heures, où le réseau est la règle la moins chère, 0,76 fois le compte d'aujourd'hui, pour un préavis médian de 2 heures seulement ; Chronos-3 small et son alarme allumée 97,7 % des heures ; le premier jour d'un congélateur neuf, où le réseau ne passe jamais durablement devant la fondation ; l'autoencodeur des cycles, 3 appels sur 8 quand le hasard en verrait 0,77 ; une dérive glissée à la main, un fichier déposé qui ne quitte pas l'appareil, et le service qui sert la naïve saisonnière en secours, en disant pourquoi.",
    chapitres: [
      { instant: 0, titre: "Le parc au présent" },
      { instant: 11, titre: "Huit congélateurs jamais vus" },
      { instant: 22, titre: "Zéro heure de préavis" },
      { instant: 34, titre: "Des relevés réels" },
      { instant: 44, titre: "Le futur derrière un rideau" },
      { instant: 53, titre: "Le seuil, lu dans les journaux" },
      { instant: 62, titre: "Un réseau, deux témoins" },
      { instant: 73, titre: "Calculé dans ce navigateur" },
      { instant: 84, titre: "Le rideau levé" },
      { instant: 94, titre: "Zéro heure, ici aussi" },
      { instant: 103, titre: "Tirés au sort une seule fois" },
      { instant: 114, titre: "Le futur interdit" },
      { instant: 124, titre: "Le préavis rejoué" },
      { instant: 133, titre: "Le moins cher" },
      { instant: 146, titre: "Deux heures de préavis" },
      { instant: 155, titre: "Une alarme presque toujours allumée" },
      { instant: 164, titre: "Vos coûts" },
      { instant: 175, titre: "Le premier jour" },
      { instant: 184, titre: "Le réseau jamais devant" },
      { instant: 195, titre: "Cinquante-six jours" },
      { instant: 206, titre: "La marche du compresseur" },
      { instant: 216, titre: "Vingt-huit jours avant" },
      { instant: 225, titre: "Peut-être la réparation" },
      { instant: 234, titre: "Une indication, pas une preuve" },
      { instant: 244, titre: "Une dérive glissée" },
      { instant: 253, titre: "Pente anormale" },
      { instant: 265, titre: "Figé, ou troué" },
      { instant: 276, titre: "Votre fichier, chez vous" },
      { instant: 286, titre: "Le service" },
      { instant: 298, titre: "Le secours" },
      { instant: 309, titre: "Calculé hors ligne" },
      { instant: 319, titre: "À vous" },
    ],
  },
  depots: [],
};

export default fiche;
