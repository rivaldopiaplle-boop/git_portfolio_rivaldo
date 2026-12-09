import { Award, Briefcase, Download, GraduationCap, Layers, MapPin } from "lucide-react";
import { useSearchParams } from "react-router";
import { IconeTechno } from "../../composants/IconeTechno";
import { COMPETENCES } from "../../contenu/competences";
import { EXPERIENCES, FORMATION, type ElementParcours } from "../../contenu/parcours";
import { PROFIL } from "../../contenu/profil";
import { TECHNOS } from "../../contenu/technos";
import { PROJETS, trouverProjet } from "../../projets";
import { BoutonRond, EnTete, Groupe, Liste, Rangee, RangeeDepliable, Segments } from "./systeme";

type Vue = "formation" | "experiences" | "competences";
const VUES: Vue[] = ["formation", "experiences", "competences"];

/**
 * Le parcours, en trois vues qui se relaient au même endroit, comme les segments
 * de Banque App. Chaque étape tient en une rangée (quoi, où, quand, la mention à
 * droite comme un solde) ; le détail et les projets liés se déplient sous elle,
 * sur place. Les compétences se lisent par domaine, qui se déplie sur ses
 * outils ; chaque outil mène aux projets qui s'en servent.
 */
export function ParcoursMobile() {
  const [params, setParams] = useSearchParams();
  const vue: Vue = VUES.find((v) => v === params.get("vue")) ?? "formation";
  const choisir = (v: Vue) => {
    const suite = new URLSearchParams(params);
    suite.delete("feuille");
    if (v === "formation") suite.delete("vue");
    else suite.set("vue", v);
    setParams(suite, { replace: true });
  };

  const elements = vue === "experiences" ? EXPERIENCES : FORMATION;

  return (
    <>
      <EnTete titre="Parcours" sous="Formation, expériences, compétences" actions={<BoutonRond titre="Télécharger le CV" icone={Download} href={PROFIL.cv} telecharger />} />
      <main className="flex-1 space-y-4 px-4 pb-4 pt-1" data-sonde="parcours">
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
          <Groupe titre={`${COMPETENCES.length} domaines`} sonde="competences">
            {COMPETENCES.map((c) => {
              const projets = PROJETS.filter((p) => p.stack.some((t) => c.technos.includes(t))).length;
              return (
                <RangeeDepliable
                  key={c.titre}
                  icone={<c.icone className="size-4" />}
                  teinte="#0c9467"
                  titre={c.titre}
                  sous={`${c.technos.length} outils, ${projets} projets`}
                  valeur={
                    <span className="flex -space-x-1.5">
                      {c.technos.slice(0, 3).map((t) => (
                        <span key={t} className="grid size-6 place-items-center rounded-full border border-ligne bg-surface">
                          <IconeTechno techno={t} taille={13} />
                        </span>
                      ))}
                    </span>
                  }
                  sonde="rangee-domaine"
                >
                  <OutilsDuDomaine texte={c.texte} technos={c.technos} />
                </RangeeDepliable>
              );
            })}
          </Groupe>
        ) : (
          <Groupe titre={vue === "formation" ? `${FORMATION.length} diplômes` : `${EXPERIENCES.length} expériences`} sonde="etapes">
            {elements.map((e) => (
              <RangeeDepliable
                key={e.titre + e.periode}
                icone={vue === "formation" ? <GraduationCap className="size-4" /> : <Briefcase className="size-4" />}
                teinte={vue === "formation" ? "#0a7fb0" : "#6d5bd0"}
                titre={<span className="line-clamp-2">{e.titre}</span>}
                sous={
                  <>
                    <span className="block truncate">{lieuCourt(e.lieu)}</span>
                    <span className="font-mono text-[11px]">{e.periode}</span>
                  </>
                }
                valeur={e.mention ? <span className="rounded-full bg-vert/10 px-2 py-0.5 text-[11px] font-medium text-vert">{e.mention.split(" · ")[0]}</span> : undefined}
                sonde="rangee-etape"
              >
                <DetailEtape element={e} />
              </RangeeDepliable>
            ))}
          </Groupe>
        )}
      </main>
    </>
  );
}

function DetailEtape({ element }: { element: ElementParcours }) {
  const projets = (element.projets ?? []).map(trouverProjet).filter((p) => p !== undefined);
  return (
    <div className="space-y-3 rounded-xl bg-surface-2 p-3">
      <p className="flex items-start gap-2 text-[13px] text-encre-2">
        <MapPin className="mt-0.5 size-4 shrink-0 text-encre-3" /> {element.lieu}
      </p>
      {element.mention && (
        <p className="flex items-start gap-2 text-[13px] font-medium text-vert">
          <Award className="mt-0.5 size-4 shrink-0" /> {element.mention}
        </p>
      )}
      {element.details && (
        <ul className="space-y-1.5">
          {element.details.map((d) => (
            <li key={d} className="flex gap-2.5 text-[13px] leading-relaxed text-encre-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-vert" />
              {d}
            </li>
          ))}
        </ul>
      )}
      {projets.length > 0 && (
        <div>
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-encre-3">Projets menés dans ce cadre</p>
          <Liste>
            {projets.map((p) => (
              <Rangee
                key={p.slug}
                icone={p.logo ? <img src={p.logo} alt="" className="size-9 rounded-xl object-cover" /> : <span className="size-4 rounded-full" style={{ background: p.couleur }} />}
                titre={p.titre}
                sous={<span className="line-clamp-1">{p.accroche}</span>}
                cible={{ vers: `/mobile/projets/${p.slug}` }}
                sonde="projet-de-l-etape"
              />
            ))}
          </Liste>
        </div>
      )}
    </div>
  );
}

/** Les outils d'un domaine ; ceux qui servent dans un projet mènent au catalogue filtré. */
function OutilsDuDomaine({ texte, technos }: { texte: string; technos: (typeof COMPETENCES)[number]["technos"] }) {
  return (
    <div className="space-y-2.5">
      <p className="px-0.5 text-[13px] leading-relaxed text-encre-2">{texte}</p>
      <Liste>
        {technos.map((techno) => {
          const nombre = PROJETS.filter((p) => p.stack.includes(techno)).length;
          return (
            <Rangee
              key={techno}
              icone={<IconeTechno techno={techno} taille={18} />}
              titre={TECHNOS[techno].nom}
              sous={nombre === 0 ? "Utilisée en formation" : `${nombre} projet${nombre > 1 ? "s" : ""}`}
              cible={nombre > 0 ? { vers: `/mobile?onglet=projets&techno=${techno}` } : undefined}
              sonde="rangee-outil"
            />
          );
        })}
      </Liste>
    </div>
  );
}

/** Le lieu sans sa précision entre virgules : « ENIB, École nationale… » devient « ENIB ». */
function lieuCourt(lieu: string) {
  const [premier, ...reste] = lieu.split(", ");
  return premier && premier.length <= 40 && reste.length ? premier : lieu;
}
