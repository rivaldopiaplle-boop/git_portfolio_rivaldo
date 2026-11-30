import type { Projet } from "../types";
import endroits from "./endroits.webp";
import methode from "./methode.webp";
import rate from "./rate.webp";
import repare from "./repare.webp";

const fiche: Projet = {
  slug: "rivlevrier",
  ordre: 32,
  titre: "RivLévrier",
  accroche:
    "Une voiture filme sa piste, un réseau dit vers où braquer, et le virage qu'il n'a presque jamais vu lui échappe.",
  resume:
    "Le sixième atelier de RivArche, construit sur un enregistrement réel : 25 214 images d'une voiture à deux roues motrices sur un tapis de circuit, et la commande envoyée à ses roues à chaque instant. Le sujet n'est pas de conduire, c'est de montrer ce qu'un jeu de données déséquilibré fait à un réseau. Le virage à droite n'apparaît que 221 fois sur 19 828 images d'apprentissage : le pilote ordinaire obtient une belle justesse globale en ne le proposant jamais, c'est-à-dire en ratant exactement le moment où il fallait réagir. Le visiteur dispose de deux réparations, une qui marche et une qui échoue, et les deux affichent leur prix.",
  categorie: "ia-donnees",
  statut: "en-ligne",
  annee: "2026",
  cadre: "ENIB · module IAS, travail pratique de conduite autonome",
  couleur: "#16b07d",
  stack: ["typescript", "react", "vite", "tailwind", "python", "pytorch", "onnx", "vercel"],
  couverture: {
    src: repare,
    alt: "Le film de la piste, les trois commandes et le ruban des erreurs",
    format: "ecran",
  },
  galerie: [
    {
      src: rate,
      alt: "Le pilote ordinaire face à un virage à droite",
      legende:
        "Le ruban du bas dit tout : la voiture au-dessus, le pilote au-dessous. Les bandes ambre du haut sont les virages à droite, et il n'y en a aucune en bas. Le pilote ordinaire ne propose jamais cette commande, et il affiche quand même 70,9 pour cent de justesse globale",
      format: "ecran",
    },
    {
      src: repare,
      alt: "Le pilote dont les commandes ont été pesées",
      legende:
        "Une erreur sur le virage rare lui a coûté trente fois plus cher à l'apprentissage. Il passe de 0 à 40,4 pour cent sur ce virage, et le tout droit perd trois points, de 73,2 à 70,0. Le réseau n'a pas appris quelque chose en plus : il a déplacé son attention",
      format: "ecran",
    },
    {
      src: endroits,
      alt: "Les endroits décisifs, posés sur le film",
      legende:
        "On cache un carré de l'image, on redemande au pilote, on mesure ce que sa confiance perd. La chaleur se pose sur le film lui-même et se refait à chaque image, même pendant la lecture : une carte figée décrirait une autre image que celle qu'on regarde",
      format: "ecran",
    },
    {
      src: methode,
      alt: "Les mesures qui ont décidé des réglages",
      legende:
        "Quatre décalages d'étiquette essayés, un entraînement chacun, et le tableau complet des trois pilotes sur les 5 386 images d'épreuve. Rien n'est affirmé sans son chiffre",
      format: "ecran",
    },
  ],
  chiffres: [
    { valeur: 25214, libelle: "images d'un enregistrement réel, appariées à la commande en vigueur" },
    { valeur: 221, libelle: "virages à droite dans l'apprentissage, contre 11 479 à gauche" },
    { valeur: 40, suffixe: " %", libelle: "du virage rare retrouvé en pesant les commandes, contre 0 sans rien" },
    { valeur: 300, suffixe: " ms", libelle: "de retard entre ce que l'image montre et ce que la personne commande" },
  ],
  probleme:
    "L'énoncé demande de prédire la commande des roues à partir de l'image de la piste. Une démonstration honnête de cet exercice ne peut pas se contenter d'afficher une justesse : sur ces données, répondre toujours la commande la plus fréquente donne déjà 60,9 pour cent sans rien avoir appris.",
  sections: [
    {
      titre: "La voiture sait quoi, au juste",
      texte:
        "Avant d'entraîner quoi que ce soit, il a fallu lire ce que l'enregistrement contient vraiment.",
      points: [
        "Trois séances, **25 214 images** de 224 pixels de côté, à 22 par seconde, et un fichier d'étiquettes au format `temps ; vitesse A ; vitesse B ; quatre broches`",
        "Les **quatre broches** ne changent rien à ce qu'on voit : mesuré en cherchant de combien la scène glisse entre deux images prises sous la même commande. Les prédire serait prédire du bruit, et l'atelier le dit",
        "La **roue arrêtée**, elle, se voit : quand c'est la gauche, la scène glisse vers la droite d'un pixel en moyenne, quand c'est la droite elle glisse dans l'autre sens. C'est donc le braquage qui est prédit",
        "Le flux d'images s'interrompt 178 fois pendant plus d'une demi-seconde : une image qui suit un trou de plus de deux secondes est jetée, parce que la commande en vigueur n'a plus de rapport avec ce qu'on voit",
      ],
    },
    {
      titre: "La coupure qui ne triche pas",
      texte:
        "Deux images consécutives d'un film à 22 images par seconde sont des jumelles : elles diffèrent de dix niveaux de gris sur 255.",
      points: [
        "Un tirage au hasard aurait mis la jumelle de chaque image apprise dans l'épreuve, et la justesse affichée aurait été un mensonge",
        "La coupure se fait donc par **blocs de temps** : 19 828 images pour apprendre, 5 386 pour juger",
        "Le film montré au visiteur ne vient que des blocs d'épreuve. Montrer le réseau répondre sur des images qu'il a apprises serait une tricherie de plus",
      ],
    },
    {
      titre: "La personne réagit en retard",
      texte:
        "La commande enregistrée n'est pas ce que l'image demande : c'est ce qu'une personne a fait après l'avoir vue. Elle voit le virage, puis elle braque.",
      points: [
        "Avant de chercher un meilleur réseau, le **plafond** a été mesuré : sur 23 134 paires d'images prises à moins de 120 millisecondes d'écart, seules **0,8 pour cent** portent deux commandes différentes. L'étiquette était nette, donc le problème n'était pas le bruit",
        "Quatre décalages essayés, un entraînement chacun : 0 ms donne 56,4 pour cent de moyenne par commande, 150 ms 49,4, **300 ms 62,1**, 450 ms 57,8",
        "Sur le virage rare l'écart est plus net encore : 23,3 pour cent contre **40,4**. C'était la vraie cause de la faiblesse, et elle n'était pas dans le modèle",
      ],
    },
    {
      titre: "Deux réparations, une seule marche",
      texte:
        "Le visiteur change de pilote et lit le prix de chaque choix. C'est la règle de tout RivArche : on peut casser, on doit pouvoir réparer, et la réparation affiche son coût.",
      points: [
        "**Peser les commandes** : une erreur sur le virage rare coûte trente fois plus cher à l'apprentissage. Il passe de 0 à 40,4 pour cent, et le tout droit perd trois points",
        "**Retourner l'image en miroir**, qui semblait malin puisqu'un virage à gauche y devient un virage à droite : il reste à zéro sur le virage rare et le tout droit tombe de 73,2 à 62,3. La piste n'est pas symétrique, la caméra n'est pas centrée, et une façon de conduire encore moins",
        "**Plus d'entraînement efface la classe rare** : passer de huit à douze passages sur les images fait retomber ce virage de 40 à 21 pour cent pendant que la perte baisse. Avec 221 exemples, le réseau finit par les traiter comme du bruit",
      ],
    },
    {
      titre: "Une place qui ne s'efface pas",
      texte:
        "Une première version du réseau faisait la moyenne de son image avant de décider, ce qui est l'usage courant.",
      points: [
        "Braquer à gauche ou à droite est une question de **place**, et une moyenne efface justement la place",
        "Le virage rare restait à zéro quoi qu'on fasse, et la pondération ne servait à rien",
        "La grille de 4 par 4 part maintenant entière dans la dernière couche. Cela coûte trois mille poids, et c'est ce qui a rendu la pondération efficace",
      ],
    },
  ],
  lecons: [
    {
      titre: "Une justesse globale sur un jeu qui penche ne mesure rien",
      texte:
        "Répondre toujours la commande la plus fréquente donne déjà 60,9 pour cent sur l'épreuve, sans rien avoir appris. Le grand chiffre de cet atelier est donc la moyenne des trois commandes, où la plus bête des machines plafonne à 33 pour cent. Tant que le chiffre affiché récompense l'immobilité, aucune réparation ne se voit.",
    },
    {
      titre: "Chercher le plafond avant de chercher un meilleur modèle",
      texte:
        "Sur 23 134 paires d'images presque identiques, seules 0,8 pour cent portent deux commandes différentes : l'étiquette était nette, le bruit n'était pas en cause. Ce qui manquait était l'alignement entre l'image et la commande, parce qu'une personne réagit avec du retard. Une mesure de dix lignes a évité de changer la mauvaise pièce.",
    },
    {
      titre: "Un défaut d'architecture se déguise en défaut de données",
      texte:
        "Le réseau faisait la moyenne de son image avant de décider, ce qui est l'usage courant. Braquer à gauche ou à droite est pourtant une question de place, et une moyenne efface la place : le virage rare restait à zéro quoi qu'on tente, et la pondération semblait inutile. Elle ne l'était pas.",
    },
  ],
  depots: [{ libelle: "RivArche", url: null, visibilite: "prive", detail: "Le dossier `src/ateliers/levrier` et les outils d'entrainement" }],
  demos: [
    {
      libelle: "Ouvrir RivLévrier",
      url: "https://rivarche.vercel.app/levrier",
      detail: "le film, les trois pilotes et leurs mesures, dans le navigateur",
    },
  ],
};

export default fiche;
