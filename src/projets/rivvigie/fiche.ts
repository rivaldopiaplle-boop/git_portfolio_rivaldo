import type { Projet } from "../types";
import accueil from "./accueil.webp";
import alertes from "./alertes.webp";
import demonstration from "./demonstration.webp";
import ingestion from "./ingestion.webp";
import magasins from "./magasins.webp";
import metriques from "./metriques.webp";
import registre from "./registre.webp";
import tableau from "./tableau.webp";
import telephone from "./telephone.webp";

const DEPOT = "https://github.com/rivaldopiaplle-boop/git_rivvigie";

const fiche: Projet = {
  slug: "rivvigie",
  ordre: 23,
  titre: "RivVigie",
  accroche:
    "Surveiller la chaîne du froid d'un magasin, et prévenir avant la perte : une mesure toutes les cinq minutes au lieu de deux relevés par jour.",
  resume:
    "Dans un magasin alimentaire, les températures se relèvent à la main une ou deux fois par jour, sur une feuille. Entre deux relevés, personne ne voit rien : une panne à 21 h se découvre à 8 h, et la marchandise est perdue. Un seul épisode a coûté 21 000 euros au prix d'achat dans un Intermarché de Gradignan. RivVigie reçoit les mesures en continu, applique les seuils réglementaires, ouvre l'alerte, et tient le registre qu'un contrôle sanitaire demandera. Il est en ligne : un visiteur rejoue une journée de magasin, y provoque une panne, et regarde la plateforme la nommer. Le projet sert aussi de support à une chaîne DevOps complète, construite étape par étape.",
  categorie: "devops",
  statut: "en-ligne",
  annee: "2026",
  cadre: "Projet personnel · support de la chaîne DevOps",
  couleur: "#0f766e",
  stack: [
    "python",
    "fastapi",
    "django",
    "postgresql",
    "redis",
    "react",
    "typescript",
    "vite",
    "mui",
    "docker",
    "render",
    "neon",
    "linux",
    "prometheus",
  ],
  couverture: {
    src: accueil,
    alt: "Le tableau de bord du technicien : l'état du parc, les alertes à traiter et les magasins",
    format: "ecran",
  },
  galerie: [
    {
      src: accueil,
      alt: "Le tableau de bord du technicien",
      legende:
        "L'état du parc en une phrase, puis les alertes à traiter, les meubles silencieux et les agents muets, les plus graves et les magasins. Chaque compte ouvre sur l'écran de son métier",
      format: "ecran",
    },
    {
      src: demonstration,
      alt: "La démonstration : une coupure de courant nommée par la plateforme",
      legende:
        "Le visiteur coupe le courant du magasin, la journée se rejoue en accéléré par la vraie chaîne, et la plateforme doit nommer la panne. Cette capture vient de la pile locale, 2,8 s ; en ligne, la même panne a été nommée en 0,2 s",
      format: "ecran",
    },
    {
      src: alertes,
      alt: "Les alertes du technicien et la courbe d'un meuble",
      legende:
        "La plus grave d'abord, et la courbe du meuble choisi : le seuil réglementaire en pointillé, l'instant de sortie en rouge, la conduite à tenir. Acquitter veut dire vu, pas réglé : l'alerte ne se ferme que quand la température redescend",
      format: "ecran",
    },
    {
      src: registre,
      alt: "Le registre du responsable qualité",
      legende:
        "Le mois jour par jour, le seuil en vigueur avec son texte, et l'export CSV qu'un contrôle sanitaire demandera. Aucune ligne ne se modifie ni ne s'efface, ni à l'écran ni en base",
      format: "ecran",
    },
    {
      src: magasins,
      alt: "Le mur des magasins du responsable du parc",
      legende:
        "Chaque magasin avec sa pire alerte, ses agents muets et ses meubles silencieux, le plus préoccupant en tête",
      format: "ecran",
    },
    {
      src: telephone,
      alt: "La démonstration sur un téléphone",
      legende: "Les mêmes écrans sur un téléphone, sans zoom ni défilement de côté",
      format: "mobile",
    },
    {
      src: ingestion,
      alt: "La documentation de l'ingestion",
      legende:
        "Le service d'entrée se décrit lui-même. Il est sans état et idempotent : un capteur qui perd le réseau puis réémet ne crée pas deux fois la même mesure",
      format: "ecran",
    },
    {
      src: metriques,
      alt: "Les mesures du service, au format Prometheus",
      legende:
        "Les compteurs que Prometheus viendra lire. Distinguer un équipement en panne d'un agent en panne est ce qui compte : confondre les deux fait perdre la marchandise",
      format: "ecran",
    },
    {
      src: tableau,
      alt: "La première version du tableau de bord",
      legende:
        "La première version du tableau, avant les écrans React. C'est sur elle qu'un compte faux s'est vu, plus bas sur cette page",
      format: "ecran",
    },
  ],
  chiffres: [
    { valeur: 0.2, suffixe: " s", libelle: "en ligne, entre le premier relevé d'une coupure de courant et l'alerte qui la nomme" },
    { valeur: 870, libelle: "relevés d'une journée rejouée en ligne : 870 acceptés, 870 au registre, aucun perdu" },
    { valeur: 204, libelle: "contrôles automatiques : unitaires, API, intégration, interface, et trois sur le site en ligne" },
    { valeur: 0, suffixe: " €", libelle: "par mois : offres gratuites de Render et de Neon, et chaque compromis écrit" },
  ],
  probleme:
    "Le règlement européen 852/2004 impose une surveillance des températures, et l'arrêté du 21 décembre 2009 fixe les seuils. Dans les faits, cette surveillance tient à un stylo : un ou deux relevés manuels par jour, notés sur une feuille qui se remplit après coup et ne prouve rien en cas de litige. Entre deux relevés, il y a jusqu'à douze heures d'aveuglement, et c'est là que la marchandise se perd.",
  solution:
    "Trois services qui se parlent, et chacun a une raison d'exister seul. L'ingestion reçoit les mesures, les valide et les met en file : sans état, c'est elle qu'on multiplie quand le débit monte. Le travailleur d'alertes lit la file, enregistre et applique les seuils. L'API porte le parc, l'historique, le registre, et sert l'interface React où chaque métier a son écran. L'idempotence tient à deux étages, parce que le réseau d'une chambre froide tombe et qu'un agent réémet.",
  sections: [
    {
      titre: "Ce qui est fait, et ce qui ne l'est pas",
      texte:
        "Le projet avance par étapes, et chacune a sa preuve. Rien de ce qui n'est pas fait n'est annoncé comme fait, ici ou ailleurs.",
      points: [
        "**Fait** : les trois services en conteneurs, l'idempotence à deux étages, les seuils réglementaires par profil de meuble, l'ouverture et la fermeture d'alerte, et les mesures exposées au format Prometheus",
        "**Fait** : trois écrans, un par métier. Le technicien trie les alertes, lit la courbe du meuble et acquitte ; le responsable qualité lit le registre du mois et l'exporte ; le responsable du parc voit le mur des magasins",
        "**Fait** : la démonstration en ligne. Le visiteur choisit une panne parmi trois, coupure de courant, dégivrage bloqué ou agent muet, et la plateforme doit la nommer : il cause la panne, il ne règle pas l'affichage",
        "**Fait** : un script rejouable met tout en ligne depuis la description du dépôt : la base, la file, les deux services et leurs variables, sans jamais afficher un secret",
        "**Fait** : la garde, passée à la main avant de dire le projet fini. Aucun secret dans l'historique ; Django et deux paquets de l'interface mis à jour pour quatre failles graves ; pip retiré des images ; une politique de contenu posée et éprouvée dans Chrome, page par page. Restent 53 failles de Debian sans correctif publié, écrites avec la commande qui le prouve",
        "**À venir** : Jenkins, les manifestes Kubernetes, Prometheus et Grafana pour de vrai, Terraform et Ansible, Argo CD, et la portabilité sur un second cloud",
      ],
    },
    {
      titre: "Zéro euro par mois, et ses compromis",
      texte:
        "La version publique tourne sur les offres gratuites de Render et de Neon, lues sur leurs pages officielles avant d'être choisies. Chaque économie a un prix, et il est écrit plutôt que caché.",
      points: [
        "Un service gratuit s'endort après quinze minutes sans visite. La démonstration part d'un clic du visiteur, donc le sommeil ne ment pas : le premier clic attend le réveil, et l'écran le dit",
        "Aucun travailleur de fond n'est gratuit : celui des alertes vit dans le conteneur de l'API. C'est un compromis, pas une architecture, et la séparation reste la règle en local",
        "La file gratuite ne garde rien sur disque et peut redémarrer à tout moment. Un redémarrage perd au plus une journée rejouée, que le visiteur relance d'un clic",
        "La base gratuite fait un gigaoctet : chaque journée rejouée s'efface une heure après sa fin, sinon les clics des visiteurs finiraient par la remplir",
      ],
    },
    {
      titre: "Un chiffre faux qui avait l'air juste",
      texte:
        "La première capture du tableau de bord affichait 88 alertes sur un équipement qui en avait une. Le nombre était exactement celui de ses mesures.",
      points: [
        "Deux annotations qui joignent deux tables différentes multiplient leurs lignes l'une par l'autre : le compte des alertes était multiplié par le nombre de mesures",
        "Le défaut ne se voit pas en lisant le code, il se voit en regardant l'écran. C'est pour cela qu'une capture se relit avant d'être publiée",
      ],
    },
  ],
  feuilleDeRoute: [
    { titre: "Jenkins construit, scanne et signe", detail: "Un magasin refuse une image non signée : c'est la réponse au piratage des systèmes de dégivrage de novembre 2026.", etat: "prevu" },
    { titre: "Un magasin est un petit cluster", detail: "Kubernetes, parce que trente magasins sont trente fois le même déploiement.", etat: "prevu" },
    { titre: "Prometheus, Grafana, et trois alertes qui sonnent", detail: "Distinguer un équipement en panne d'un agent muet.", etat: "prevu" },
    { titre: "Terraform, Ansible, le siège décrit", detail: "Détruire la machine et la refaire depuis rien.", etat: "prevu" },
    { titre: "Argo CD : les magasins tirent leur version", detail: "Pousser vers trente sites suppose de les atteindre ; tirer ne le suppose pas.", etat: "prevu" },
  ],
  lecons: [
    {
      titre: "L'idempotence n'était pas une précaution",
      texte:
        "Je l'avais posée par principe, en justifiant par un capteur qui réémet. Le vrai problème l'exige : le réseau est mauvais dans les chambres froides, un agent déconnecté garde ses mesures et les renvoie en bloc. Une précaution de confort est devenue une contrainte du métier, et le code n'a pas bougé.",
    },
    {
      titre: "Un outil sans contrainte qui l'appelle est une décoration",
      texte:
        "La première version de ce projet imposait onze outils d'avance. Un projet qui coche une liste n'impressionne pas un ingénieur d'exploitation, il l'inquiète. Ici chaque outil arrive avec la contrainte qui l'appelle, et ce sont les trente magasins et le mauvais réseau qui décident.",
    },
    {
      titre: "Une démonstration ne doit pas se régler elle-même",
      texte:
        "Sans capteur réel, le plus simple aurait été un bouton qui affiche une alerte. Ce serait une tautologie : l'écran montrerait ce qu'on lui demande. Ici le visiteur cause la panne dans une journée rejouée par la vraie chaîne, et c'est la plateforme qui doit la reconnaître, avec le temps qu'elle a mis.",
    },
  ],
  film: {
    src: "/videos/rivvigie.mp4",
    affiche: "/videos/rivvigie.webp",
    duree: "6 min 05, commenté à la voix",
    legende:
      "Tourné sur le site en ligne, avec les trois comptes de démonstration : le technicien coupe le courant d'un magasin, et la plateforme nomme la coupure 0,2 seconde après le premier relevé de la panne, les 870 relevés de la journée arrivés au registre ; la qualité bloque un dégivrage, nommé 0,5 seconde après le relevé qui le prouve, puis ouvre le registre du mois, un jour relevé par relevé, et exporte le CSV, ouvert tel quel ; le responsable du parc débranche un agent, dit muet après une minute de silence. Pour finir, les compromis de la gratuité, l'architecture, la sonde de santé et les compteurs Prometheus.",
    chapitres: [
      { instant: 0, titre: "Surveillée et tracée" },
      { instant: 11, titre: "Le relevé à la main" },
      { instant: 22, titre: "D'où ça vient" },
      { instant: 33, titre: "Trois métiers" },
      { instant: 44, titre: "Le technicien" },
      { instant: 54, titre: "Vous causez la panne" },
      { instant: 64, titre: "Couper le courant" },
      { instant: 74, titre: "Le réveil de l'ingestion" },
      { instant: 86, titre: "La journée rejouée" },
      { instant: 96, titre: "Coupure nommée" },
      { instant: 107, titre: "Rien de réglé d'avance" },
      { instant: 117, titre: "La conduite à tenir" },
      { instant: 128, titre: "La courbe du meuble" },
      { instant: 137, titre: "Une alerte par meuble" },
      { instant: 147, titre: "Vu, pas réglé" },
      { instant: 157, titre: "Une alerte vue" },
      { instant: 164, titre: "La qualité" },
      { instant: 177, titre: "Un dégivrage sans fin" },
      { instant: 189, titre: "Dégivrage nommé" },
      { instant: 198, titre: "Le registre" },
      { instant: 208, titre: "Un trou se montre" },
      { instant: 218, titre: "Un jour, relevé par relevé" },
      { instant: 227, titre: "Inaltérable" },
      { instant: 237, titre: "Exporter le CSV" },
      { instant: 245, titre: "Le fichier, tel quel" },
      { instant: 258, titre: "Le parc" },
      { instant: 269, titre: "Guetter le silence" },
      { instant: 280, titre: "Le mur des magasins" },
      { instant: 292, titre: "Agent muet" },
      { instant: 302, titre: "Une journée s'efface" },
      { instant: 313, titre: "Le premier clic attend" },
      { instant: 322, titre: "L'architecture" },
      { instant: 334, titre: "Le travailleur logé" },
      { instant: 347, titre: "Les compteurs" },
      { instant: 356, titre: "À vous" },
    ],
  },
  demos: [
    {
      libelle: "Site web",
      url: "https://rivvigie-api.onrender.com",
      detail:
        "Trois comptes, un par métier : technicien, qualite et parc, mot de passe demo2026. Le serveur dort après quinze minutes sans visite : la première page peut demander une minute",
      support: "web",
    },
  ],
  depots: [
    {
      libelle: "Dépôt du projet",
      url: DEPOT,
      visibilite: "prive",
      detail: "Projet complet : trois services, interface React, contrôles, et le script de mise en ligne",
    },
  ],
};

export default fiche;
