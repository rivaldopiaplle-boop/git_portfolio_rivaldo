import { ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { useEffect, useId, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { cx } from "../../outils";

/** Un symbole : ceux de lucide comme ceux des familles de projets. */
export type LucideIcon = ComponentType<{ className?: string; style?: CSSProperties }>;

/**
 * Les gestes de la version téléphone, repris de l'application mobile de Banque App.
 *
 * Un téléphone n'a ni rail ni panneau latéral : il a une pile d'écrans, des
 * surfaces qui montent du bas et des replis. Le principe qui les relie tient en
 * trois étages, jamais plus :
 *
 * 0. l'écran montre l'essentiel et son action principale, toujours visibles ;
 * 1. le secondaire se range derrière un symbole, une rangée ou une feuille ;
 * 2. le rare se range un cran plus loin, dans la feuille elle-même.
 *
 * Au-delà de deux crans, on ne sait plus où l'on est ni ce qui reste caché :
 * un recruteur qui ne trouve pas une preuve ne la cherchera pas. Chaque symbole
 * porte donc son nom, et chaque rangée dit ce qu'elle ouvre.
 *
 * Une convention tient tout l'ensemble : une ligne qui porte un chevron emmène
 * quelque part, une ligne sans chevron ne se touche pas.
 */

/* ─── Les couches ouvertes, dans l'adresse ─────────────────────────────────── */

/**
 * Une feuille ou une image ouverte vit dans l'adresse (`?feuille=film`). Ouvrir
 * ajoute une entrée à l'historique : le bouton retour du téléphone referme la
 * feuille au lieu de quitter l'écran, comme dans une application. Un lien
 * partagé avec une feuille ouverte la rouvre ; la fermer retire alors le
 * paramètre, sans sortir du site.
 */
export function useCouche(cle = "feuille") {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const valeur = params.get(cle);
  const profondeur = (location.state as { couches?: number } | null)?.couches ?? 0;

  const ouvrir = (v: string, { empiler = false } = {}) => {
    const suite = new URLSearchParams(params);
    suite.set(cle, v);
    // Une couche déjà ouverte change de contenu sur place ; « empiler » garde la précédente derrière le retour.
    const remplacer = valeur !== null && !empiler;
    setParams(suite, { replace: remplacer, preventScrollReset: true, state: { couches: remplacer ? profondeur : profondeur + 1 } });
  };

  const fermer = ({ tout = false } = {}) => {
    if (profondeur > 0) {
      navigate(tout ? -profondeur : -1);
      return;
    }
    const suite = new URLSearchParams(params);
    suite.delete(cle);
    setParams(suite, { replace: true, preventScrollReset: true });
  };

  return [valeur, ouvrir, fermer] as const;
}

/* ─── L'en-tête d'un écran ─────────────────────────────────────────────────── */

/** Le titre à gauche, les boutons ronds à droite, toujours aux mêmes places. */
export function EnTete({ titre, sous, gauche, actions }: { titre: ReactNode; sous?: ReactNode; gauche?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-2.5 bg-fond/90 px-4 pb-2.5 pt-[calc(12px+env(safe-area-inset-top))] backdrop-blur">
      {gauche}
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-[20px] font-bold tracking-tight text-encre">{titre}</h1>
        {sous && <p className="truncate text-xs text-encre-3">{sous}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}

const CLASSE_ROND = "relative grid size-9 shrink-0 place-items-center rounded-xl border border-ligne bg-surface text-encre-2 transition active:opacity-60";

/** Un bouton rond de l'en-tête : 36 px, un symbole, son nom pour les lecteurs d'écran, et un compteur s'il y a lieu. */
export function BoutonRond({
  titre,
  icone: Icone,
  onClick,
  href,
  telecharger,
  badge,
  sonde,
}: {
  titre: string;
  icone: LucideIcon;
  onClick?: () => void;
  href?: string;
  telecharger?: boolean;
  badge?: number;
  sonde?: string;
}) {
  const contenu = (
    <>
      <Icone className="size-[17px]" />
      {badge ? (
        <span className="absolute -right-1.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-vert px-1 text-[10px] font-semibold text-white">{badge}</span>
      ) : null}
    </>
  );
  if (href) {
    return (
      <a href={href} download={telecharger || undefined} aria-label={titre} title={titre} className={CLASSE_ROND} data-sonde={sonde}>
        {contenu}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={titre} title={titre} className={CLASSE_ROND} data-sonde={sonde}>
      {contenu}
    </button>
  );
}

/** Le retour d'un écran empilé, à la place habituelle : en haut à gauche. */
export function BoutonRetour({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Retour" data-sonde="retour" className={CLASSE_ROND}>
      <ChevronLeft className="size-5" />
    </button>
  );
}

/* ─── La feuille qui monte du bas ──────────────────────────────────────────── */

/**
 * Au lieu de quitter l'écran, une surface monte et couvre une partie de la page ;
 * on la renvoie d'un glissement de sa poignée vers le bas, d'un toucher sur le
 * fond, par Échap ou par le bouton retour du téléphone.
 *
 * Seule la poignée se glisse : glisser toute la feuille empêchait de faire
 * défiler un contenu long, un extrait de code ou les chapitres d'un film.
 */
export function Feuille({
  ouverte,
  fermer,
  titre,
  sous,
  retour,
  pied,
  sonde,
  children,
}: {
  ouverte: boolean;
  fermer: () => void;
  titre: string;
  sous?: string;
  /** Un second cran : la flèche ramène au premier au lieu de tout fermer. */
  retour?: () => void;
  /** L'action principale, collée en bas, à portée de pouce. */
  pied?: ReactNode;
  sonde?: string;
  children: ReactNode;
}) {
  const id = useId();
  const controles = useDragControls();
  useEffect(() => {
    if (!ouverte) return;
    const clavier = (e: KeyboardEvent) => e.key === "Escape" && fermer();
    const avant = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", clavier);
    return () => {
      document.body.style.overflow = avant;
      window.removeEventListener("keydown", clavier);
    };
  }, [ouverte, fermer]);

  return (
    <AnimatePresence>
      {ouverte && (
        <div className="fixed inset-0 z-50">
          <motion.div className="absolute inset-0 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={fermer} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={id}
            data-sonde="feuille"
            className="absolute inset-x-0 bottom-0 mx-auto flex max-h-[88svh] max-w-[480px] flex-col rounded-t-3xl border-t border-ligne bg-surface"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 340 }}
            drag="y"
            dragListener={false}
            dragControls={controles}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 600) fermer();
            }}
          >
            <div className="shrink-0 touch-none px-4 pt-2.5" onPointerDown={(e) => controles.start(e)}>
              <div className="mx-auto h-1 w-10 rounded-full bg-ligne-forte" />
              <div className="flex items-center gap-2.5 py-3">
                {retour && (
                  <button type="button" onClick={retour} aria-label="Revenir" data-sonde="feuille-retour" className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-3 text-encre-2">
                    <ChevronLeft className="size-4" />
                  </button>
                )}
                <div className="min-w-0 flex-1">
                  <h2 id={id} className="truncate text-base font-semibold text-encre">
                    {titre}
                  </h2>
                  {sous && <p className="line-clamp-2 text-xs text-encre-3">{sous}</p>}
                </div>
                <button type="button" onClick={fermer} aria-label="Fermer" className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-3 text-encre-2">
                  <X className="size-4" />
                </button>
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4" data-sonde={sonde ?? "feuille-contenu"}>
              {children}
            </div>
            {pied && <div className="shrink-0 border-t border-ligne px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3">{pied}</div>}
            {!pied && <div className="shrink-0 pb-[env(safe-area-inset-bottom)]" />}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ─── Le repli ─────────────────────────────────────────────────────────────── */

/** Une section qui s'ouvre et se referme : ce qui sert moins tient derrière un chevron. */
export function Repli({
  titre,
  sous,
  icone: Icone,
  ouvertParDefaut = false,
  sonde,
  children,
}: {
  titre: string;
  sous?: string;
  icone: LucideIcon;
  ouvertParDefaut?: boolean;
  sonde?: string;
  children: ReactNode;
}) {
  const [ouvert, setOuvert] = useState(ouvertParDefaut);
  const id = useId();
  return (
    <section className="carte overflow-hidden rounded-2xl" data-sonde={sonde}>
      <button type="button" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert} aria-controls={id} className="flex w-full items-center gap-3 px-3.5 py-3 text-left">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-vert/10 text-vert">
          <Icone className="size-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-encre">{titre}</span>
          {sous && <span className="block truncate text-xs text-encre-3">{sous}</span>}
        </span>
        <ChevronDown className={cx("size-4 shrink-0 text-encre-3 transition-transform", ouvert && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {ouvert && (
          <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="border-t border-ligne px-3.5 pb-3.5 pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── Les tuiles ───────────────────────────────────────────────────────────── */

/** Des fonctions en symboles, quatre par rangée : reconnaissables sans lire, à portée de pouce. */
export function Tuiles({ children, sonde = "tuiles", colonnes = 4 }: { children: ReactNode; sonde?: string; colonnes?: 4 | 5 }) {
  return (
    <div className={cx("grid gap-x-2 gap-y-4 py-1", colonnes === 5 ? "grid-cols-5" : "grid-cols-4")} data-sonde={sonde}>
      {children}
    </div>
  );
}

export function Tuile({
  icone: Icone,
  image,
  libelle,
  onClick,
  href,
  externe,
  telecharger,
  compte,
  actif,
  couleur,
  sonde,
}: {
  icone?: LucideIcon;
  /** Le logo d'un projet, à la place du symbole. */
  image?: string;
  libelle: string;
  onClick?: () => void;
  href?: string;
  externe?: boolean;
  telecharger?: boolean;
  compte?: number;
  /** Tuile choisie, quand les tuiles servent de filtre : pleine, comme l'onglet actif. */
  actif?: boolean;
  couleur?: string;
  sonde?: string;
}) {
  const contenu = (
    <>
      <span
        className={cx(
          "relative grid size-[52px] place-items-center rounded-2xl border shadow-[0_1px_2px_rgb(15_20_32/0.04)] transition",
          actif ? "border-transparent bg-vert text-white" : "border-ligne bg-surface text-vert",
          actif && image && "ring-2 ring-vert ring-offset-2 ring-offset-fond",
        )}
        style={!actif && couleur ? { color: couleur } : undefined}
      >
        {image ? <img src={image} alt="" className="size-[52px] rounded-2xl object-cover" /> : Icone && <Icone className="size-[22px]" />}
        {compte !== undefined && (
          <span className="absolute -right-1.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-encre px-1 text-[10px] font-semibold tabular-nums text-surface">
            {compte}
          </span>
        )}
      </span>
      <span className={cx("line-clamp-2 text-center text-[11px] leading-tight", actif ? "font-semibold text-vert" : "font-medium text-encre-2")}>{libelle}</span>
    </>
  );
  const classe = "flex min-w-0 flex-col items-center gap-1.5 transition active:opacity-60";
  if (href) {
    return (
      <a href={href} download={telecharger || undefined} target={externe ? "_blank" : undefined} rel={externe ? "noreferrer" : undefined} className={classe} data-sonde={sonde}>
        {contenu}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-pressed={actif} className={classe} data-sonde={sonde}>
      {contenu}
    </button>
  );
}

/* ─── Les rangées ──────────────────────────────────────────────────────────── */

/** Une liste de rangées dans une seule carte, séparées par un filet. */
export function Liste({ children, sonde }: { children: ReactNode; sonde?: string }) {
  return (
    <ul className="carte divide-y divide-ligne overflow-hidden rounded-2xl" data-sonde={sonde}>
      {children}
    </ul>
  );
}

/** Un groupe : son titre discret au-dessus, ses rangées dans une carte. */
export function Groupe({ titre, action, sonde, children }: { titre: string; action?: ReactNode; sonde?: string; children: ReactNode }) {
  return (
    <section>
      <div className="mb-2 flex items-end justify-between gap-3 px-1">
        <Surtitre>{titre}</Surtitre>
        {action}
      </div>
      <Liste sonde={sonde}>{children}</Liste>
    </section>
  );
}

type Cible = { vers: string } | { href: string; externe?: boolean; telecharger?: boolean } | { onClick: () => void } | object;

/**
 * Une rangée : un symbole, un titre, une ligne de détail, une valeur à droite
 * (comme un solde), et le chevron si elle emmène quelque part.
 */
export function Rangee({
  icone,
  teinte,
  titre,
  sous,
  valeur,
  cible = {},
  sonde,
}: {
  icone?: ReactNode;
  /** La couleur du carré du symbole ; sans elle, un gris neutre. */
  teinte?: string;
  titre: ReactNode;
  sous?: ReactNode;
  valeur?: ReactNode;
  cible?: Cible;
  sonde?: string;
}) {
  const emmene = "vers" in cible || "href" in cible || "onClick" in cible;
  const corps = (
    <>
      {icone && (
        <span
          className={cx("grid size-9 shrink-0 place-items-center rounded-xl", !teinte && "bg-surface-3 text-encre-2")}
          style={teinte ? { color: teinte, background: `color-mix(in srgb, ${teinte} 12%, var(--color-surface))` } : undefined}
        >
          {icone}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium leading-snug text-encre">{titre}</span>
        {sous && <span className="mt-0.5 block text-xs leading-snug text-encre-3">{sous}</span>}
      </span>
      {valeur !== undefined && <span className="shrink-0 text-right text-sm font-semibold text-encre">{valeur}</span>}
      {emmene && <ChevronRight className="size-4 shrink-0 text-encre-3" />}
    </>
  );
  const classe = "flex w-full items-center gap-3 px-3.5 py-3 text-left transition active:bg-surface-2";
  let element: ReactNode = <div className={classe}>{corps}</div>;
  if ("vers" in cible) element = <Link to={cible.vers} className={classe}>{corps}</Link>;
  else if ("href" in cible)
    element = (
      <a href={cible.href} target={cible.externe ? "_blank" : undefined} rel={cible.externe ? "noreferrer" : undefined} download={cible.telecharger || undefined} className={classe}>
        {corps}
      </a>
    );
  else if ("onClick" in cible)
    element = (
      <button type="button" onClick={cible.onClick} className={classe}>
        {corps}
      </button>
    );
  return <li data-sonde={sonde}>{element}</li>;
}

/* ─── Les segments ─────────────────────────────────────────────────────────── */

/** Des vues qui parlent de la même chose se relaient au même endroit, sans occuper la barre du bas. */
export function Segments<T extends string>({ valeur, choisir, options }: { valeur: T; choisir: (v: T) => void; options: { id: T; libelle: string; icone: LucideIcon }[] }) {
  return (
    <div role="tablist" className="grid gap-1 rounded-xl border border-ligne bg-surface p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }} data-sonde="segments">
      {options.map(({ id, libelle, icone: Icone }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={valeur === id}
          onClick={() => choisir(id)}
          className={cx("flex min-w-0 items-center justify-center gap-1.5 rounded-lg px-1 py-2 text-[13px] transition", valeur === id ? "bg-encre font-medium text-surface" : "text-encre-2")}
        >
          {/* Sous 380 px, l'icône prendrait la place du libellé : on la retire plutôt que de couper le mot. */}
          <Icone className="size-4 shrink-0 max-[380px]:hidden" />
          <span className="truncate">{libelle}</span>
        </button>
      ))}
    </div>
  );
}

/** Le titre d'un groupe, petit et discret, au-dessus d'une carte. */
export function Surtitre({ children }: { children: ReactNode }) {
  return <h2 className="px-1 text-[11px] font-semibold uppercase tracking-wider text-encre-3">{children}</h2>;
}

/** Un filtre posé : son nom et la croix qui le retire. */
export function Puce({ texte, retirer }: { texte: string; retirer: () => void }) {
  return (
    <button type="button" onClick={retirer} className="inline-flex shrink-0 items-center gap-1 rounded-full border border-vert/30 bg-vert/10 py-1 pl-2.5 pr-1.5 text-xs font-medium text-vert" data-sonde="puce-filtre">
      {texte} <X className="size-3" />
    </button>
  );
}

/* ─── La barre d'action d'un écran empilé ──────────────────────────────────── */

/**
 * Un écran empilé (une fiche, la chaîne) remplace la barre des onglets par sa
 * propre action, collée en bas, comme le bouton Continuer d'un virement.
 */
export function BarreAction({ children }: { children: ReactNode }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-[480px] items-center gap-2 border-t border-ligne bg-surface/95 px-4 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur"
      data-sonde="barre-action"
    >
      {children}
    </div>
  );
}

/** Le bouton principal : plein, vert, le seul de l'écran. */
export const CLASSE_PRINCIPAL = "flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-vert px-4 py-3 text-sm font-semibold text-white transition active:brightness-95";
/** Le bouton secondaire : cerné, à côté du principal. */
export const CLASSE_SECONDAIRE = "flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border border-ligne-forte bg-surface px-4 py-3 text-sm font-medium text-encre transition active:bg-surface-2";
