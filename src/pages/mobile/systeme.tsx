import { ChevronDown, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState, type ComponentType, type ReactNode } from "react";
import { Link } from "react-router";
import { cx } from "../../outils";

/** Un symbole : ceux de lucide comme ceux des familles de projets. */
type LucideIcon = ComponentType<{ className?: string }>;

/**
 * Les gestes de la version téléphone, repris de l'application mobile de Banque App.
 *
 * Un téléphone n'a ni rail ni panneau latéral : il a une pile d'écrans, des
 * surfaces qui montent du bas et des replis. Le principe qui les relie : on ne
 * montre jamais tout à plat. Une fonction de plus tient derrière un symbole, un
 * repli ou une feuille, sans rien retirer.
 *
 * Une convention tient tout l'ensemble : une ligne qui porte un chevron emmène
 * quelque part, une ligne sans chevron ne se touche pas.
 */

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
      {actions}
    </header>
  );
}

/** Un bouton rond de l'en-tête : 36 px, un symbole, son nom pour les lecteurs d'écran. */
export function BoutonRond({ titre, icone: Icone, onClick, href, telecharger }: { titre: string; icone: LucideIcon; onClick?: () => void; href?: string; telecharger?: boolean }) {
  const classe = "grid size-9 shrink-0 place-items-center rounded-xl border border-ligne bg-surface text-encre-2 transition active:opacity-60";
  if (href) {
    return (
      <a href={href} download={telecharger || undefined} aria-label={titre} title={titre} className={classe}>
        <Icone className="size-[17px]" />
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={titre} title={titre} className={classe}>
      <Icone className="size-[17px]" />
    </button>
  );
}

/* ─── La feuille qui monte du bas ──────────────────────────────────────────── */

/**
 * Au lieu de quitter l'écran, une surface monte et couvre une partie de la page ;
 * on la renvoie d'un glissement vers le bas, d'un toucher sur le fond ou par Échap.
 */
export function Feuille({ ouverte, fermer, titre, sous, children }: { ouverte: boolean; fermer: () => void; titre: string; sous?: string; children: ReactNode }) {
  const id = useId();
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
            className="absolute inset-x-0 bottom-0 mx-auto max-h-[85svh] max-w-[480px] overflow-y-auto rounded-t-3xl border-t border-ligne bg-surface px-4 pb-[calc(20px+env(safe-area-inset-bottom))]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 340 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 600) fermer();
            }}
          >
            <div className="sticky top-0 -mx-4 bg-surface px-4 pt-2.5">
              <div className="mx-auto h-1 w-10 rounded-full bg-ligne-forte" />
              <div className="flex items-start gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <h2 id={id} className="text-base font-semibold text-encre">
                    {titre}
                  </h2>
                  {sous && <p className="text-xs text-encre-3">{sous}</p>}
                </div>
                <button type="button" onClick={fermer} aria-label="Fermer" className="grid size-8 place-items-center rounded-full bg-surface-3 text-encre-2">
                  <X className="size-4" />
                </button>
              </div>
            </div>
            {children}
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
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="border-t border-ligne px-3.5 pb-3.5 pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── Les tuiles ───────────────────────────────────────────────────────────── */

/** Huit fonctions dans la hauteur que trois liens auraient prise, reconnaissables sans lire. */
export function Tuiles({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-4 gap-x-2 gap-y-4 py-1" data-sonde="tuiles">{children}</div>;
}

export function Tuile({ icone: Icone, libelle, onClick, href, telecharger, compte }: { icone: LucideIcon; libelle: string; onClick?: () => void; href?: string; telecharger?: boolean; compte?: number }) {
  const contenu = (
    <>
      <span className="relative grid size-[52px] place-items-center rounded-2xl border border-ligne bg-surface text-vert shadow-[0_1px_2px_rgb(15_20_32/0.04)]">
        <Icone className="size-[22px]" />
        {compte !== undefined && (
          <span className="absolute -right-1.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-encre px-1 text-[10px] font-semibold tabular-nums text-surface">
            {compte}
          </span>
        )}
      </span>
      <span className="text-center text-[11px] font-medium leading-tight text-encre-2">{libelle}</span>
    </>
  );
  const classe = "flex flex-col items-center gap-1.5 transition active:opacity-60";
  if (href) {
    return (
      <a href={href} download={telecharger || undefined} className={classe}>
        {contenu}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={classe}>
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

type Cible = { vers: string } | { href: string; externe?: boolean; telecharger?: boolean } | { onClick: () => void } | object;

/** Une rangée : un symbole, un titre, une ligne de détail, une valeur, et le chevron si elle emmène quelque part. */
export function Rangee({ icone, titre, sous, valeur, cible = {}, sonde }: { icone?: ReactNode; titre: ReactNode; sous?: ReactNode; valeur?: ReactNode; cible?: Cible; sonde?: string }) {
  const emmene = "vers" in cible || "href" in cible || "onClick" in cible;
  const corps = (
    <>
      {icone && <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface-3 text-encre-2">{icone}</span>}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-encre">{titre}</span>
        {sous && <span className="mt-0.5 block text-xs leading-snug text-encre-3">{sous}</span>}
      </span>
      {valeur}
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
    <div role="tablist" className="grid gap-1 rounded-xl border border-ligne bg-surface p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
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
  return <h2 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-encre-3">{children}</h2>;
}
