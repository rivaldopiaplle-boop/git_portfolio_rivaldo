import { Download, FolderKanban, GraduationCap, House, Send, Share2, UserRound } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { PROFIL } from "../contenu/profil";
import { cx, retenirVueMobile, useTitre } from "../outils";
import { PROJETS } from "../projets";
import { AccueilMobile } from "./mobile/Accueil";
import { FicheMobile } from "./mobile/Fiche";
import { ParcoursMobile } from "./mobile/Parcours";
import { ProfilMobile } from "./mobile/Profil";
import { ProjetsMobile } from "./mobile/Projets";
import { MoyensDeContact } from "./mobile/Contact";
import { BoutonRond, EnTete, Feuille } from "./mobile/systeme";

/**
 * La version téléphone, là où mène le QR code du CV.
 *
 * Qui scanne un CV papier tient un téléphone, souvent debout, souvent pressé : il
 * lui faut une application et non un site réduit. L'organisation est celle de
 * l'application mobile de Banque App : un en-tête fixe, une barre de cinq places
 * en bas, à portée de pouce, et au centre le geste qu'on vient faire, ici me
 * joindre. Une fiche de projet s'ouvre dans la version téléphone elle-même, avec
 * son retour, au lieu de basculer sur la page faite pour un ordinateur.
 */

export const ONGLETS = [
  { id: "accueil", nom: "Accueil", icone: House },
  { id: "projets", nom: "Projets", icone: FolderKanban },
  { id: "parcours", nom: "Parcours", icone: GraduationCap },
  { id: "profil", nom: "Profil", icone: UserRound },
] as const;

export type IdOnglet = (typeof ONGLETS)[number]["id"];

/** Les anciennes adresses restent bonnes : « contact » mène au profil, qui le contient. */
function ongletDe(valeur: string | null): IdOnglet {
  if (valeur === "contact") return "profil";
  return ONGLETS.find((o) => o.id === valeur)?.id ?? "accueil";
}

export default function Mobile() {
  useTitre("Rivaldo Piaplle | Portfolio");
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [joindre, setJoindre] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Une fiche complète ouverte d'ici saura proposer le retour vers la version téléphone.
  useEffect(() => {
    retenirVueMobile();
  }, []);

  const fiche = location.pathname.match(/^\/mobile\/projets\/([^/]+)/)?.[1];
  const actif = ongletDe(params.get("onglet"));

  const aller = useCallback(
    (id: IdOnglet, extra: Record<string, string> = {}) => {
      const suite = new URLSearchParams(id === "accueil" ? extra : { onglet: id, ...extra });
      navigate({ pathname: "/mobile", search: suite.toString() ? `?${suite}` : "" });
      window.scrollTo(0, 0);
    },
    [navigate],
  );

  const partager = useCallback(async () => {
    const url = `${window.location.origin}${location.pathname}${location.search}`;
    try {
      if (navigator.share) await navigator.share({ title: `${PROFIL.prenom} ${PROFIL.nom}, portfolio`, url });
      else {
        await navigator.clipboard.writeText(url);
        setMessage("Lien copié");
      }
    } catch {
      // Partage annulé par le visiteur : rien à dire.
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(() => setMessage(null), 2200);
    return () => window.clearTimeout(id);
  }, [message]);

  const enLigne = PROJETS.filter((p) => p.statut === "en-ligne").length;
  const actionsEnTete = (
    <>
      <BoutonRond titre="Télécharger le CV" icone={Download} href={PROFIL.cv} telecharger />
      <BoutonRond titre="Partager" icone={Share2} onClick={partager} />
    </>
  );
  const entetes: Record<IdOnglet, { titre: string; sous: string }> = {
    accueil: { titre: `${PROFIL.prenom} ${PROFIL.nom}`, sous: PROFIL.titre },
    projets: { titre: "Projets", sous: `${PROJETS.length} projets, dont ${enLigne} à essayer en ligne` },
    parcours: { titre: "Parcours", sous: "Formation, expériences, compétences" },
    profil: { titre: "Profil", sous: `${PROFIL.niveau} à l'${PROFIL.ecole}, ${PROFIL.ville}` },
  };

  return (
    <div className="min-h-svh bg-fond" data-sonde="mobile">
      <div className="mx-auto flex min-h-svh max-w-[480px] flex-col bg-fond pb-[calc(76px+env(safe-area-inset-bottom))] sm:border-x sm:border-ligne">
        {fiche ? (
          <FicheMobile slug={fiche} partager={partager} retour={() => (window.history.length > 1 ? navigate(-1) : aller("projets"))} />
        ) : (
          <>
            <EnTete titre={entetes[actif].titre} sous={entetes[actif].sous} actions={actionsEnTete} />
            <main className="flex-1 px-4 pt-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={actif} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
                  {actif === "accueil" && <AccueilMobile aller={aller} />}
                  {actif === "projets" && <ProjetsMobile />}
                  {actif === "parcours" && <ParcoursMobile />}
                  {actif === "profil" && <ProfilMobile joindre={() => setJoindre(true)} partager={partager} />}
                </motion.div>
              </AnimatePresence>
            </main>
          </>
        )}

        <BarreDuBas actif={fiche ? "projets" : actif} aller={aller} joindre={() => setJoindre(true)} />
      </div>

      <Feuille ouverte={joindre} fermer={() => setJoindre(false)} titre="Me joindre" sous={`${PROFIL.recherche}, ${PROFIL.disponibilite.toLowerCase()}`}>
        <MoyensDeContact partager={partager} />
      </Feuille>

      <AnimatePresence>
        {message && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-[calc(92px+env(safe-area-inset-bottom))] z-50 mx-auto w-fit rounded-full bg-encre px-4 py-2 text-sm text-surface shadow-lg"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * La barre du bas : quatre onglets et, au centre, le bouton rond qui fait monter les
 * moyens de me joindre. Comme dans Banque App, le geste qu'on vient faire ne
 * s'enterre pas dans un sous-menu.
 */
function BarreDuBas({ actif, aller, joindre }: { actif: IdOnglet; aller: (id: IdOnglet) => void; joindre: () => void }) {
  const [gauche, droite] = [ONGLETS.slice(0, 2), ONGLETS.slice(2)];
  const onglet = (o: (typeof ONGLETS)[number]) => {
    const selectionne = o.id === actif;
    return (
      <button
        key={o.id}
        type="button"
        onClick={() => aller(o.id)}
        aria-current={selectionne ? "page" : undefined}
        className={cx("flex h-[60px] flex-col items-center justify-center gap-1 text-[10.5px] transition", selectionne ? "font-semibold text-vert" : "font-medium text-encre-3")}
      >
        <o.icone className="size-5" />
        {o.nom}
      </button>
    );
  };
  return (
    <nav
      aria-label="Navigation principale"
      data-sonde="barre-du-bas"
      className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[480px] border-t border-ligne bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <div className="grid grid-cols-5">
        {gauche.map(onglet)}
        <div className="relative flex justify-center">
          <button
            type="button"
            onClick={joindre}
            aria-label="Me joindre"
            data-sonde="me-joindre"
            className="absolute -top-6 grid size-[54px] place-items-center rounded-full border-[3px] border-fond bg-vert text-white shadow-[0_6px_16px_rgb(12_148_103/0.35)] transition active:scale-95"
          >
            <Send className="size-[22px]" />
          </button>
          <span className="mt-auto pb-2 text-[10.5px] font-medium text-encre-3">Me joindre</span>
        </div>
        {droite.map(onglet)}
      </div>
    </nav>
  );
}
