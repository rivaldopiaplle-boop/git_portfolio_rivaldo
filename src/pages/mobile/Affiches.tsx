import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ArrowUpRight, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { BadgeStatut } from "../../composants/BadgeStatut";
import { VisuelProjet } from "../../composants/VisuelProjet";
import { cx } from "../../outils";
import { demoPrincipale } from "../../projets";
import type { Projet } from "../../projets/types";

type Api = NonNullable<UseEmblaCarouselType[1]>;

/** Écart d'échelle entre l'affiche au centre et ses voisines. */
const RECUL = 0.08;

/**
 * Bloc AF-6 (D-940) : les projets en affiches, comme les rayons des magasins d'applications. L'affiche du centre
 * s'avance, ses voisines reculent et la suivante dépasse au bord : le geste se devine sans qu'on l'écrive. Des points
 * disent où l'on en est. Embla Carousel tient le défilement, l'aimantation et le glisser ; on ne règle que l'échelle.
 *
 * `gestes` : le bouton Voir en ligne sous l'affiche, pour l'accueil.
 */
export function Affiches({ projets, gestes = false, sonde }: { projets: Projet[]; gestes?: boolean; sonde: string }) {
  const [refVue, api] = useEmblaCarousel({ align: "center", containScroll: false, skipSnaps: false });
  const plaques = useRef<HTMLElement[]>([]);
  const [actif, setActif] = useState(0);

  const echelonner = useCallback((a: Api) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const progres = a.scrollProgress();
    const crans = a.scrollSnapList();
    crans.forEach((cran, i) => {
      const ecart = Math.min(1, Math.abs(cran - progres) * (crans.length - 1));
      const plaque = plaques.current[i];
      if (!plaque) return;
      plaque.style.transform = `scale(${1 - RECUL * ecart})`;
      plaque.style.opacity = String(1 - 0.35 * ecart);
    });
  }, []);

  useEffect(() => {
    if (!api) return;
    const suivre = (a: Api) => setActif(a.selectedScrollSnap());
    echelonner(api);
    suivre(api);
    api.on("scroll", echelonner).on("reInit", echelonner).on("select", suivre).on("reInit", suivre);
    return () => {
      api.off("scroll", echelonner).off("reInit", echelonner).off("select", suivre).off("reInit", suivre);
    };
  }, [api, echelonner]);

  if (projets.length === 0) return null;
  return (
    <div data-sonde={sonde} role="region" aria-roledescription="carrousel" aria-label="Affiches des projets">
      <div className="-mx-4 overflow-hidden" ref={refVue}>
        <div className="flex touch-pan-y">
          {projets.map((projet, i) => (
            <div key={projet.slug} className="min-w-0 shrink-0 grow-0 basis-[80%] px-1.5" aria-roledescription="affiche"
                 aria-label={`${i + 1} sur ${projets.length}`}>
              <Affiche projet={projet} gestes={gestes} plaque={(e) => { if (e) plaques.current[i] = e; }} />
            </div>
          ))}
        </div>
      </div>
      {projets.length > 1 && (
        <div className="mt-2.5 flex items-center justify-center gap-1.5" data-sonde={`${sonde}-points`}>
          {projets.map((projet, i) => (
            <button
              key={projet.slug}
              type="button"
              onClick={() => api?.scrollTo(i)}
              aria-label={`Affiche ${i + 1} : ${projet.titre}`}
              aria-current={i === actif}
              className={cx("h-1.5 rounded-full transition-all", i === actif ? "w-5 bg-encre-2" : "w-1.5 bg-ligne-forte")}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Affiche({ projet, gestes, plaque }: { projet: Projet; gestes: boolean; plaque: (e: HTMLElement | null) => void }) {
  const demo = gestes ? demoPrincipale(projet, true) : null;
  const film = projet.film;
  return (
    <article ref={plaque} className="carte flex h-full origin-center flex-col overflow-hidden rounded-2xl will-change-transform" data-sonde="affiche">
      <Link to={`/mobile/projets/${projet.slug}${film && !gestes ? "#film" : ""}`} className="flex flex-1 flex-col active:opacity-90">
        <div className="relative">
          <VisuelProjet projet={projet} className="rounded-none border-0 border-b border-ligne" />
          {film && (
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2 py-0.5 text-[11px] font-medium text-white" data-sonde="duree-film">
              <Play className="size-3 fill-current" />
              {film.duree.split(",")[0]}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-3">
          <div className="flex items-center gap-2.5">
            {projet.logo ? (
              <img src={projet.logo} alt="" className="size-9 shrink-0 rounded-lg border border-ligne object-cover" />
            ) : (
              <span className="size-9 shrink-0 rounded-lg" style={{ background: projet.couleur }} />
            )}
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-[15px] font-semibold text-encre">{projet.titre}</h3>
              <BadgeStatut statut={projet.statut} className="mt-0.5" />
            </div>
          </div>
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-encre-2">{projet.accroche}</p>
        </div>
      </Link>
      {demo && (
        <a href={demo.url} target="_blank" rel="noreferrer"
           className="mx-3 mb-3 flex items-center justify-center gap-1 rounded-xl bg-vert px-2 py-2.5 text-[13px] font-semibold text-white">
          Voir en ligne <ArrowUpRight className="size-3.5 shrink-0" />
        </a>
      )}
    </article>
  );
}
