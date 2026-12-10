# Portfolio : Rivaldo Piaplle

Portfolio orienté DevOps, construit comme une application : tableau de bord, catalogue de
projets filtrable, fiches à onglets, panneau latéral, popups. Deux plateformes complètes en
ligne, leurs chaînes CI/CD rejouées à l'écran, et des projets d'applications et de robotique.

**React 19 · TypeScript · Vite · Tailwind CSS 4 · Motion · Simple Icons · Vercel**

**En ligne** : https://git-portfolio-rivaldo.vercel.app
**Version téléphone** (celle du QR code du CV) : https://git-portfolio-rivaldo.vercel.app/mobile

## Démarrer

```bash
npm install
npm run dev              # http://localhost:5173
npm run build            # vérifie les types puis construit dist/
npm run verifier:liens   # chaque projet a quelque chose à montrer, chaque QR code répond
```

## Où vit quoi

```
src/
├── projets/                 un dossier par projet
│   ├── banque/
│   │   ├── fiche.ts         le texte, les chiffres, la chaîne CI/CD, les liens
│   │   └── *.webp           ses captures
│   ├── index.ts             le registre : il découvre les dossiers tout seul
│   ├── categories.ts        les trois catégories et les statuts
│   └── types.ts             le gabarit commun à toutes les fiches
├── contenu/                 ce qui ne dépend d'aucun projet
│   ├── profil.ts            nom, contact, LinkedIn, CV
│   ├── parcours.ts          formation et expériences
│   ├── competences.ts       domaines de compétences
│   └── technos.ts           technologies et logos officiels
├── composants/coquille/     barre latérale, barre haute, panneau droit, contact
├── pages/                   tableau de bord, projets, fiche, chaîne, parcours, compétences, CV
└── pages/mobile/            la version téléphone, servie sur /mobile
```

## Version téléphone

`/mobile` est une application à part, pensée pour le pouce, et non la version ordinateur rétrécie.
Elle porte toutes les fonctions de la version ordinateur :

- quatre onglets en bas (Accueil, Projets, Parcours, Profil) et, au milieu, Me joindre ; la barre reste
  visible sur chaque écran, fiche comprise, et rien ne la couvre ;
- Me joindre est un écran : les adresses (chacune avec son bouton de copie), les profils, le CV, puis
  le message écrit sur place ;
- Projets : les familles en tuiles, la recherche, puis statut et technologie dans une feuille de filtres ;
- une fiche par projet sur `/mobile/projets/<slug>`, page poussée avec son retour : l'action principale
  (En ligne, Code ou Film) est dans la barre du haut, le film s'ouvre en plein écran d'un toucher, avec
  le son et en paysage quand il l'est, les images, les leçons et la feuille de route se lisent sur place,
  et le projet précédent et le suivant attendent en fin de page ;
- l'étude de cas et le code ont leur page : `/mobile/projets/<slug>/etude` et `/mobile/projets/<slug>/code` ;
- la page Chaîne CI/CD sur `/mobile/chaine`, la page Compétences dans Parcours, le CV dans Profil.

On va plus loin en traversant des pages, pas en ouvrant des panneaux : ce qui se lit en quelques lignes
se déplie sur place, ce qui se lit longtemps a sa page. La seule feuille qui monte du bas est celle des
filtres, pour un choix court ; elle s'arrête au-dessus des onglets. Les briques communes (rangées,
replis, tuiles, segments, menu ancré, feuille) vivent dans `src/pages/mobile/systeme.tsx`.

## Ajouter un projet

1. Créer `src/projets/<slug>/fiche.ts`, copier une fiche courte, par exemple `api-rest-prisma`.
2. Y déposer ses images et les importer : `import capture from "./capture.webp"`.
3. C'est tout : le tableau de bord, le catalogue, les compteurs et la barre latérale le prennent en compte.

Une fiche ne montre que ce qu'elle contient : pas de galerie sans images, pas d'onglet
« Chaîne CI/CD » sans `pipeline`, pas de « Feuille de route » pour un projet terminé.

**Un projet pas encore prêt** reste en brouillon avec `publie: false` : sa fiche se remplit
au fil du travail, et retirer cette ligne suffit à le publier.

## La chaîne

`.github/workflows/verification.yml` tourne à chaque poussée et chaque lundi : types,
construction, puis `verifier:liens`, qui échoue si une démo ou un dépôt public ne répond
plus, ou si un projet n'a plus rien à montrer.

## Déployer

Vercel → *Add New Project* → ce dépôt → *Deploy*. `vercel.json` règle la construction et la
réécriture des routes.
