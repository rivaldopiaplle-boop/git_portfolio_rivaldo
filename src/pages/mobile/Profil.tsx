import { CalendarClock, FileText, Languages, MapPin, Monitor, School, Send, Share2, Sparkles, Target } from "lucide-react";
import { Logo } from "../../composants/Logo";
import { ATOUTS } from "../../contenu/parcours";
import { PROFIL } from "../../contenu/profil";
import { LigneAdresse, SymboleGithub, SymboleLinkedin } from "./Contact";
import { useMobile } from "./contexte";
import { BoutonRond, EnTete, Groupe, Rangee, Tuile, Tuiles } from "./systeme";

/**
 * Le profil, comme celui de Banque App : une carte d'identité en haut, quatre
 * gestes en symboles, puis des groupes de rangées. Les valeurs se lisent à
 * droite ; une rangée qui porte un chevron emmène quelque part.
 */
export function ProfilMobile() {
  const { joindre, partager } = useMobile();
  return (
    <>
      <EnTete titre="Profil" sous={`${PROFIL.niveau} à l'${PROFIL.ecole}, ${PROFIL.ville}`} actions={<BoutonRond titre="Partager" icone={Share2} onClick={partager} />} />
      <main className="flex-1 space-y-5 px-4 pb-4 pt-1" data-sonde="profil">
        <section className="sombre relative overflow-hidden rounded-2xl bg-[#0e1119] p-4" data-sonde="carte-identite">
          <div aria-hidden className="grille pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative">
            <div className="flex items-center gap-3">
              <Logo taille={48} />
              <div className="min-w-0">
                <h2 className="text-lg font-bold tracking-tight text-encre">
                  {PROFIL.prenom} {PROFIL.nom}
                </h2>
                <p className="truncate text-xs text-encre-2">{PROFIL.titre}</p>
              </div>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-encre-2">
              Élève ingénieur en {PROFIL.niveau} à l'{PROFIL.ecole} : des applications complètes, du serveur à l'interface, et la chaîne qui les teste, les empaquette et les met en ligne.
            </p>
            <p className="mt-3 flex items-start gap-2 text-sm text-encre">
              <span className="mt-1.5 size-1.5 shrink-0 animate-pulsation rounded-full bg-vert text-vert/50" />
              <span>
                {PROFIL.recherche}
                <span className="block text-xs text-encre-2">{PROFIL.disponibilite}</span>
              </span>
            </p>
          </div>
        </section>

        <Tuiles sonde="gestes-profil">
          <Tuile icone={Send} libelle="Écrire" onClick={() => joindre(true)} sonde="geste-ecrire" />
          {PROFIL.linkedin && <Tuile icone={SymboleLinkedin} libelle="LinkedIn" href={PROFIL.linkedin} externe />}
          <Tuile icone={SymboleGithub} libelle="GitHub" href={PROFIL.github} externe />
          <Tuile icone={FileText} libelle="CV" href={PROFIL.cv} telecharger />
        </Tuiles>

        <Groupe titre="En bref">
          <Rangee icone={<Target className="size-4" />} teinte="#0c9467" titre="Recherche" valeur={<span className="block max-w-[180px] font-medium">{PROFIL.recherche}</span>} />
          <Rangee icone={<CalendarClock className="size-4" />} teinte="#0c9467" titre="Disponibilité" valeur={<span className="block max-w-[180px] font-medium">{PROFIL.disponibilite}</span>} />
          <Rangee icone={<School className="size-4" />} teinte="#0a7fb0" titre="École" sous={PROFIL.ecoleLong} valeur={PROFIL.niveau} />
          <Rangee icone={<MapPin className="size-4" />} teinte="#0a7fb0" titre="Ville" valeur={PROFIL.ville} />
          <Rangee icone={<Languages className="size-4" />} teinte="#6d5bd0" titre="Langues" sous={PROFIL.langues.map((l) => `${l.nom}, ${l.niveau}`).join(" ; ")} />
        </Groupe>

        <Groupe titre="Atouts">
          {ATOUTS.map((atout) => (
            <Rangee key={atout} icone={<Sparkles className="size-4" />} teinte="#c96a17" titre={atout} />
          ))}
        </Groupe>

        <Groupe titre="Contact" sonde="contact-profil">
          <LigneAdresse adresse={PROFIL.email} sous="Adresse ENIB" />
          <LigneAdresse adresse={PROFIL.emailSecondaire} sous="Adresse personnelle, durable" />
          <Rangee icone={<Share2 className="size-4" />} titre="Partager ce portfolio" sous="À un collègue, en un geste" cible={{ onClick: partager }} />
          <Rangee icone={<Monitor className="size-4" />} titre="Version ordinateur" sous="La même chose sur grand écran" cible={{ vers: "/" }} />
        </Groupe>
      </main>
    </>
  );
}
