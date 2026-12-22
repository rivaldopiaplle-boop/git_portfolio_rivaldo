import type { Techno } from "../contenu/technos";

export type Categorie = "devops" | "applications" | "ia-donnees" | "robotique";

/** `en-ligne` : on peut l'utiliser. `termine` : livré, hors ligne. `en-cours` : en construction. */
export type Statut = "en-ligne" | "termine" | "en-cours";

export interface Chiffre {
  valeur: number;
  suffixe?: string;
  libelle: string;
}

export interface Media {
  /** Adresse fournie par Vite : `import capture from "./capture.webp"`. */
  src: string;
  alt: string;
  legende?: string;
  /** Écran de téléphone : affiché étroit, sans être étiré. */
  format?: "ecran" | "mobile" | "photo" | "schema";
}

export interface LienDemo {
  libelle: string;
  url: string;
  detail?: string;
  /**
   * `mobile` : la version faite pour le téléphone (application, page
   * d'installation). Sur un téléphone, c'est elle que le bouton « Ouvrir »
   * propose en premier. Sans valeur : la version web.
   */
  support?: "web" | "mobile";
}

/**
 * Un dépôt. `prive` : il existe mais un visiteur tomberait sur une 404 :
 * on l'affiche sans lien ni QR code. `url: null` : pas encore poussé.
 */
export interface Depot {
  libelle: string;
  url: string | null;
  visibilite: "public" | "prive";
  /** Ce qu'est ce dépôt, si ce n'est pas évident : version figée, projet complet, code du cours. */
  detail?: string;
}

/**
 * Une preuve qu'un visiteur peut ouvrir : l'exécution d'une chaîne, une image
 * publiée, un rapport. Elle s'affiche en lien, comme un dépôt : on ne scanne pas
 * un journal de construction avec un téléphone.
 */
export interface Preuve {
  libelle: string;
  url: string;
  detail?: string;
  /** Image d'état, par exemple un badge GitHub Actions, affichée au-dessus du lien. */
  badge?: string;
}

/**
 * Un film de démonstration, commenté à la voix. Les fichiers sont servis depuis
 * `public/videos/` : une vidéo n'a rien à faire dans le paquet JavaScript, et
 * `preload="none"` fait qu'elle ne se télécharge qu'au clic du visiteur.
 */
export interface Film {
  /** Par exemple `/videos/donvie.mp4`. */
  src: string;
  /** L'image d'attente, `/videos/donvie.webp`. */
  affiche: string;
  duree: string;
  legende: string;
  /** Les chapitres : le visiteur saute à ce qui l'intéresse. */
  chapitres?: { instant: number; titre: string }[];
  /**
   * « portrait » pour un film filmé en hauteur, au format téléphone : il garde
   * une colonne étroite à côté des chapitres. Par défaut, le film est en
   * largeur et prend toute la largeur de la fiche, chapitres en dessous.
   */
  format?: "portrait";
}

export interface SectionEtude {
  titre: string;
  texte?: string;
  points?: string[];
}

export interface Lecon {
  titre: string;
  texte: string;
}

export interface EtapeFeuilleDeRoute {
  titre: string;
  detail: string;
  etat: "en-cours" | "prevu";
}

export interface Extrait {
  fichier: string;
  langage: string;
  code: string;
  commentaire?: string;
}

export type GenreEtape = "declencheur" | "verification" | "publication" | "hebergement" | "surveillance";

export interface TachePipeline {
  nom: string;
  controles: string[];
}

export interface EtapePipeline {
  genre: GenreEtape;
  titre: string;
  taches: TachePipeline[];
}

/**
 * Une fiche projet. Elle vit dans `src/projets/<slug>/fiche.ts`, à côté de ses
 * images : tout ce qui concerne un projet est au même endroit.
 */
export interface Projet {
  slug: string;
  /** Ordre d'affichage : plus petit = plus haut. */
  ordre: number;
  titre: string;
  accroche: string;
  resume: string;
  categorie: Categorie;
  statut: Statut;
  annee: string;
  cadre: string;
  couleur: string;
  stack: Techno[];
  depots: Depot[];

  /**
   * `false` : brouillon. La fiche existe et se remplit au fil du projet, mais
   * le site ne la montre pas. Passer à `true` (ou retirer la ligne) suffit à la
   * publier : toutes les vues la prennent en compte sans rien toucher d'autre.
   */
  publie?: boolean;
  phare?: boolean;
  equipe?: string;
  logo?: string;
  /** Image de la vignette. Sans elle, un visuel est dessiné aux couleurs du projet. */
  couverture?: Media;
  /** Libellé gravé sur la puce du visuel dessiné des projets de robotique. */
  puce?: string;
  galerie?: Media[];
  chiffres?: Chiffre[];
  probleme?: string;
  solution?: string;
  role?: string[];
  sections?: SectionEtude[];
  lecons?: Lecon[];
  pipeline?: EtapePipeline[];
  /** Sa présence dit que le projet continue : la fiche affiche « En évolution ». */
  feuilleDeRoute?: EtapeFeuilleDeRoute[];
  extraits?: Extrait[];
  demos?: LienDemo[];
  film?: Film;
  /**
   * D'autres films, montrés à la suite du premier dans le même onglet.
   *
   * Un projet peut en avoir plusieurs sans qu'ils se remplacent : la
   * démonstration de l'atelier et l'animation SolidWorks du robot ne disent
   * pas la même chose, et retirer l'une pour l'autre appauvrirait la fiche.
   */
  films?: Film[];
  preuves?: Preuve[];
}
