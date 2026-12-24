import type { Projet } from "../types";
import domaine from "./domaine.webp";
import entretien from "./entretien.webp";
import labos from "./labos.webp";
import progres from "./progres.webp";

const fiche: Projet = {
  slug: "rivpivert",
  ordre: 34,
  titre: "RivPivert",
  accroche:
    "Un site d'apprentissage où l'évaluation passe avant le cours : on répond d'abord, et l'explication vient avec la correction.",
  resume:
    "Neuf domaines, du développement à la robotique, et 127 épreuves. Cinq genres d'épreuve qui ne mesurent pas la même chose : la question mesure le savoir et se corrige par un programme ; l'atelier mesure le savoir-faire et fait tourner des essais sur le code de l'apprenant, en Python, dans son navigateur ; le raisonnement mesure la capacité à résoudre et se corrige par un modèle de langue contre une grille affichée d'avance ; l'arbitrage demande un remède et autant d'écarts qu'il y a de pièges ; la mise en ordre mesure le jugement sur des contraintes qui portent chacune leur raison. Et deux lectures du même résultat : une pour l'ingénieur qui veut savoir ce qu'il ne sait pas encore, une pour l'entretien, qui veut une phrase défendable appuyée sur une preuve.",
  categorie: "applications",
  statut: "en-ligne",
  annee: "2026",
  cadre: "Projet personnel, préparation d'entretien et consolidation",
  couleur: "#16b07d",
  stack: ["python", "django", "postgresql", "typescript", "react", "vite", "docker", "vercel"],
  couverture: {
    src: domaine,
    alt: "Un domaine, ses regroupements et ses leçons",
    format: "ecran",
  },
  galerie: [
    {
      src: domaine,
      alt: "L'écran d'un domaine, en trois colonnes",
      legende:
        "À gauche les regroupements, au centre les leçons avec ce qu'elles mesurent, à droite les filtres, le score par niveau et le compte des notions. La colonne de droite dit aussi combien de notions n'ont encore aucune évaluation : un site d'apprentissage qui cache ses trous ment sur sa couverture",
      format: "ecran",
    },
    {
      src: progres,
      alt: "Le tableau des progrès",
      legende:
        "Ce qu'il montre en premier est ce qui est à reprendre. Une évaluation ratée est l'information la plus utile d'un site d'apprentissage, et c'est celle que ces sites oublient le plus souvent de donner",
      format: "ecran",
    },
    {
      src: labos,
      alt: "Les laboratoires et leurs exercices",
      legende:
        "Trois laboratoires et leurs exercices, vérifiés par solution de référence. Les moteurs sont du Python exécuté dans le navigateur : il n'y a aucun service à démarrer, et le code de l'apprenant ne quitte pas sa machine",
      format: "ecran",
    },
    {
      src: entretien,
      alt: "La lecture pour un entretien",
      legende:
        "La même progression, relue pour un entretien : ce qui est défendable, avec la preuve derrière. Deux lectures du même résultat, parce qu'un recruteur et un ingénieur ne cherchent pas la même chose",
      format: "ecran",
    },
  ],
  chiffres: [
    { valeur: 9, libelle: "domaines, du développement à la robotique" },
    { valeur: 127, libelle: "épreuves réparties en cinq genres qui ne mesurent pas la même chose" },
    { valeur: 1.5, suffixe: " s", libelle: "pour le tableau de bord, contre 60 avant de rapprocher la base de la fonction" },
    { valeur: 0, suffixe: " €", libelle: "par mois : fonction sans serveur et base gérée, sans carte bancaire" },
  ],
  probleme:
    "Réviser en lisant donne l'illusion de savoir. On relit un cours, tout paraît évident, et on est incapable de le redire trois jours plus tard. Le site inverse l'ordre : il pose l'épreuve d'abord, et l'explication arrive avec la correction, au moment où l'on sait enfin ce qu'on ne savait pas.",
  sections: [
    {
      titre: "Cinq genres d'épreuve",
      texte:
        "Un seul correcteur pour tout aurait été plus simple à écrire, et il n'aurait rien mesuré.",
      points: [
        "**La question** mesure le savoir. La bonne réponse est connue, donc c'est un programme qui corrige, et les points tombent tout de suite",
        "**L'atelier** mesure le savoir-faire. Des essais tournent sur le code écrit par l'apprenant, en Python, **dans le navigateur** : rien à installer, rien à envoyer",
        "**Le raisonnement** mesure la capacité à résoudre. C'est le seul genre qui passe par un modèle de langue, parce que juger un texte libre contre une grille est exactement ce qu'une règle ne sait pas faire. La grille est affichée avant de répondre",
        "**L'arbitrage** pose un cas réel, souvent tiré d'un de mes projets : un seul remède à prendre, et les pièges à écarter. Le choix et les écarts se corrigent par un programme ; la justification écrite est posée à côté de celle de référence, pour voir ce qu'on n'a pas dit",
        "**La mise en ordre** mesure le jugement : chaque contrainte porte sa raison, et l'ordre se défend",
      ],
    },
    {
      titre: "Le modèle, et les trois garde-fous",
      texte:
        "Le fournisseur n'est pas décidé dans le code : trois variables d'environnement suffisent à en changer, et aucune ne nomme une marque.",
      points: [
        "Une correction déjà rendue est **gardée par empreinte** : la même réponse à la même épreuve ne se paie pas deux fois",
        "Le nombre d'appels par jour est borné dans le code, et l'écran dit ce qu'il reste",
        "Quand le modèle ne répond pas, la grille reste affichée et l'on se note dessus. La tentative est alors marquée **notée par soi-même** et comptée à part : le site ne prétend pas avoir évalué ce qu'il n'a pas évalué",
        "La clé n'est jamais dans un fichier et le navigateur ne la voit pas : il appelle le serveur, qui appelle le modèle",
      ],
    },
    {
      titre: "La mise en ligne, et les deux défauts qu'elle a révélés",
      texte:
        "Le site a tourné en local pendant des mois. Deux défauts n'existaient que parce qu'il y restait.",
      points: [
        "**SQLite ignore la longueur des colonnes, PostgreSQL les applique.** Trente-deux textes dépassaient leur borne depuis toujours, dont un renvoi de 518 caractères pour une colonne de 300, et rien ne l'avait jamais dit. Les deux champs concernés sont devenus du texte libre : une borne qu'un seul moteur fait respecter est une borne qui ment",
        "**Soixante secondes pour une page.** La base était à Francfort et la fonction à Washington : chaque requête traversait l'Atlantique, et le tableau de bord en fait plusieurs centaines. Rapprocher les deux l'a ramenée à 1,5 seconde, sans toucher une ligne de code",
        "Le disque d'une fonction sans serveur est en lecture seule et éphémère : la base est donc ailleurs, et les migrations se lancent depuis le poste avant la mise en ligne",
      ],
    },
    {
      titre: "Ce qui est décidé par soustraction",
      texte:
        "Les absences sont écrites dans le code avec leur raison, parce qu'une absence non expliquée se lit comme un oubli.",
      points: [
        "Pas de `auth`, pas d'`admin`, pas de sessions : il n'y a ni connexion ni mot de passe. Les installer au cas où ajoute quatre tables, un intergiciel sur chaque requête et une interface d'administration ouverte",
        "Pas de cadriciel d'API : installé puis retiré, parce qu'il importe les modèles d'authentification même sans qu'on lui demande d'authentification. Les deux pièces qu'on lui prenait tiennent en trente lignes",
        "Pas de protection contre la falsification de requête : elle sert à empêcher un autre site d'agir à la place d'une personne connectée. Sans compte, sans session et sans cookie, il n'y a rien à usurper. Le jour où un compte apparaît, elle revient, et le client doit poser le jeton",
      ],
    },
  ],
  lecons: [
    {
      titre: "Un moteur de base permissif cache les défauts jusqu'à la mise en ligne",
      texte:
        "SQLite accepte une chaîne de 518 caractères dans une colonne de 300. PostgreSQL la refuse. Le contenu était faux depuis des mois et aucun test ne pouvait le voir, puisque les tests tournaient aussi sur SQLite. Développer sur un moteur et servir sur un autre, c'est se réserver une classe entière de surprises pour le jour de la mise en ligne.",
    },
    {
      titre: "La distance entre le code et la base est une décision d'architecture",
      texte:
        "Le même code mettait 60 secondes depuis Washington et 1,5 seconde depuis Francfort, avec la base à Francfort. Une page qui fait quelques centaines de requêtes paie l'aller-retour à chaque fois. Avant d'optimiser les requêtes, il faut regarder où elles vont.",
    },
    {
      titre: "Un site d'apprentissage doit montrer ses trous",
      texte:
        "Chaque domaine affiche combien de ses notions n'ont encore aucune évaluation. C'est un chiffre désagréable et c'est le plus honnête : sans lui, un domaine à trois épreuves ressemble à un domaine fini.",
    },
  ],
  depots: [
    {
      libelle: "RivPivert",
      url: null,
      visibilite: "prive",
      detail: "Le serveur Django, le client React et le contenu en JSON versionné",
    },
  ],
  film: {
    src: "/videos/rivpivert.mp4",
    affiche: "/videos/rivpivert.webp",
    duree: "6 min 42, commenté à la voix",
    legende:
      "Tourné sur le site en ligne, avec un carnet neuf : zéro point sur 659 ; un domaine qui montre ses trous, 218 notions dont 111 sans évaluation ; une question ratée exprès puis refaite, la tautologie expliquée ; l'atelier où l'on écrit l'essai qui accuse le défaut sans le corriger ; un raisonnement corrigé par un modèle de langue, critère par critère, contre un barème affiché d'avance ; l'arbitrage et la mise en ordre ; enfin le simulateur d'architecture, où une boutique sur un seul serveur tient 83 pour cent, puis 99,3 pour cent pour 106 euros par mois avec un répartiteur et une seconde machine.",
    chapitres: [
      { instant: 0, titre: "Répondre d'abord" },
      { instant: 9, titre: "Un carnet neuf" },
      { instant: 19, titre: "D'où ça vient" },
      { instant: 34, titre: "Un domaine" },
      { instant: 43, titre: "Montrer ses trous" },
      { instant: 55, titre: "Une leçon" },
      { instant: 69, titre: "Trois mesures" },
      { instant: 79, titre: "Lequel n'attrape rien" },
      { instant: 90, titre: "Une erreur expliquée" },
      { instant: 99, titre: "La tautologie" },
      { instant: 110, titre: "Refaire" },
      { instant: 117, titre: "Accuser, pas corriger" },
      { instant: 131, titre: "Rien n'accuse" },
      { instant: 142, titre: "Un essai qui accuse tout" },
      { instant: 156, titre: "La règle du métier" },
      { instant: 168, titre: "Valider" },
      { instant: 175, titre: "Le barème d'abord" },
      { instant: 189, titre: "Ma réponse" },
      { instant: 198, titre: "Le correcteur" },
      { instant: 210, titre: "Les garde-fous" },
      { instant: 224, titre: "Un remède, des pièges" },
      { instant: 236, titre: "Le piège oublié" },
      { instant: 248, titre: "Côte à côte" },
      { instant: 257, titre: "Onze étapes" },
      { instant: 267, titre: "Ranger" },
      { instant: 276, titre: "Une contrainte rompue" },
      { instant: 290, titre: "Une raison par contrainte" },
      { instant: 301, titre: "Les laboratoires" },
      { instant: 312, titre: "Un serveur unique" },
      { instant: 326, titre: "La panne de dix heures" },
      { instant: 336, titre: "Deux serveurs" },
      { instant: 344, titre: "Le relais" },
      { instant: 355, titre: "Le code du dessin" },
      { instant: 364, titre: "Les progrès" },
      { instant: 374, titre: "L'entretien" },
      { instant: 384, titre: "Un carnet, une phrase" },
      { instant: 396, titre: "À vous" },
    ],
  },
  demos: [
    {
      libelle: "Ouvrir RivPivert",
      url: "https://rivpivert.vercel.app",
      detail: "les neuf domaines, les laboratoires et la lecture pour un entretien",
    },
  ],
};

export default fiche;
