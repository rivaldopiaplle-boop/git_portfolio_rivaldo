import { Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { PROFIL } from "../contenu/profil";
import { cx, retenirVueMobile, useTitre } from "../outils";
import { AccueilMobile } from "./mobile/Accueil";
import { ChaineMobile } from "./mobile/Chaine";
import { ContactMobile } from "./mobile/Contact";
import { CvMobile } from "./mobile/Cv";
import { FournisseurMobile, ONGLETS, type Ecran, type OutilsMobile } from "./mobile/contexte";
import { FicheMobile } from "./mobile/Fiche";
import { ParcoursMobile } from "./mobile/Parcours";
import { ProfilMobile } from "./mobile/Profil";
import { ProjetsMobile } from "./mobile/Projets";

/**
 * La version téléphone, là où mène le QR code du CV.
 *
 * Qui scanne un CV papier tient un téléphone, souvent debout, souvent pressé : il
 * lui faut une application et non un site réduit.
 *
 * - Quatre onglets en bas et, au milieu, Me joindre. La barre reste visible sur
 *   chaque écran, fiche comprise : on sait toujours où l'on est et comment en
 *   sortir.
 * - Chaque écran a son en-tête : le titre, et à droite l'action principale et
 *   les boutons ronds. Un écran poussé (une fiche, son étude, son code, la
 *   chaîne) a son retour en haut à gauche.
 * - On va plus loin en traversant des pages, pas en ouvrant des panneaux ; la
 *   seule feuille qui monte du bas est celle des filtres, et elle s'arrête
 *   au-dessus des onglets.
 */

/** Les anciennes adresses restent bonnes : « contact » est redevenu un écran. */
function ecranDe(valeur: string | null): Ecran {
  if (valeur === "contact") return "contact";
  return ONGLETS.find((o) => o.id === valeur)?.id ?? "accueil";
}

export default function Mobile() {
  useTitre("Rivaldo Piaplle | Portfolio");
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [message, setMessage] = useState<string | null>(null);

  // Une fiche complète ouverte d'ici saura proposer le retour vers la version téléphone.
  useEffect(() => {
    retenirVueMobile();
  }, []);

  const [, fiche, partie] = location.pathname.match(/^\/mobile\/projets\/([^/]+)(?:\/(etude|code))?/) ?? [];
  const chaine = location.pathname === "/mobile/chaine";
  const cv = location.pathname === "/mobile/cv";
  const ecran = ecranDe(params.get("onglet"));
  const onglet: Ecran = fiche || chaine ? "projets" : cv ? "profil" : ecran;

  const aller = useCallback(
    (id: Ecran, extra: Record<string, string> = {}) => {
      const suite = new URLSearchParams(id === "accueil" ? extra : { onglet: id, ...extra });
      navigate({ pathname: "/mobile", search: suite.toString() ? `?${suite}` : "" });
      window.scrollTo(0, 0);
    },
    [navigate],
  );

  const joindre = useCallback(
    (ecrire = false) => {
      navigate({ pathname: "/mobile", search: "?onglet=contact", hash: ecrire ? "#message" : "" });
      window.scrollTo(0, 0);
    },
    [navigate],
  );

  // Les liens de la version précédente ouvraient Me joindre en feuille : ils mènent à l'écran.
  useEffect(() => {
    const feuille = params.get("feuille");
    if (location.pathname === "/mobile" && (feuille === "joindre" || feuille === "message")) {
      navigate({ pathname: "/mobile", search: "?onglet=contact", hash: feuille === "message" ? "#message" : "" }, { replace: true });
    }
  }, [location.pathname, params, navigate]);

  const annoncer = useCallback((texte: string) => setMessage(texte), []);

  const partager = useCallback(async () => {
    const adresse = new URL(window.location.href);
    for (const couche of ["feuille", "image", "film"]) adresse.searchParams.delete(couche);
    adresse.hash = "";
    try {
      if (navigator.share) await navigator.share({ title: `${PROFIL.prenom} ${PROFIL.nom}, portfolio`, url: adresse.toString() });
      else {
        await navigator.clipboard.writeText(adresse.toString());
        setMessage("Lien copié");
      }
    } catch {
      // Partage annulé par le visiteur : rien à dire.
    }
  }, []);

  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(() => setMessage(null), 2200);
    return () => window.clearTimeout(id);
  }, [message]);

  const outils = useMemo<OutilsMobile>(() => ({ aller, partager, annoncer, joindre }), [aller, partager, annoncer, joindre]);
  // Arrivé directement sur un écran poussé (lien partagé), le retour remonte d'un cran dans le site plutôt que d'en sortir.
  const dansLHistorique = () => Boolean((window.history.state as { idx?: number } | null)?.idx);
  const retour = () => {
    if (dansLHistorique()) navigate(-1);
    else if (fiche && partie) navigate(`/mobile/projets/${fiche}`, { replace: true });
    else aller(fiche ? "projets" : "accueil");
  };

  return (
    <FournisseurMobile value={outils}>
      <div className="min-h-svh bg-fond" data-sonde="mobile">
        <div className="mx-auto flex min-h-svh max-w-[480px] flex-col bg-fond pb-[calc(76px+env(safe-area-inset-bottom))] sm:border-x sm:border-ligne">
          {fiche ? (
            <FicheMobile slug={fiche} partie={partie as "etude" | "code" | undefined} retour={retour} />
          ) : chaine ? (
            <ChaineMobile retour={retour} />
          ) : cv ? (
            <CvMobile retour={retour} />
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={ecran} className="flex flex-1 flex-col" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
                {ecran === "accueil" && <AccueilMobile />}
                {ecran === "projets" && <ProjetsMobile />}
                {ecran === "parcours" && <ParcoursMobile />}
                {ecran === "profil" && <ProfilMobile />}
                {ecran === "contact" && <ContactMobile />}
              </motion.div>
            </AnimatePresence>
          )}

          <BarreDuBas actif={onglet} aller={aller} />
        </div>

        <AnimatePresence>
          {message && (
            <motion.p
              role="status"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="fixed inset-x-0 bottom-[calc(80px+env(safe-area-inset-bottom))] z-[70] mx-auto w-fit rounded-full bg-encre px-4 py-2 text-sm text-surface shadow-lg"
              data-sonde="annonce"
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </FournisseurMobile>
  );
}

/**
 * La barre du bas : quatre onglets et, au milieu, Me joindre, plein et vert. Il
 * reste dans la hauteur de la barre : rien ne déborde sur l'écran ni sur une
 * feuille. L'onglet actif prend la couleur d'accent, symbole et nom ; sur un
 * écran poussé, c'est l'onglet d'où il vient.
 */
function BarreDuBas({ actif, aller }: { actif: Ecran; aller: (id: Ecran) => void }) {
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
  const contact = actif === "contact";
  return (
    <nav
      aria-label="Navigation principale"
      data-sonde="barre-du-bas"
      className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[480px] border-t border-ligne bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <div className="grid grid-cols-5">
        {gauche.map(onglet)}
        <button
          type="button"
          onClick={() => aller("contact")}
          aria-current={contact ? "page" : undefined}
          data-sonde="me-joindre"
          className={cx("flex h-[60px] flex-col items-center justify-center gap-0.5 text-[10.5px] transition active:opacity-70", contact ? "font-semibold text-vert" : "font-medium text-encre-3")}
        >
          <span className={cx("grid h-[30px] w-11 place-items-center rounded-full text-white transition", contact ? "bg-vert ring-4 ring-vert/20" : "bg-vert")}>
            <Send className="size-[17px]" />
          </span>
          Me joindre
        </button>
        {droite.map(onglet)}
      </div>
    </nav>
  );
}
