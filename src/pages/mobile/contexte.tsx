import { FolderKanban, GraduationCap, House, UserRound } from "lucide-react";
import { createContext, useContext } from "react";

/** Les quatre onglets de la barre du bas ; « Me joindre » tient la place du milieu. */
export const ONGLETS = [
  { id: "accueil", nom: "Accueil", icone: House },
  { id: "projets", nom: "Projets", icone: FolderKanban },
  { id: "parcours", nom: "Parcours", icone: GraduationCap },
  { id: "profil", nom: "Profil", icone: UserRound },
] as const;

export type IdOnglet = (typeof ONGLETS)[number]["id"];

/** Ce que chaque écran peut demander à la coquille du téléphone. */
export interface OutilsMobile {
  /** Changer d'onglet, avec des filtres éventuels dans l'adresse. */
  aller: (id: IdOnglet, extra?: Record<string, string>) => void;
  /** Partager la page affichée, ou copier son adresse. */
  partager: () => void;
  /** Un message bref en bas de l'écran : « Adresse copiée ». */
  annoncer: (texte: string) => void;
  /** Faire monter la feuille des moyens de me joindre ; `ecrire` ouvre directement le message. */
  joindre: (ecrire?: boolean) => void;
}

const Contexte = createContext<OutilsMobile | null>(null);

export const FournisseurMobile = Contexte.Provider;

export function useMobile() {
  const outils = useContext(Contexte);
  if (!outils) throw new Error("useMobile doit être appelé dans la version téléphone.");
  return outils;
}

/** Copier un texte et le dire ; si le presse-papiers est refusé, le dire aussi. */
export async function copier(texte: string, annoncer: (t: string) => void, message: string) {
  try {
    await navigator.clipboard.writeText(texte);
    annoncer(message);
  } catch {
    annoncer("Copie refusée par le navigateur");
  }
}
