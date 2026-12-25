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
  stack: ["python", "pandas", "numpy", "pytorch", "mlflow", "fastapi", "docker"],
  chiffres: [
    { valeur: 0, suffixe: " h", libelle: "de préavis aujourd'hui : l'alerte et la perte sont simultanées" },
    { valeur: 6, suffixe: " h", libelle: "de préavis visé, assez pour déplacer un technicien" },
    { valeur: 3, libelle: "familles d'apprentissage prévues sur un seul domaine" },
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
        "**À venir** : le préavis rejoué en heures et en euros, le jour où le réseau prend le relais de la fondation, l'autoencodeur des cycles, l'export ONNX, le service et les écrans",
      ],
    },
    {
      titre: "Pourquoi un modèle de fondation, et pas par curiosité",
      texte:
        "Un réseau entraîné demande des mois de mesures par équipement. Un magasin qui ouvre, un équipement remplacé, et il n'a rien à dire.",
      points: [
        "Un modèle de fondation de séries temporelles prévoit **dès la première journée de données**, sans entraînement : c'est la réponse au premier jour, pas une démonstration",
        "Le réseau entraîné prend le relais quand l'historique existe, et le projet mesure à partir de combien de semaines",
        "Les comparaisons publiques de 2026 ne désignent aucun gagnant : le classement change avec l'horizon, la métrique et le jeu. C'est notre mesure qui tranchera, pas un palmarès",
      ],
    },
    {
      titre: "Des données réelles, et leurs défauts sont le sujet",
      texte:
        "Aucun jeu public de meubles de supermarché avec de vraies pannes et une licence claire n'a été trouvé. Les mesures viennent donc de la chaîne du froid au sens large : les 53 congélateurs à -80 °C de la Biobanque nationale danoise, jusqu'à dix ans de relevés et 42 pannes datées, versés au domaine public, et une chambre froide de pommes publiée sur Mendeley Data, pour l'équipement jamais vu.",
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
    { titre: "Le préavis utile, et pourquoi six heures", detail: "En dessous on ne déplace personne, au-delà la prévision d'un meuble froid ne vaut plus grand-chose.", etat: "en-cours" },
    { titre: "Le réseau séquentiel en PyTorch", detail: "Fenêtres glissantes, vingt-quatre pas en sortie, et des quantiles plutôt qu'une valeur unique.", etat: "en-cours" },
    { titre: "Un modèle de fondation en zéro-coup", detail: "Mesurer à partir de combien de semaines le réseau entraîné prend le relais.", etat: "en-cours" },
    { titre: "L'autoencodeur, pour ce qu'un seuil ne voit pas", detail: "Apprendre le cycle normal de dégivrage, signaler ce qu'il reconstruit mal.", etat: "prevu" },
    { titre: "Le préavis, mesuré en heures", detail: "Rejouer l'historique et compter les heures gagnées avant le franchissement réel.", etat: "prevu" },
    { titre: "La prévision devient un service", detail: "Une adresse, une courbe, son intervalle, et la naïve en secours quand le modèle est absent.", etat: "prevu" },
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
  depots: [],
};

export default fiche;
