import { ListVideo, Play, RotateCcw, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cx } from "../../outils";
import type { Film } from "../../projets/types";
import { Repli, useCouche } from "./systeme";

/** Safari sur iPhone n'ouvre en grand qu'une vidéo, et sous un nom à lui. */
type VideoIphone = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
/** `lock` n'existe que sur certains navigateurs de téléphone, et seulement en plein écran. */
type Orientation = ScreenOrientation & { lock?: (sens: "landscape" | "portrait") => Promise<void> };

const minutes = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

/**
 * Le film de démonstration, sur téléphone : une grande carte, puis tout l'écran.
 *
 * Un film commenté à la voix ne se regarde pas dans un cadre de la largeur d'un
 * pouce. Comme la bande-annonce de Google Play ou le bouton plein écran de
 * YouTube, le toucher lance la lecture, avec le son, en plein écran, et tourne
 * l'écran en paysage quand le film l'est. En sortant, le film se met en pause et
 * la carte revient au milieu de l'écran, prête à reprendre où l'on s'était
 * arrêté.
 *
 * Rien n'est téléchargé avant le toucher (`preload="none"`) : seule l'image
 * d'attente se charge. Si le navigateur refuse le plein écran (celui d'une
 * application, souvent), la page met elle-même la vidéo en grand, avec un bouton
 * Fermer, et le retour du téléphone la referme.
 *
 * La version ordinateur garde son lecteur dans la page, chapitres à côté.
 */
export function FilmMobile({ film, rang }: { film: Film; rang: number }) {
  const video = useRef<VideoIphone>(null);
  const carte = useRef<HTMLDivElement>(null);
  const [natif, setNatif] = useState(false);
  const [paysage, setPaysage] = useState(true);
  const [reprise, setReprise] = useState(0);
  const [termine, setTermine] = useState(false);
  const [couche, ouvrirCouche, fermerCouche] = useCouche("film");
  const secours = couche === String(rang);
  const enGrand = natif || secours;

  // Au retour du plein écran : pause, l'écran libre de tourner, la carte au milieu de la vue.
  const revenir = useCallback(() => {
    const v = video.current;
    if (v) {
      v.pause();
      setReprise(v.currentTime > 2 && !v.ended ? v.currentTime : 0);
    }
    try {
      screen.orientation?.unlock();
    } catch {
      // Rien à déverrouiller sur ce navigateur.
    }
    setNatif(false);
    window.setTimeout(() => carte.current?.scrollIntoView({ block: "center" }), 250);
  }, []);

  useEffect(() => {
    if (!natif) return;
    const v = video.current;
    const changement = () => {
      if (document.fullscreenElement !== v) revenir();
    };
    document.addEventListener("fullscreenchange", changement);
    v?.addEventListener("webkitendfullscreen", revenir);
    return () => {
      document.removeEventListener("fullscreenchange", changement);
      v?.removeEventListener("webkitendfullscreen", revenir);
    };
  }, [natif, revenir]);

  // Le grand écran de secours : Échap ou le retour du téléphone le ferme, et la page dessous ne défile plus.
  const etaitSecours = useRef(false);
  useEffect(() => {
    if (secours) {
      etaitSecours.current = true;
      const avant = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const clavier = (e: KeyboardEvent) => e.key === "Escape" && fermerCouche();
      window.addEventListener("keydown", clavier);
      return () => {
        document.body.style.overflow = avant;
        window.removeEventListener("keydown", clavier);
      };
    }
    if (etaitSecours.current) {
      etaitSecours.current = false;
      revenir();
    }
  }, [secours, fermerCouche, revenir]);

  function lancer(instant?: number) {
    const v = video.current;
    if (!v) return;
    if (instant !== undefined) v.currentTime = instant;
    else if (termine) v.currentTime = 0;
    setTermine(false);
    setReprise(0);
    // Le geste du visiteur autorise le son : le film est commenté à la voix.
    v.muted = false;
    void v.play().catch(() => undefined);
    if (document.fullscreenEnabled && v.requestFullscreen) {
      setNatif(true);
      v.requestFullscreen({ navigationUI: "hide" })
        .then(() => (screen.orientation as Orientation | undefined)?.lock?.(paysage ? "landscape" : "portrait"))
        .catch(() => {
          // Plein écran refusé, ou orientation figée par le téléphone : on garde ce qui a marché.
          if (document.fullscreenElement !== v) {
            setNatif(false);
            ouvrirCouche(String(rang));
          }
        });
    } else if (v.webkitEnterFullscreen) {
      setNatif(true);
      try {
        v.webkitEnterFullscreen();
      } catch {
        // Sur iPhone, une vidéo sans playsinline s'ouvre déjà en grand en démarrant.
      }
    } else {
      ouvrirCouche(String(rang));
    }
  }

  function fin() {
    setTermine(true);
    if (document.fullscreenElement === video.current) void document.exitFullscreen().catch(() => undefined);
    else if (secours) fermerCouche();
  }

  // La durée écrite porte aussi une précision (commenté à la voix) : sur l'image, la durée seule.
  const dureeCourte = film.duree.split(",")[0];
  const invite = termine ? "Revoir le film" : reprise ? `Reprendre à ${minutes(reprise)}` : "Regarder la démonstration";

  return (
    <div className="space-y-3" data-sonde="film-mobile">
      <div ref={carte} className={cx("relative overflow-hidden rounded-2xl bg-black", paysage ? "aspect-video w-full" : "mx-auto aspect-[9/16] h-[min(62svh,520px)]")}>
        <video
          ref={video}
          src={film.src}
          preload="none"
          controls={enGrand}
          onEnded={fin}
          className={cx("bg-black object-contain", secours ? "fixed inset-0 z-[90] h-svh w-full" : "absolute inset-0 size-full")}
          data-sonde="film-video"
        />
        {!enGrand && (
          <button type="button" onClick={() => lancer()} aria-label={`${invite}, ${film.duree}`} className="group absolute inset-0 grid place-items-center text-white" data-sonde="lancer-film">
            <img src={film.affiche} alt="" onLoad={(e) => setPaysage(e.currentTarget.naturalWidth >= e.currentTarget.naturalHeight)} className="absolute inset-0 size-full object-cover" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
            <span className="relative grid size-16 place-items-center rounded-full bg-white/95 text-[#0e1119] shadow-[0_8px_24px_rgb(0_0_0/0.35)] transition group-active:scale-95">
              {termine ? <RotateCcw className="size-7" /> : <Play className="ml-1 size-7 fill-current" />}
            </span>
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-3.5 pb-3 text-left">
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{invite}</span>
                <span className="block text-[11px] text-white/75">En plein écran, avec le son</span>
              </span>
              <span className="shrink-0 rounded-md bg-black/55 px-1.5 py-0.5 font-mono text-xs">{dureeCourte}</span>
            </span>
          </button>
        )}
        {secours && (
          <button
            type="button"
            onClick={() => fermerCouche()}
            className="fixed left-4 top-[calc(12px+env(safe-area-inset-top))] z-[91] inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-2 text-sm font-medium text-white backdrop-blur"
            data-sonde="fermer-film"
          >
            <X className="size-4" /> Fermer
          </button>
        )}
      </div>

      <p className="px-1 text-sm leading-relaxed text-encre-2">{film.legende}</p>

      {film.chapitres && film.chapitres.length > 0 && (
        <Repli titre="Chapitres" sous={`${film.chapitres.length} passages, chacun s'ouvre en plein écran`} icone={ListVideo} sonde="chapitres-film">
          <ol className="-mx-1 divide-y divide-ligne">
            {film.chapitres.map((chapitre) => (
              <li key={chapitre.instant}>
                <button type="button" onClick={() => lancer(chapitre.instant)} className="flex w-full items-center gap-3 px-1 py-2.5 text-left text-sm text-encre-2 transition active:bg-surface-2" data-sonde="chapitre">
                  <Play className="size-3.5 shrink-0 text-encre-3" />
                  <span className="flex-1">{chapitre.titre}</span>
                  <span className="shrink-0 font-mono text-xs text-encre-3">{minutes(chapitre.instant)}</span>
                </button>
              </li>
            ))}
          </ol>
        </Repli>
      )}
    </div>
  );
}
