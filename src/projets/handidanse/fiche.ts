import type { Projet } from "../types";
import assistance from "./assistance.webp";
import fauteuil from "./fauteuil.webp";
import mesures from "./mesures.webp";
import pire from "./pire.webp";
import profil from "./profil.webp";
import reseau from "./reseau.webp";

const fiche: Projet = {
  slug: "handidanse",
  ordre: 33,
  titre: "RivCygne",
  accroche:
    "Une personne en fauteuil danse des bras : un avatar danse sur scène avec tout le corps, et ce sont ses bras à elle qui commandent les jambes. Le cygne glisse sans effort apparent, et ce sont ses pattes, sous l'eau, qui travaillent.",
  resume:
    "Projet d'étude et de recherche à l'ENIB. Sur scène, un avatar montre une personne qui danse, captée en direct. Quand cette personne est en fauteuil, ou qu'un bras ne monte pas, le geste réel ne suffit plus à remplir la scène : un réseau complète le mouvement, avec audace et fluidité, pendant que la personne garde la conduite. Le cas qui compte le plus est celui d'une personne assise dont l'avatar est mis debout : ses jambes doivent faire de vrais pas qui vont avec ses mains, sans bouger pour bouger, sans glisser, buste droit. Le travail a surtout consisté à trouver et à fermer les fuites par lesquelles le réseau trichait.",
  categorie: "ia-donnees",
  statut: "en-ligne",
  annee: "2026",
  cadre: "ENIB · projet d'étude et de recherche, assistance au mouvement dansé",
  couleur: "#7f4ac4",
  stack: ["python", "pytorch", "godot", "numpy", "onnx", "typescript", "react", "vercel"],
  couverture: {
    src: assistance,
    alt: "L'avatar assisté, et le fantôme orange du mouvement réel",
    format: "ecran",
  },
  galerie: [
    {
      src: assistance,
      alt: "L'assistance au travail, avec le fantôme du geste réel",
      legende:
        "Le squelette orange est le mouvement réellement capté, l'avatar est le résultat. Le curseur d'assistance dose le mélange, de zéro à cent pour cent : à zéro on voit le geste nu, à cent on voit ce que le réseau en fait. Les sphères sont des cibles à atteindre, et le compteur dit combien chacun en touche",
      format: "ecran",
    },
    {
      src: fauteuil,
      alt: "Le cas réel : fauteuil, bras limités",
      legende:
        "Le cas qui a dicté tout le reste. La personne est assise et ses bras ont peu d'amplitude. Le menu liste les cas réels et les cas simulés : lenteur, geste inachevé, un bras immobile, un bras qui ne monte pas haut. Chacun a servi à éprouver le modèle séparément",
      format: "ecran",
    },
    {
      src: mesures,
      alt: "Les écarts mesurés, couche par couche",
      legende:
        "L'écran affiche l'écart moyen au geste capté pour chaque étage du traitement : complétion seule 4,3 cm, amplification seule 1,3 cm, lissage seul 1,2 cm, et 6,0 cm pour la chaîne entière. Un écran qui montrerait seulement le résultat final ne dirait pas quel étage coûte",
      format: "ecran",
    },
    {
      src: profil,
      alt: "Le profil et les jauges",
      legende:
        "Le profil n'est pas un filtre sur les données captées : en production, le geste n'est jamais transformé, le profil ne renseigne que le réseau. Les quatre jauges, hauteur des genoux, extension des jambes, écartement des bras, ouverture des coudes, sont des consignes apprises et non des corrections géométriques",
      format: "ecran",
    },
    {
      src: reseau,
      alt: "La capture en direct de l'équipe",
      legende:
        "Les poses arrivent en direct par le réseau, dix-sept points par personne, et l'écran dit ce qu'il reçoit : poses par seconde, adresse d'envoi, personne suivie et personnes vues. Sans cette ligne, une capture muette ressemble à une capture qui marche",
      format: "ecran",
    },
    {
      src: pire,
      alt: "Le pire cas gardé à l'écran",
      legende:
        "La capture du pire cas est gardée et montrée, pas écartée. Un projet qui ne publie que ses meilleures images ne permet à personne de juger ce qu'il vaut vraiment",
      format: "ecran",
    },
  ],
  chiffres: [
    { valeur: 0.53, libelle: "de lien entre les bras et les jambes, contre 0,43 au départ et 0,69 pour un vrai danseur" },
    { valeur: 1.6, suffixe: " cm", libelle: "de glissement du pied, contre 4,2 au départ : le défaut le plus visible à l'oeil" },
    { valeur: 9, libelle: "leçons écrites, chacune payée par un entraînement complet" },
    { valeur: 2.1, suffixe: " h", libelle: "de danses AIST++ utilisées pour le répertoire de pas" },
    { valeur: 7.4, suffixe: " Mo", libelle: "le réseau entier, exporté en ONNX et vérifié image par image contre PyTorch" },
  ],
  probleme:
    "Une personne en fauteuil qui danse des bras ne peut pas remplir une scène. Mais un avatar à qui l'on donne des jambes au hasard ne danse pas non plus : il bouge pour bouger. Il fallait que les jambes de l'avatar soient commandées par les mains de la personne, et que cela se mesure au lieu de se juger à l'oeil.",
  sections: [
    {
      titre: "Les fuites, et comment on les a trouvées",
      texte:
        "Le réseau trichait, et ses chiffres étaient bons. Trois fuites, chacune découverte en mesurant plutôt qu'en regardant.",
      points: [
        "**Par les jambes assises.** Les jambes de l'entrée étaient calculées depuis les vrais pas du danseur : le réseau les recopiait au lieu de les déduire des bras. Corrigé en les remplaçant par des jambes de fauteuil",
        "**Par le bassin et le buste.** Le bassin d'un danseur debout tourne à chaque pas et ses épaules se balancent : le réseau lisait les pas là. Une personne assise n'a pas ces indices. Le diagnostic le montre, l'amplitude du buste tombe de 0,89 à 0,55 une fois figée, et la correction s'applique à l'apprentissage **et** à la validation",
        "**Par le profil.** Avec le profil valide, une personne assise mise debout était un cas jamais vu, et le réseau recopiait. Le moteur passe maintenant le bon profil au réseau",
        "La leçon qui porte le plus loin : **ne pas juger sur la simulation seule**. Un balayage montait de 0,77 à 1,06 en simulation et ne changeait rien sur les vraies captures, tant que les fuites restaient",
      ],
    },
    {
      titre: "Ce qui se mesure, et ce qui ne se mesure pas",
      texte:
        "Trois mesures sur de vraies captures assises mises debout, et une quatrième qui sert de plafond.",
      points: [
        "**Le lien entre les bras et les jambes** : 0,43 pour la première version, 0,47 puis **0,53** pour celle en service. Un vrai danseur est à 0,69, et c'est la seule référence qui vaille",
        "**Le pied qui glisse** : 4,2 cm puis 1,8 puis **1,6**. C'est le défaut qu'un spectateur voit en premier",
        "**Le rythme** : 0,16 puis 0,12 puis 0,13. Il n'a pas progressé, et le dire vaut mieux que de choisir une autre mesure",
        "Le score métier plafonne vers 1,0 quels que soient les réglages, sur quatre essais : **la limite vient du type de modèle**, pas des réglages. C'est ce qui justifie la piste suivante, un modèle génératif",
      ],
    },
    {
      titre: "Une correction retirée, et pourquoi",
      texte:
        "Debout, l'avatar garde les cuisses penchées de 20 à 23 degrés en médiane, souvent plaquées à 37 par le garde-fou.",
      points: [
        "Une correction géométrique ramenait la cuisse à 6 degrés. Elle a été essayée, puis **retirée** : elle abîmait les données simulées",
        "Le problème reste ouvert, et il est écrit comme tel. Un modèle génératif devrait produire lui-même des cuisses debout",
        "Même chose pour le répertoire de pas par appariement sur 2,1 heures de danses AIST++ : les pieds étaient propres, mais les danses paraissaient bizarres à l'oeil et le lien bras-jambes tombait à 0,32. Coupé par défaut",
      ],
    },
    {
      titre: "Ce qui vient du dépôt d'origine, et ce qui est de moi",
      texte:
        "Le dépôt est une bifurcation d'un projet public, et il faut le dire avant qu'on le découvre.",
      points: [
        "**Du dépôt d'origine** : la démonstration web de pose par KalidoKit, qui a servi de point de départ",
        "**De moi** : tout le dossier `poc`, c'est-à-dire l'interface Godot, le moteur de posture, le réseau et son entraînement, les diagnostics de fuite, le protocole de réception des poses de l'équipe, et les mesures",
        "Le dépôt est **privé** : il contient les captures de l'équipe, donc des mouvements de personnes réelles",
      ],
    },
    {
      titre: "Le mettre en ligne, sans le trahir",
      texte:
        "La démonstration est une application Godot pilotée par un moteur Python en UDP. Godot exporte un binaire, pas une page, et PyTorch pèse des centaines de mégaoctets : rien de cet assemblage ne se dépose sur une adresse. Ce qui compte, si.",
      points: [
        "**Le réseau tourne dans le navigateur**, image par image, et ce n'est pas une vidéo. Exporté en ONNX, il est vérifié contre PyTorch sur la même séquence, image par image comme la page le fera : 1e-6 d'écart. Un second contrôle vérifie que l'état caché agit, parce qu'un graphe qui perdrait la mémoire du GRU passerait le premier par accident",
        "**Trois sources** : les captures du projet, la caméra du visiteur, et une limitation appliquée en direct sur son propre geste. Rien ne quitte sa machine, et la page n'a aucun serveur à qui parler",
        "**Une étape manquait, et elle ne plantait pas.** Une personne en fauteuil s'appuie sur son dossier : son buste penche de trente degrés en permanence, et l'avatar debout dansait couché. Le moteur retire cet appui avant le réseau. De 30,5 degrés de médiane à 11,2, soit celle d'un danseur debout",
        "**La caméra est la seule partie qu'aucune sonde ne peut voir** : on ne met pas un danseur devant un navigateur sans écran. Tout ce qui peut y être faux sans rien casser, un axe échangé, un lacet qui fait un tour sur lui-même, vit donc à part et se compare au moteur sur deux cas : 3,6e-6 d'écart, et la posture lue est la bonne des deux côtés",
        "**Un avatar de même posture que la personne ne doit rien changer.** La page l'affiche en permanence : zéro centimètre d'écart, et on le vérifie à l'oeil en montant l'assistance à cent",
      ],
    },
  ],
  lecons: [
    {
      titre: "Un chiffre qui monte en simulation ne prouve rien",
      texte:
        "Un balayage de réglages faisait passer le score de 0,77 à 1,06 en simulation sans rien changer sur les vraies captures. La simulation était faite des mêmes données que l'apprentissage, donc elle récompensait la fuite au lieu de la punir. Tant qu'une mesure et un apprentissage partagent leur source, la mesure ne peut pas arbitrer.",
    },
    {
      titre: "Une correction géométrique se retire quand elle abîme ailleurs",
      texte:
        "Ramener la cuisse de l'avatar à 6 degrés rendait la posture debout plus crédible et détruisait les données simulées. Elle a été retirée et le problème laissé ouvert, écrit noir sur blanc, plutôt que gardé parce qu'il avait coûté du travail.",
    },
    {
      titre: "Le profil renseigne, il ne transforme pas",
      texte:
        "En production, le geste capté d'une personne n'est jamais modifié : le profil sert seulement à dire au réseau dans quel cas il se trouve. Transformer la donnée d'entrée aurait rendu impossible de distinguer ce que la personne a fait de ce que la machine a ajouté.",
    },
    {
      titre: "Un réseau mis en ligne traîne tout ce qui l'entoure",
      texte:
        "Exporter le réseau a pris une heure et il était juste du premier coup. Ce qui a résisté, c'est tout ce que le moteur faisait autour sans que ce soit écrit nulle part : retirer l'appui sur le dossier, suivre le lacet par le plus court chemin, tenir une taille qui ne dérive pas. Rien de cela ne plante. L'avatar danse simplement de travers, et il faut mesurer pour voir laquelle des trois manque.",
    },
    {
      titre: "Une partie qu'aucune sonde ne voit se sépare de son appareil",
      texte:
        "On ne met pas un danseur devant un navigateur sans écran, donc la caméra ne se vérifie pas de bout en bout. Le calcul a donc été sorti de l'appareil : seul, il reçoit les mêmes poses que le moteur d'origine et se compare à lui, articulation par articulation. Ce qui reste dans la partie non vérifiable tient alors en quinze lignes qui ne font qu'ouvrir un flux.",
    },
  ],
  depots: [
    {
      libelle: "dance_motion_capture",
      url: null,
      visibilite: "prive",
      detail: "Bifurcation d'un dépôt public. Privé parce qu'il contient les captures de l'équipe",
    },
    {
      libelle: "RivCygne, la page en ligne",
      url: null,
      visibilite: "prive",
      detail:
        "L'export du réseau en ONNX, la préparation des extraits et la page. Le code du réseau n'y est pas recopié : il est lu dans le dépôt du projet, qui reste le seul endroit où il vit",
    },
  ],
  film: {
    src: "/videos/rivcygne.mp4",
    affiche: "/videos/rivcygne.webp",
    duree: "5 min 41, commenté à la voix",
    legende:
      "L'atelier en ligne, situation par situation : une personne en fauteuil danse des bras et l'avatar marche ; une danse dont on connaît la réponse, et la mesure à côté de son témoin ; la posture fauteuil, les profils de handicap, un style du corpus public ; des bras complétés puis amplifiés, avec les verdicts rouges lus tels quels ; et la documentation, jusqu'aux 29 tests de validation et aux limites connues.",
    chapitres: [
      { instant: 0, titre: "Danser de tout le corps" },
      { instant: 9, titre: "Tout dans le navigateur" },
      { instant: 22, titre: "Qui a fait quoi" },
      { instant: 36, titre: "L'atelier" },
      { instant: 46, titre: "En orange, le geste capté" },
      { instant: 55, titre: "En bleu, l'IA de danse" },
      { instant: 65, titre: "Face, puis profil" },
      { instant: 75, titre: "Dessus, puis libre" },
      { instant: 84, titre: "Ce que voit le public" },
      { instant: 91, titre: "Et si l'on connaît la réponse ?" },
      { instant: 99, titre: "Un handidanseur simulé" },
      { instant: 109, titre: "En blanc, le modèle à suivre" },
      { instant: 119, titre: "La mesure, et son témoin" },
      { instant: 131, titre: "Posture fauteuil" },
      { instant: 141, titre: "Un verdict rouge" },
      { instant: 150, titre: "La grille gelée" },
      { instant: 160, titre: "Qui est sur scène" },
      { instant: 173, titre: "Le profil et son degré" },
      { instant: 182, titre: "Une danse du corpus public" },
      { instant: 192, titre: "Les bras complétés" },
      { instant: 205, titre: "Un verdict rouge, gardé" },
      { instant: 217, titre: "Les mêmes bras, amplifiés" },
      { instant: 229, titre: "Le tremblement enlevé" },
      { instant: 239, titre: "Rien ajouté : zéro" },
      { instant: 247, titre: "Les cibles lumineuses" },
      { instant: 256, titre: "Le compte des touches" },
      { instant: 267, titre: "La chaîne de traitement" },
      { instant: 276, titre: "Deux réseaux" },
      { instant: 288, titre: "Les mesures" },
      { instant: 300, titre: "29 tests sur 29" },
      { instant: 311, titre: "Les limites, franchement" },
      { instant: 320, titre: "Chercher avant d'écrire" },
      { instant: 331, titre: "À vous d'essayer" },
    ],
  },
  demos: [
    {
      libelle: "Ouvrir RivCygne",
      url: "https://rivcygne.vercel.app",
      detail:
        "le réseau tourne dans le navigateur, sur les captures du projet ou sur votre propre caméra",
    },
  ],
};

export default fiche;
