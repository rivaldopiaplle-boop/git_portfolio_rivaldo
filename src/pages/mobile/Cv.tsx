import { Download, ExternalLink, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PROFIL } from "../../contenu/profil";
import { useTitre } from "../../outils";
import { BoutonRetour } from "./systeme";

/**
 * Le CV lisible sur place, en page poussée. Bloc AI-7 : sur téléphone, le CV ne
 * s'ouvrait qu'en le téléchargeant, alors que l'ordinateur l'affiche dans la
 * page ; les navigateurs de téléphone n'affichent pas un PDF dans une page.
 * PDF.js dessine chaque page du vrai fichier à la largeur de l'écran : le CV
 * affiché est toujours celui qu'on télécharge. La bibliothèque n'est chargée
 * qu'à l'ouverture de cette page.
 */
export function CvMobile({ retour }: { retour: () => void }) {
  useTitre("CV | Rivaldo Piaplle");
  const zone = useRef<HTMLDivElement>(null);
  const [etat, setEtat] = useState<"charge" | "pret" | "echec">("charge");

  useEffect(() => {
    let fini = false;
    const conteneur = zone.current;
    (async () => {
      try {
        const [pdfjs, { default: travailleur }] = await Promise.all([
          import("pdfjs-dist"),
          import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
        ]);
        pdfjs.GlobalWorkerOptions.workerSrc = travailleur;
        const document = await pdfjs.getDocument({ url: PROFIL.cv }).promise;
        if (fini || !conteneur) return;
        conteneur.replaceChildren();
        const largeur = conteneur.clientWidth || 360;
        // Deux fois la densité de l'écran : le texte reste net quand on agrandit la page à deux doigts.
        const densite = Math.min((window.devicePixelRatio || 1) * 2, 5);
        for (let n = 1; n <= document.numPages; n++) {
          const page = await document.getPage(n);
          if (fini) return;
          const base = page.getViewport({ scale: 1 });
          const vue = page.getViewport({ scale: (largeur / base.width) * densite });
          const toile = window.document.createElement("canvas");
          toile.width = Math.floor(vue.width);
          toile.height = Math.floor(vue.height);
          toile.className = "block w-full rounded-xl border border-ligne bg-white shadow-sm";
          toile.setAttribute("aria-label", `CV, page ${n} sur ${document.numPages}`);
          toile.dataset.sonde = "page-cv";
          conteneur.appendChild(toile);
          await page.render({ canvas: toile, viewport: vue }).promise;
        }
        if (!fini) setEtat("pret");
      } catch {
        if (!fini) setEtat("echec");
      }
    })();
    return () => {
      fini = true;
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-20 flex items-center gap-2.5 bg-fond/90 px-4 pb-2.5 pt-[calc(12px+env(safe-area-inset-top))] backdrop-blur">
        <BoutonRetour onClick={retour} />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[18px] font-bold tracking-tight text-encre">Curriculum vitæ</h1>
          <p className="truncate text-xs text-encre-3">Écartez deux doigts pour agrandir</p>
        </div>
        <a href={PROFIL.cv} download aria-label="Télécharger le CV" data-sonde="telecharger-cv"
           className="grid size-10 shrink-0 place-items-center rounded-full bg-encre text-surface">
          <Download className="size-4" />
        </a>
      </header>

      <main className="flex-1 space-y-3 px-4 pb-4 pt-1" data-sonde="cv-mobile" data-etat={etat}>
        {etat === "charge" && <p className="py-10 text-center text-sm text-encre-3">Ouverture du CV…</p>}
        <div ref={zone} className="space-y-3" />
        {etat === "echec" && (
          <div className="grid place-items-center rounded-2xl border border-ligne p-8 text-center">
            <FileText className="size-10 text-encre-3" />
            <p className="mt-4 font-medium text-encre">L'aperçu n'a pas pu s'ouvrir.</p>
            <a href={PROFIL.cv} target="_blank" rel="noreferrer"
               className="mt-4 inline-flex items-center gap-2 rounded-xl bg-encre px-4 py-2.5 text-sm font-medium text-surface">
              <ExternalLink className="size-4" /> Ouvrir le PDF
            </a>
          </div>
        )}
      </main>
    </>
  );
}
