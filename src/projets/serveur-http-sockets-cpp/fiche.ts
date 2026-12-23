import type { Projet } from "../types";

import atelier from "./atelier-http.webp";
import etagesAccueil from "./etages.webp";
import etagesRequete from "./etages-requete.webp";
import etagesUdp from "./etages-udp.webp";
import etagesWebsocket from "./etages-websocket.webp";

const fiche: Projet = {
  slug: "serveur-http-sockets-cpp",
  ordre: 38,
  titre: "Serveur HTTP écrit sur les sockets",
  accroche: "Des datagrammes UDP au serveur HTTP multi-clients qui sert pages, formulaires et WebSocket, sans aucune bibliothèque web. Mis en image Docker et vérifié par 23 tests en HTTP et une charge k6.",
  resume:
    "Progression en C++ sur l'API des sockets : échanges UDP puis TCP, en texte et en binaire, client HTTP, puis un serveur HTTP qui lit lui-même les en-têtes, sert des fichiers, traite des formulaires GET et POST et ouvre une connexion WebSocket. C'est ce qui rend lisible tout le reste : derrière une requête d'API, il y a une socket et un protocole texte. À la reprise : une image Docker, des tests en curl, une mesure de charge, et une faille de chemin trouvée puis corrigée.",
  categorie: "devops",
  statut: "en-ligne",
  annee: "2025",
  cadre: "ENIB · communication réseau et systèmes",
  couleur: "#4f5fd6",
  stack: ["cpp", "linux", "docker", "k6"],
  chiffres: [
    { valeur: 6, libelle: "paliers, de l'UDP au WebSocket" },
    { valeur: 23, libelle: "vérifications en HTTP, WebSocket compris" },
    { valeur: 20, libelle: "clients simultanés sous k6, p95 sous 100 ms" },
  ],
  probleme:
    "On utilise HTTP tous les jours sans jamais le lire. Tant qu'on n'a pas écrit le serveur qui découpe les en-têtes et compte les octets annoncés par « Content-Length », un blocage réseau reste un mystère.",
  solution:
    "Construire le protocole couche par couche, du datagramme perdu au serveur qui tient plusieurs clients simultanément, chacun dans son fil d'exécution.",
  sections: [
    {
      titre: "Les six paliers",
      points: [
        "UDP : adresse, serveur et client, en texte puis en binaire",
        "TCP : serveur mono-client, puis multi-clients, et son client",
        "Protocole binaire : entraînement avec solution de référence",
        "Client HTTP : requête, en-têtes, lecture de la réponse",
        "Serveur HTTP : fichiers statiques, formulaires GET et POST, WebSocket",
        "Application servie par ce serveur, avec son client dans le navigateur",
      ],
    },
    {
      titre: "La reprise : le rendre vérifiable",
      texte: "Un serveur qui ne tourne que sur le poste de son auteur ne prouve rien.",
      points: [
        "Image Docker en deux étapes : compilation par GCC 14, puis une image sans compilateur, lancée par un utilisateur sans privilège",
        "23 vérifications en curl : types des fichiers, listing et ses liens, 404, POST texte et binaire, poignée de main WebSocket contrôlée avec l'exemple de la RFC 6455, connexion persistante, 20 clients simultanés",
        "Charge k6 : 20 utilisateurs virtuels, et des seuils sur le taux d'échec et le 95e centile",
        "make : construire, lancer, tester et mettre sous charge en une commande",
      ],
    },
    {
      titre: "Le mettre en ligne, et donner à voir ce qu'il fait",
      texte:
        "Un serveur dont on ne peut montrer qu'un fichier source ne prouve rien non plus. Il sert maintenant son propre site, et chaque palier du projet y est une page.",
      points: [
        "Les deux blocs CGI restés vides en cours ont été écrits : le serveur crée un processus enfant, lui passe la socket à la place de son entrée et de sa sortie, l'environnement de la requête, et l'attend",
        "Deux étages sont fabriqués par ces programmes : la page qui montre au visiteur sa propre requête, et un échange UDP joué au moment du clic",
        "Hébergement décrit dans le dépôt par un fichier render.yaml, pas par des cases cochées sur un tableau de bord : si le service est perdu, il se recrée à l'identique",
        "Une sonde vérifie les cinq étages en ligne après chaque mise à jour, y compris la poignée de main WebSocket, qui ne se teste pas en curl",
        "L'accueil est un atelier installable qui joue neuf scénarios : la réponse s'affiche comme une page, ses liens relancent l'atelier, et le schéma des décisions du serveur s'allume sur la branche empruntée",
      ],
    },
    {
      titre: "Une faille trouvée en écrivant les tests",
      texte: "Le chemin du fichier se construisait par « TopDir » suivi de l'adresse demandée.",
      points: [
        "GET /../../etc/passwd renvoyait le fichier des comptes du système, et /../serveur le binaire lui-même",
        "Toute requête qui remonte l'arborescence est désormais refusée en 400, et deux tests le vérifient",
        "Le correctif est marqué dans le code comme ajout de la reprise, distinct des exercices",
        "Un second défaut, trouvé en préparant le film : demandé sans barre finale, /SubDir listait des liens relatifs, et page.html menait à /page.html, en 404. Les liens partent maintenant de la racine, et un test le vérifie",
      ],
    },
    {
      titre: "La chaîne, et pourquoi son lien n'est pas ici",
      texte:
        "Le 1er octobre 2026, la chaîne est passée verte en une minute : image Docker construite en deux temps, serveur démarré, quinze vérifications en curl sur les types de fichiers, le listing, les codes d'erreur, le POST texte et binaire, la poignée WebSocket de la RFC 6455 et le maintien de connexion, puis vingt utilisateurs virtuels sous k6 avec leurs seuils.",
      points: [
        "Le dépôt est privé parce qu'il mêle du code fourni par le cours : la page de l'exécution répondrait 404 à un visiteur, et un lien mort vaut moins qu'un lien absent",
        "Ce qui est montrable l'est ailleurs sur cette fiche : les extraits de code, la galerie des étages, et l'atelier en ligne",
        "Le 23 décembre 2026, après la correction des liens du listing, elle est repassée verte : 23 vérifications, puis 9 760 requêtes sous k6 sans un échec, 95e centile à 42 ms pour un seuil exigé de 200 ms",
      ],
    },
    {
      titre: "Ce qui vient du cours, ce qui est personnel",
      points: [
        "Fournis par le cours : la bibliothèque utilitaire (sockets, lecture de lignes, WebSocket bas niveau) et le squelette de chaque programme",
        "Personnel : 18 blocs sur 20 du serveur HTTP, du serveur TCP multi-clients au WebSocket complet",
        "Non traité : l'exécution de programmes CGI (2 blocs)",
      ],
    },
  ],
  extraits: [
    {
      fichier: "05-serveur-http/prog_http_server.cpp",
      langage: "cpp",
      commentaire: "Le cœur d'un serveur : on écoute, on accepte, et chaque client part dans son propre fil d'exécution : sinon le deuxième visiteur attend le départ du premier.",
      code: `SOCKET listen_socket = crs::socket(PF_INET, SOCK_STREAM, 0); // TCP
crs::bind(listen_socket, portNumber);
crs::listen(listen_socket);                                  // mode écoute

for(;;) {
  auto [dialogSocket, fromIpAddr, fromPort] = crs::acceptfrom(listen_socket);

  std::thread th{dialogThread, dialogSocket};
  th.detach();   // le fil vit sa vie : le serveur retourne écouter
}

crs::close(listen_socket);`,
    },
    {
      fichier: "05-serveur-http/prog_http_server.cpp",
      langage: "cpp",
      commentaire: "Une réponse HTTP n'est que du texte, et le corps ne se devine pas : il faut lire exactement les octets annoncés, puis annoncer la longueur de sa propre réponse.",
      code: `if((requestMethod=="POST")&&(requestUri=="/txt"))
{
  auto txt = crs::recvAll(dialogSocket, length); // Content-Length octets
  auto content = crs::txt("server received <%> bytes
", crs::len(txt));
  auto header = crs::txt(
    "HTTP/1.1 200 OK
"
    "Connection: %
"
    "Content-Type: text/plain
"
    "Content-Length: %
"
    "
",
    connection, crs::len(content));
  crs::sendAll(dialogSocket, header);
  crs::sendAll(dialogSocket, content);
}`,
    },
    {
      fichier: "tests/routes.sh",
      langage: "bash",
      commentaire: "La clé et la réponse d'exemple de la RFC 6455 : si le serveur calcule mal Sec-WebSocket-Accept, aucun navigateur n'ouvrira la connexion.",
      code: `entetes=$(curl -s -m 3 -D - -o /dev/null   -H 'Connection: Upgrade' -H 'Upgrade: websocket' -H 'Sec-WebSocket-Version: 13'   -H 'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==' "$BASE/" | tr -d '
')
verifier "la poignée de main répond 101"   "$(echo "$entetes" | head -1 | cut -d' ' -f2)" "101"
verifier "Sec-WebSocket-Accept est conforme à la RFC 6455"   "$(echo "$entetes" | grep -i '^Sec-WebSocket-Accept:' | cut -d' ' -f2)" "s3pPLMBiTxaQ9kYGzzhZRbK+xOo="`,
    },
  ],
  film: {
    src: "/videos/serveur-http.mp4",
    affiche: "/videos/serveur-http.webp",
    duree: "6 min 48, commenté à la voix",
    legende:
      "L'atelier en ligne, servi par le serveur qu'il explique : un fichier et ses octets sur le fil, un dossier listé et un lien suivi, le 404, la remontée d'arborescence refusée en 400 ; un texte compté octet par octet, « été » qui en fait cinq, des entiers bruts ; la poignée de main WebSocket et les deux ordres de lecture ; un programme lancé par fork, dup2 et exec, dont le numéro change à chaque requête ; l'échange UDP ; vingt clients à la fois ; puis les étages hors de l'atelier. L'adresse IP du poste qui filme est masquée à l'écran.",
    chapitres: [
      { instant: 0, titre: "Un serveur sur des sockets" },
      { instant: 14, titre: "D'où ça vient" },
      { instant: 31, titre: "L'atelier" },
      { instant: 47, titre: "Un fichier" },
      { instant: 58, titre: "Sur le fil" },
      { instant: 73, titre: "Les décisions" },
      { instant: 87, titre: "Un dossier" },
      { instant: 98, titre: "Suivre un lien" },
      { instant: 108, titre: "Le 404" },
      { instant: 124, titre: "La faille" },
      { instant: 140, titre: "Refusé en 400" },
      { instant: 155, titre: "Compter les octets" },
      { instant: 169, titre: "Trois lettres, cinq octets" },
      { instant: 184, titre: "Des entiers bruts" },
      { instant: 201, titre: "La poignée de main" },
      { instant: 219, titre: "Parler quand on veut" },
      { instant: 230, titre: "Le sens des octets" },
      { instant: 248, titre: "Fermer" },
      { instant: 254, titre: "Lancer un programme" },
      { instant: 272, titre: "Un processus par requête" },
      { instant: 284, titre: "Le corps lu" },
      { instant: 298, titre: "Un échange UDP" },
      { instant: 316, titre: "Les temps" },
      { instant: 323, titre: "Vingt clients" },
      { instant: 336, titre: "Tout jouer" },
      { instant: 349, titre: "Les étages" },
      { instant: 359, titre: "Votre requête" },
      { instant: 373, titre: "Vérifiable" },
      { instant: 396, titre: "À vous" },
    ],
  },
  demos: [
    {
      libelle: "Le serveur, en ligne, avec ses cinq étages",
      url: "https://serveur-http-sockets.onrender.com",
      detail:
        "La page d'accueil est servie par ce programme, pas par nginx. En dessous, chaque lien descend d'un cran : la page fabriquée à l'instant par un programme que le serveur lance pour toi, la connexion qui change de protocole en cours de route, l'envoi d'octets bruts, le dossier listé, et jusqu'à un échange UDP joué au moment du clic. Service gratuit : il s'endort, et la première visite demande environ une minute",
    },
  ],

  galerie: [
    {
      src: atelier,
      alt: "L'atelier du serveur : scénarios, échange brut, schéma des décisions",
      legende:
        "La page d'accueil n'est pas un texte à lire : c'est un atelier servi par le serveur qu'il explique. On clique un scénario, une vraie requête part, et trois panneaux montrent ce qu'elle devient. À gauche l'en-tête tel que le serveur l'a lu sur la socket, rendu par un programme CGI à qui le serveur passe sa propre lecture ; à droite le schéma de ses décisions, dans l'ordre du code, avec la branche empruntée qui s'allume.",
      format: "ecran",
    },
    {
      src: etagesAccueil,
      alt: "La page d'accueil du serveur, qui présente ses cinq étages",
      legende:
        "Plutôt que six démonstrations côte à côte, les six paliers du projet sont empilés comme ils le sont vraiment : chaque lien descend d'un cran sous la page qu'on lit. L'accueil est lui-même servi par le serveur, dans un conteneur sans compilateur ni sources, sous un utilisateur sans privilège.",
      format: "ecran",
    },
    {
      src: etagesRequete,
      alt: "Une page fabriquée par un programme, qui affiche la requête du visiteur",
      legende:
        "L'étage de l'application. Cette page n'existe pas sur le disque : le serveur crée un processus enfant, lui donne la socket à la place de sa sortie standard et le remplace par le programme demandé. Le numéro du processus et l'heure changent à chaque rechargement, ce qui se vérifie en deux visites. Les deux blocs qui font cela étaient restés vides en cours.",
      format: "ecran",
    },
    {
      src: etagesWebsocket,
      alt: "L'étage du WebSocket, avec les mêmes octets lus dans les deux ordres",
      legende:
        "Le serveur envoie dix entiers tels qu'ils sont rangés dans sa mémoire, et la page les relit en ordre réseau : d'où les nombres énormes du journal. Le tableau met les deux lectures côte à côte, et les valeurs attendues réapparaissent dans la colonne de droite. Un WebSocket transporte des octets, jamais des nombres.",
      format: "ecran",
    },
    {
      src: etagesUdp,
      alt: "La transcription d'un échange UDP joué au moment de la visite",
      legende:
        "Un navigateur ne sait pas parler UDP. Le serveur lance donc les deux programmes du premier palier et rend leur transcription : un datagramme jeté sans connexion ni accusé de réception, et un port attribué par le système, qui change à chaque rechargement.",
      format: "ecran",
    },
  ],

  depots: [{ libelle: "Les six paliers", url: "https://github.com/rivaldopiaplle-boop/git_serveur-http-sockets", visibilite: "prive", detail: "Dépôt privé : il mêle du code fourni par le cours. Les extraits de la fiche montrent le travail personnel" }],
};

export default fiche;
