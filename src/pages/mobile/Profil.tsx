import { Languages, School, Send, Target } from "lucide-react";
import { Logo } from "../../composants/Logo";
import { PROFIL } from "../../contenu/profil";
import { MoyensDeContact } from "./Contact";
import { Liste, Rangee, Surtitre } from "./systeme";

/**
 * Le profil : qui je suis, ce que je cherche, et tous les moyens de me joindre.
 * Comme le hub du profil de Banque App, des rangées ; celles qui portent un
 * chevron emmènent quelque part, les autres se lisent seulement.
 */
export function ProfilMobile({ joindre, partager }: { joindre: () => void; partager: () => void }) {
  return (
    <div className="space-y-5 pb-4" data-sonde="profil">
      <section className="carte rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <Logo taille={44} />
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-encre">
              {PROFIL.prenom} {PROFIL.nom}
            </h2>
            <p className="truncate text-xs text-encre-3">{PROFIL.titre}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-encre-2">
          Élève ingénieur en {PROFIL.niveau} à l'{PROFIL.ecole}, orientation DevOps : conception d'applications complètes et de la chaîne qui les teste, les empaquette et les met en ligne.
        </p>
        <button type="button" onClick={joindre} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-vert px-3 py-2.5 text-sm font-semibold text-white">
          <Send className="size-4" /> Me joindre
        </button>
      </section>

      <div>
        <Surtitre>En bref</Surtitre>
        <Liste>
          <Rangee icone={<Target className="size-4" />} titre={PROFIL.recherche} sous={PROFIL.disponibilite} />
          <Rangee icone={<School className="size-4" />} titre={PROFIL.ecoleLong} sous={`${PROFIL.niveau}, ${PROFIL.ville}`} />
          <Rangee icone={<Languages className="size-4" />} titre="Langues" sous={PROFIL.langues.map((l) => `${l.nom}, ${l.niveau}`).join(" ; ")} />
        </Liste>
      </div>

      <div>
        <Surtitre>Contact et liens</Surtitre>
        <MoyensDeContact partager={partager} />
      </div>
    </div>
  );
}
