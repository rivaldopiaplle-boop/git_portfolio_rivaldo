import { Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { PROFIL } from "../contenu/profil";
import { cx, retenirVueMobile, useTitre } from "../outils";
import { AccueilMobile } from "./mobile/Accueil";
import { ChaineMobile } from "./mobile/Chaine";
import { FormulaireMessage, MoyensDeContact } from "./mobile/Contact";
import { FournisseurMobile, ONGLETS, type IdOnglet, type OutilsMobile } from "./mobile/contexte";
import { FicheMobile } from "./mobile/Fiche";
import { ParcoursMobile } from "./mobile/Parcours";
import { ProfilMobile } from "./mobile/Profil";
import { ProjetsMobile } from "./mobile/Projets";
import { Feuille, useCouche } from "./mobile/systeme";

/**
 * La version téléphone, là où mène le QR code du CV.
 *
 * Qui scanne un CV papier tient un téléphone, souvent debout, souvent pressé : il
 * lui faut une application et non un site réduit. L'organisation est celle de
 * l'application mobile de Banque App :
 *
 * - quatre onglets en bas, à portée de pouce, et au centre le geste qu'on vient
 *   faire, ici me joindre ;
 * - chaque onglet a son en-tête, son titre et ses boutons ronds ;
 * - un écran empilé (une fiche, la chaîne) a son retour en haut à gauche et
 *   remplace la barre des onglets par sa propre action ;
 * - les feuilles qui montent du bas vivent dans l'adresse : le bouton retour du
 *   téléphone les referme.
 */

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
  const [couche, ouvrirCouche, fermerCouche] = useCouche();
  const [message, setMessage] = useState<string | null>(null);

  // Une fiche complète ouverte d'ici saura proposer le retour vers la version téléphone.
  useEffect(() => {
    retenirVueMobile();
  }, []);

  const fiche = location.pathname.match(/^\/mobile\/projets\/([^/]+)/)?.[1];
  const chaine = location.pathname === "/mobile/chaine";
  const empile = Boolean(fiche || chaine);
  const actif = ongletDe(params.get("onglet"));

  const aller = useCallback(
    (id: IdOnglet, extra: Record<string, string> = {}) => {
      const suite = new URLSearchParams(id === "accueil" ? extra : { onglet: id, ...extra });
      navigate({ pathname: "/mobile", search: suite.toString() ? `?${suite}` : "" });
      window.scrollTo(0, 0);
    },
    [navigate],
  );

  const annoncer = useCallback((texte: string) => setMessage(texte), []);

  const partager = useCallback(async () => {
    const adresse = new URL(window.location.href);
    adresse.searchParams.delete("feuille");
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

  const joindre = useCallback((ecrire = false) => ouvrirCouche(ecrire ? "message" : "joindre"), [ouvrirCouche]);

  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(() => setMessage(null), 2200);
    return () => window.clearTimeout(id);
  }, [message]);

  const outils = useMemo<OutilsMobile>(() => ({ aller, partager, annoncer, joindre }), [aller, partager, annoncer, joindre]);
  // Arrivé directement sur une fiche (lien partagé), le retour mène à la liste plutôt que hors du site.
  const retour = () => ((window.history.state as { idx?: number } | null)?.idx ? navigate(-1) : aller(fiche ? "projets" : "accueil"));

  return (
    <FournisseurMobile value={outils}>
      <div className="min-h-svh bg-fond" data-sonde="mobile">
        <div className="mx-auto flex min-h-svh max-w-[480px] flex-col bg-fond pb-[calc(84px+env(safe-area-inset-bottom))] sm:border-x sm:border-ligne">
          {fiche ? (
            <FicheMobile slug={fiche} retour={retour} />
          ) : chaine ? (
            <ChaineMobile retour={retour} />
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={actif} className="flex flex-1 flex-col" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
                {actif === "accueil" && <AccueilMobile />}
                {actif === "projets" && <ProjetsMobile />}
                {actif === "parcours" && <ParcoursMobile />}
                {actif === "profil" && <ProfilMobile />}
              </motion.div>
            </AnimatePresence>
          )}

          {!empile && <BarreDuBas actif={actif} aller={aller} joindre={() => joindre()} />}
        </div>

        <Feuille
          ouverte={couche === "joindre" || couche === "message"}
          fermer={() => fermerCouche({ tout: true })}
          retour={couche === "message" ? () => fermerCouche() : undefined}
          titre={couche === "message" ? "Écrire un message" : "Me joindre"}
          sous={`${PROFIL.recherche}, ${PROFIL.disponibilite.toLowerCase()}`}
        >
          {couche === "message" ? <FormulaireMessage apres={() => fermerCouche({ tout: true })} /> : <MoyensDeContact ecrire={() => ouvrirCouche("message", { empiler: true })} />}
        </Feuille>

        <AnimatePresence>
          {message && (
            <motion.p
              role="status"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="fixed inset-x-0 bottom-[calc(96px+env(safe-area-inset-bottom))] z-[70] mx-auto w-fit rounded-full bg-encre px-4 py-2 text-sm text-surface shadow-lg"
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
 * La barre du bas : quatre onglets et, au centre, le bouton rond qui fait monter les
 * moyens de me joindre. Comme dans Banque App, le geste qu'on vient faire ne
 * s'enterre pas dans un sous-menu, et l'onglet actif prend la couleur d'accent,
 * symbole et nom.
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
