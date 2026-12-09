import { Copy, FileText, Mail, Monitor, Send, Share2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { IconeTechno } from "../../composants/IconeTechno";
import { PROFIL } from "../../contenu/profil";
import { cx } from "../../outils";
import { copier, useMobile } from "./contexte";
import { CLASSE_PRINCIPAL, Liste, Rangee } from "./systeme";

/** Le carré bleu de LinkedIn, dessiné : la marque n'a pas de symbole libre. */
export const SymboleLinkedin = () => <span className="grid size-4 place-items-center rounded-[3px] bg-[#0a66c2] text-[9px] font-bold text-white">in</span>;

/** Le chat de GitHub, à la taille d'une tuile. */
export const SymboleGithub = () => <IconeTechno techno="github" monochrome taille={22} />;

/**
 * Les moyens de me joindre, dans l'ordre où un recruteur les cherche : écrire
 * d'abord, puis les adresses (chacune avec son bouton de copie), les profils,
 * le CV.
 */
export function MoyensDeContact({ ecrire }: { ecrire: () => void }) {
  const { partager } = useMobile();
  return (
    <Liste sonde="moyens-de-contact">
      <Rangee icone={<Send className="size-4" />} teinte="#0c9467" titre="Écrire un message" sous="Objet, nom, message : il part de votre messagerie" cible={{ onClick: ecrire }} sonde="ecrire" />
      <LigneAdresse adresse={PROFIL.email} sous="Adresse ENIB" />
      <LigneAdresse adresse={PROFIL.emailSecondaire} sous="Adresse personnelle, durable" />
      {PROFIL.linkedin && <Rangee icone={<SymboleLinkedin />} titre="LinkedIn" sous="Profil et publications" cible={{ href: PROFIL.linkedin, externe: true }} />}
      <Rangee icone={<IconeTechno techno="github" monochrome taille={16} />} titre="GitHub" sous="Les dépôts des projets" cible={{ href: PROFIL.github, externe: true }} />
      <Rangee icone={<FileText className="size-4" />} titre="CV en PDF" sous="Une page, à imprimer ou à transférer" cible={{ href: PROFIL.cv, telecharger: true }} />
      <Rangee icone={<Share2 className="size-4" />} titre="Partager ce portfolio" sous="À un collègue, en un geste" cible={{ onClick: partager }} />
      <Rangee icone={<Monitor className="size-4" />} titre="Version ordinateur" sous="La même chose sur grand écran" cible={{ vers: "/" }} />
    </Liste>
  );
}

/** Une adresse : toucher la ligne ouvre la messagerie, le bouton de droite copie l'adresse. */
export function LigneAdresse({ adresse, sous }: { adresse: string; sous: string }) {
  const { annoncer } = useMobile();
  return (
    <li className="flex items-center" data-sonde="ligne-adresse">
      <a href={`mailto:${adresse}`} className="flex min-w-0 flex-1 items-center gap-3 py-3 pl-3.5 transition active:bg-surface-2">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface-3 text-encre-2">
          <Mail className="size-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-encre">{adresse}</span>
          <span className="mt-0.5 block text-xs text-encre-3">{sous}</span>
        </span>
      </a>
      <button
        type="button"
        onClick={() => copier(adresse, annoncer, "Adresse copiée")}
        aria-label={`Copier ${adresse}`}
        className="mx-2 grid size-9 shrink-0 place-items-center rounded-full text-encre-3 transition active:bg-surface-3"
        data-sonde="copier-adresse"
      >
        <Copy className="size-4" />
      </button>
    </li>
  );
}

const OBJETS = ["Stage de fin d'études", "Alternance", "CDI", "Démonstration d'un projet", "Autre"] as const;

/**
 * Le message, comme sur la version ordinateur : le site n'a pas de serveur, le
 * formulaire prépare le courriel et l'ouvre dans la messagerie du visiteur. On le
 * dit, plutôt que de faire croire à un envoi.
 */
export function FormulaireMessage({ apres }: { apres: () => void }) {
  const [objet, setObjet] = useState<(typeof OBJETS)[number]>(OBJETS[0]);
  const [nom, setNom] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [message, setMessage] = useState("");

  const envoyer = (e: FormEvent) => {
    e.preventDefault();
    const sujet = `${objet}${entreprise ? ` - ${entreprise}` : ""}`;
    const corps = `${message}\n\n${nom}${entreprise ? `\n${entreprise}` : ""}`;
    window.location.href = `mailto:${PROFIL.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    apres();
  };

  return (
    <form onSubmit={envoyer} className="space-y-4" data-sonde="formulaire-message">
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-encre-3">Objet</legend>
        <div className="flex flex-wrap gap-2">
          {OBJETS.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setObjet(o)}
              aria-pressed={objet === o}
              className={cx("rounded-full border px-3 py-1.5 text-xs font-medium transition", objet === o ? "border-encre bg-encre text-surface" : "border-ligne text-encre-2")}
            >
              {o}
            </button>
          ))}
        </div>
      </fieldset>
      <Champ libelle="Votre nom" valeur={nom} changer={setNom} requis />
      <Champ libelle="Entreprise" valeur={entreprise} changer={setEntreprise} />
      <label className="block rounded-xl border border-ligne bg-surface-2 px-3.5 py-2.5 focus-within:border-vert">
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-encre-3">Message</span>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Le poste, l'équipe, ce qui vous a donné envie d'écrire"
          className="mt-1 w-full resize-none bg-transparent text-[15px] text-encre outline-none placeholder:text-encre-3"
        />
      </label>
      <button type="submit" className={cx(CLASSE_PRINCIPAL, "w-full")}>
        <Send className="size-4" /> Préparer le message
      </button>
      <p className="text-center text-xs leading-snug text-encre-3">
        Il s'ouvre dans votre messagerie, adressé à {PROFIL.email}, avec {PROFIL.emailSecondaire} en second recours.
      </p>
    </form>
  );
}

/** Un champ à la manière des formulaires de Banque App : l'étiquette en petites capitales dans la case. */
function Champ({ libelle, valeur, changer, requis = false }: { libelle: string; valeur: string; changer: (v: string) => void; requis?: boolean }) {
  return (
    <label className="block rounded-xl border border-ligne bg-surface-2 px-3.5 py-2.5 focus-within:border-vert">
      <span className="block text-[11px] font-semibold uppercase tracking-wider text-encre-3">{libelle}</span>
      <input required={requis} value={valeur} onChange={(e) => changer(e.target.value)} className="mt-0.5 w-full bg-transparent text-[15px] text-encre outline-none" />
    </label>
  );
}
