import { Briefcase, GraduationCap, Layers } from "lucide-react";
import { useSearchParams } from "react-router";
import { PastilleTechno } from "../../composants/IconeTechno";
import { COMPETENCES } from "../../contenu/competences";
import { EXPERIENCES, FORMATION, type ElementParcours } from "../../contenu/parcours";
import { Segments } from "./systeme";

type Vue = "formation" | "experiences" | "competences";
const VUES: Vue[] = ["formation", "experiences", "competences"];

/**
 * Le parcours : trois vues qui parlent de la même personne se relaient au même
 * endroit, comme les segments de Banque App, au lieu d'occuper trois places de la
 * barre du bas. La vue choisie vit dans l'adresse : la tuile Compétences de
 * l'accueil y mène directement.
 */
export function ParcoursMobile() {
  const [params, setParams] = useSearchParams();
  const vue: Vue = VUES.find((v) => v === params.get("vue")) ?? "formation";
  const choisir = (v: Vue) => {
    const suite = new URLSearchParams(params);
    if (v === "formation") suite.delete("vue");
    else suite.set("vue", v);
    setParams(suite, { replace: true });
  };

  return (
    <div className="space-y-4 pb-4" data-sonde="parcours">
      <Segments
        valeur={vue}
        choisir={choisir}
        options={[
          { id: "formation", libelle: "Formation", icone: GraduationCap },
          { id: "experiences", libelle: "Expériences", icone: Briefcase },
          { id: "competences", libelle: "Compétences", icone: Layers },
        ]}
      />

      {vue === "competences" ? (
        <div className="space-y-3" data-sonde="competences">
          {COMPETENCES.map((c) => (
            <article key={c.titre} className="carte rounded-2xl p-3.5">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg bg-vert/10 text-vert">
                  <c.icone className="size-4" />
                </span>
                <h3 className="text-sm font-semibold text-encre">{c.titre}</h3>
              </div>
              <p className="mt-2 text-[13px] leading-snug text-encre-2">{c.texte}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {c.technos.map((t) => (
                  <PastilleTechno key={t} techno={t} />
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <ol className="relative ml-1 space-y-3 border-l border-ligne-forte pl-4">
          {(vue === "formation" ? FORMATION : EXPERIENCES).map((element) => (
            <Element key={element.titre} element={element} />
          ))}
        </ol>
      )}
    </div>
  );
}

function Element({ element }: { element: ElementParcours }) {
  return (
    <li className="relative">
      <span className="absolute -left-[22px] top-4 size-2.5 rounded-full border-2 border-vert bg-fond" />
      <div className="carte rounded-2xl p-3.5">
        <p className="font-mono text-[11px] text-encre-3">{element.periode}</p>
        <h3 className="mt-1 text-sm font-semibold leading-snug text-encre">{element.titre}</h3>
        <p className="mt-0.5 text-[13px] text-encre-2">{element.lieu}</p>
        {element.mention && <p className="mt-1 text-xs font-medium text-vert">{element.mention}</p>}
        {element.details && (
          <ul className="mt-2 space-y-1">
            {element.details.map((detail) => (
              <li key={detail} className="text-[13px] leading-snug text-encre-2">
                {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
