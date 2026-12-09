import { FileText, Mail, Monitor, Share2 } from "lucide-react";
import { IconeTechno } from "../../composants/IconeTechno";
import { PROFIL } from "../../contenu/profil";
import { Liste, Rangee } from "./systeme";

/** Les moyens de me joindre, dans l'ordre où un recruteur les cherche. */
export function MoyensDeContact({ partager }: { partager: () => void }) {
  return (
    <Liste sonde="moyens-de-contact">
      <Rangee icone={<Mail className="size-4" />} titre={PROFIL.email} sous="Adresse ENIB" cible={{ href: `mailto:${PROFIL.email}` }} />
      <Rangee icone={<Mail className="size-4" />} titre={PROFIL.emailSecondaire} sous="Adresse personnelle, durable" cible={{ href: `mailto:${PROFIL.emailSecondaire}` }} />
      {PROFIL.linkedin && (
        <Rangee
          icone={<span className="grid size-4 place-items-center rounded-[3px] bg-[#0a66c2] text-[9px] font-bold text-white">in</span>}
          titre="LinkedIn"
          sous="Profil et publications"
          cible={{ href: PROFIL.linkedin, externe: true }}
        />
      )}
      <Rangee icone={<IconeTechno techno="github" monochrome taille={16} />} titre="GitHub" sous="Les dépôts des projets" cible={{ href: PROFIL.github, externe: true }} />
      <Rangee icone={<FileText className="size-4" />} titre="CV en PDF" sous="Une page, à imprimer ou à transférer" cible={{ href: PROFIL.cv, telecharger: true }} />
      <Rangee icone={<Share2 className="size-4" />} titre="Partager ce portfolio" sous="À un collègue, en un geste" cible={{ onClick: partager }} />
      <Rangee icone={<Monitor className="size-4" />} titre="Version ordinateur" sous="Chaîne CI/CD rejouée, études de cas" cible={{ vers: "/" }} />
    </Liste>
  );
}
