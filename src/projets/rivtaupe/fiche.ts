import type { Projet } from "../types";
import pieges from "./pieges.webp";
import regression from "./regression.webp";
import sansFuite from "./sans-fuite.webp";

const fiche: Projet = {
  slug: "rivtaupe",
  ordre: 28,
  titre: "RivTaupe",
  accroche:
    "Déposez un tableau : il dit ce qu'on peut en apprendre, la référence qu'il faut battre, et les pièges qu'il cache.",
  resume:
    "Le troisième atelier de RivArche, tiré du travail pratique de fouille de données. Il ne cherche pas à battre un record : il répond à la seule question qui compte devant un tableau inconnu. Entraîner un modèle est facile ; ce qui fait perdre des mois, c'est une fuite qu'on n'a pas vue, une classe rare qu'on a écrasée, ou un identifiant qu'on a donné au modèle. Lecture du CSV, profilage, trois modèles et quatre détecteurs de pièges, tout écrit à la main et exécuté dans le navigateur.",
  categorie: "ia-donnees",
  statut: "en-ligne",
  annee: "2026",
  cadre: "ENIB · module IAS, travail pratique de fouille de données",
  couleur: "#d9922c",
  stack: ["typescript", "react", "vite", "tailwind", "vercel"],
  couverture: {
    src: pieges,
    alt: "Les cinq pièges trouvés dans le tableau piégé",
    format: "ecran",
  },
  galerie: [
    {
      src: pieges,
      alt: "Les pièges d'un tableau",
      legende:
        "Le troisième exemple est piégé exprès. L'atelier trouve la fuite, l'identifiant, la classe à 6 pour cent, les échelles qui varient d'un facteur 19 090, et la colonne constante. L'exactitude affiche 1,000 : un modèle parfait est une alarme, pas un succès",
      format: "ecran",
    },
    {
      src: sansFuite,
      alt: "Le même tableau, la fuite exclue",
      legende:
        "Un bouton exclut la colonne fautive et relance. Le chiffre retombe, et c'est la démonstration : ce que le modèle avait appris, c'était la réponse elle-même",
      format: "ecran",
    },
    {
      src: regression,
      alt: "Une régression et ses résidus",
      legende:
        "Sur un autre tableau, la tâche change toute seule : prédire une grandeur. La référence devient « répondre toujours la moyenne », et le nuage dit où le modèle se trompe. Erreur de 2,67 contre 6,96 pour la moyenne",
      format: "ecran",
    },
  ],
  chiffres: [
    { valeur: 6, libelle: "détecteurs : fuite, identifiant, classe rare, échelles, cases vides, colonne constante" },
    { valeur: 3, libelle: "tâches reconnues à partir de la colonne visée" },
    { valeur: 0, libelle: "octet envoyé : un tableau peut contenir des données personnelles" },
    { valeur: 70, suffixe: " %", libelle: "des lignes pour apprendre, le reste pour juger" },
  ],
  probleme:
    "Devant un tableau inconnu, la première erreur n'est pas de choisir le mauvais modèle : c'est de croire un chiffre. Quatre-vingt-quinze pour cent de bonnes réponses sur un tableau où la classe majoritaire fait quatre-vingt-quatorze pour cent, c'est un échec complet. Et un modèle qui atteint cent pour cent a presque toujours reçu la réponse dans ses entrées.",
  solution:
    "Afficher le résultat et sa référence côte à côte, toujours. Nommer les pièges avant d'entraîner quoi que ce soit, et donner le bouton qui les retire pour que le visiteur voie le chiffre retomber. Sur le tableau piégé : 1,000 avec la fuite, 0,983 sans.",
  sections: [
    {
      titre: "Trois défauts derrière un seul constat",
      texte:
        "« Quand je change le nombre de groupes, rien ne change. » C'était vrai, et il y avait trois causes empilées. Un symptôme, trois causes : il ne faut pas s'arrêter à la première.",
      points: [
        "La palette du nuage était `[bleu, vert, ambre][groupe % 3]` : au-delà de trois groupes, le quatrième reprenait la couleur du premier et l'écran était **littéralement identique**",
        "Le curseur effaçait le résultat et attendait un nouveau clic : on bougeait le réglage et rien ne se passait",
        "Le cadrage était figé et les axes sans nom : sans mise à l'échelle, les points sortaient du cadre et disparaissaient",
        "Corrigé : une couleur **et une forme** par groupe, le centre de chacun marqué, les axes nommés avec le choix des colonnes montrées, un cadrage calculé sur les données, et le calcul qui se relance seul",
      ],
    },
    {
      titre: "Quand il faut passer la main",
      texte:
        "Les cinq plus proches voisins tournent en témoin sur le même découpage. Ils ne tracent aucune droite.",
      points: [
        "S'ils font nettement mieux que la régression logistique, le tableau n'est pas mauvais : **sa frontière est courbe**",
        "L'atelier le dit alors en clair et propose d'ouvrir RivFourmi, dont les couches cachées tracent des frontières courbes, plutôt que de laisser croire qu'il n'y a rien à en tirer",
        "Ce relais ne s'affiche qu'avec la mise à l'échelle : sans elle, les voisins gagnent pour une autre raison (35,6 points sur les iris), et une alerte le dit au lieu de renvoyer ailleurs",
        "Le signal est un chiffre, pas une impression : cinq points d'écart sur la même partie d'essai",
      ],
    },
    {
      titre: "Ce que les détecteurs cherchent",
      points: [
        "**La fuite** : une colonne dont la corrélation avec la cible dépasse 95 pour cent. Elle contient déjà la réponse, et le modèle sera parfait jusqu'au jour où cette colonne n'existe pas encore",
        "**L'identifiant** : une colonne de texte presque unique par ligne. L'atelier l'écarte déjà des entrées, puisqu'un texte à plus de douze valeurs ne s'encode pas ; le piège dit au visiteur pourquoi elle manque",
        "**La classe rare** : moins de quinze pour cent. L'exactitude ne dit plus rien, et le signaler vaut mieux que d'afficher un score flatteur",
        "**Les échelles** : un rapport d'écarts types supérieur à cent. Sans mise à l'échelle, la grande colonne écrase la petite, qui cesse d'exister pour le modèle",
        "**Les cases vides** : plus de cinq pour cent dans une colonne. Les remplacer par la moyenne en silence fausse tout ce qui suit",
        "**La colonne constante** : la même valeur partout. Elle n'apprend rien au modèle et l'encombre",
      ],
    },
    {
      titre: "Les deux expériences du sujet, en boutons",
      points: [
        "**La mise à l'échelle** se coupe et se remet. Sur le tableau piégé, une colonne varie 19 090 fois plus que sa voisine : sans mise à l'échelle, l'exactitude tombe de 0,983 à 0,922, soit exactement le niveau de la réponse la plus bête",
        "**Le nombre de groupes** se règle de deux à huit quand on partitionne. La dispersion baisse toujours quand on en ajoute un : ce n'est donc pas elle qui dit le bon nombre, c'est l'endroit où elle cesse de baisser vite. Sur les iris : 1,482 à deux groupes, 0,934 à trois, puis la pente s'adoucit",
      ],
    },
    {
      titre: "Deux pièges que j'ai créés moi-même",
      points: [
        "Le détecteur d'identifiant marquait une grandeur continue : une mesure a naturellement presque une valeur par ligne. Il ne regarde plus que les colonnes de texte, sinon il faisait exclure une vraie donnée",
        "La mise à l'échelle doit être calculée **après** le découpage et sur la partie d'entraînement seulement. La calculer sur tout le tableau fait passer de l'information de la partie d'essai vers l'entraînement : le résultat est plus beau, et faux",
      ],
    },
  ],
  lecons: [
    {
      titre: "Un modèle parfait est une alarme",
      texte:
        "Sur le tableau piégé, le modèle atteint 1,000 d'exactitude. Un débutant est content. En réalité une colonne contenait le coût de la réparation, proche de zéro sans panne et élevé après une panne, corrélé à 99 pour cent avec la réponse. L'atelier le dit avant d'entraîner, et le bouton d'exclusion fait tomber le chiffre à 0,983.",
    },
  ],
  film: {
    src: "/videos/rivtaupe.mp4",
    affiche: "/videos/rivtaupe.webp",
    duree: "5 min 45, commenté à la voix",
    legende:
      "Tourné sur l'atelier en ligne : 1 200 machines et un score parfait, 1,000, qui est une alarme ; la fuite repérée puis exclue, l'exactitude retombe à 0,983 ; sans mise à l'échelle, le modèle répond toujours pas de panne et tombe sur la référence, 0,922 ; la consommation de 398 voitures, où l'échelle ne change presque rien au score mais renverse le classement des colonnes ; les iris de Fisher, les k-moyennes et le coude à trois groupes ; enfin un fichier déposé à la main, deux anneaux l'un dans l'autre, et le relais vers RivFourmi.",
    chapitres: [
      { instant: 0, titre: "Un tableau, et de l'IA à faire" },
      { instant: 9, titre: "Ne pas croire un chiffre" },
      { instant: 19, titre: "D'où ça vient" },
      { instant: 31, titre: "Un score parfait" },
      { instant: 42, titre: "Une alarme, pas un succès" },
      { instant: 54, titre: "Cinq pièges" },
      { instant: 63, titre: "La fuite" },
      { instant: 72, titre: "Sans la fuite" },
      { instant: 83, titre: "Six pannes manquées" },
      { instant: 94, titre: "Une classe rare" },
      { instant: 102, titre: "Des échelles sans commune mesure" },
      { instant: 112, titre: "Sans mise à l'échelle" },
      { instant: 123, titre: "Aucune panne prédite" },
      { instant: 133, titre: "Des poids incomparables" },
      { instant: 143, titre: "Après le découpage" },
      { instant: 153, titre: "L'identifiant" },
      { instant: 164, titre: "Le banc d'essais" },
      { instant: 173, titre: "Prédire une grandeur" },
      { instant: 184, titre: "Une autre référence" },
      { instant: 196, titre: "Presque rien ne change" },
      { instant: 207, titre: "Le classement se renverse" },
      { instant: 216, titre: "Les iris, sans échelle" },
      { instant: 229, titre: "Ne pas conclure trop vite" },
      { instant: 240, titre: "L'alerte disparaît" },
      { instant: 250, titre: "Grouper" },
      { instant: 261, titre: "Six groupes" },
      { instant: 272, titre: "Le coude" },
      { instant: 282, titre: "Mon propre fichier" },
      { instant: 293, titre: "Une frontière courbe" },
      { instant: 303, titre: "Deux anneaux" },
      { instant: 314, titre: "La méthode" },
      { instant: 324, titre: "Un défaut corrigé" },
      { instant: 335, titre: "À vous" },
    ],
  },
  demos: [
    {
      libelle: "Ouvrir RivTaupe",
      url: "https://rivarche.vercel.app/taupe",
      detail: "Prenez le troisième exemple : c'est celui qui apprend le plus",
    },
  ],
  depots: [{ libelle: "RivArche", url: null, visibilite: "prive", detail: "Le dossier `src/ateliers/taupe`" }],
};

export default fiche;
