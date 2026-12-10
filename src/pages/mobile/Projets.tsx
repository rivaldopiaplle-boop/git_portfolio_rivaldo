import { ChevronRight, Globe, LayoutGrid, MonitorPlay, Play, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { BadgeStatut } from "../../composants/BadgeStatut";
import { IconeTechno } from "../../composants/IconeTechno";
import { TECHNOS, type Techno } from "../../contenu/technos";
import { cx } from "../../outils";
import { PROJETS } from "../../projets";
import { compter, correspond, technosFrequentes, type Filtres } from "../../projets/catalogue";
import { CATEGORIES, ORDRE_CATEGORIES, ORDRE_STATUTS, STATUTS } from "../../projets/categories";
import type { Categorie, Projet, Statut } from "../../projets/types";
import { BoutonRond, CLASSE_PRINCIPAL, CLASSE_SECONDAIRE, EnTete, Feuille, Puce, Surtitre, Tuile, Tuiles, useCouche } from "./systeme";

/**
 * Les projets, comme les comptes de Banque App : les familles en symboles en haut,
 * la liste rangée par famille dessous, et les filtres fins derrière un seul bouton
 * rond, avec leur nombre posé dessus.
 *
 * Les filtres sont ceux de la version ordinateur (famille, statut, technologie,
 * recherche) et vivent dans l'adresse : le retour depuis une fiche retrouve la
 * liste telle qu'on l'avait laissée.
 */
export function ProjetsMobile() {
  const [params, setParams] = useSearchParams();
  const [couche, ouvrir, fermer] = useCouche();
  // Le champ garde son propre texte : lu dans l'adresse, il perdait des lettres à la frappe rapide.
  const [texte, setTexte] = useState(() => params.get("q") ?? "");

  const filtres: Filtres = { ...lireFiltresMobile(params), recherche: texte };
  const resultats = PROJETS.filter((p) => correspond(p, filtres));
  const finsPoses = (filtres.statut ? 1 : 0) + (filtres.techno ? 1 : 0);
  const enLigne = PROJETS.filter((p) => p.statut === "en-ligne").length;

  const poser = (cle: string, valeur: string | null) => {
    const suite = new URLSearchParams(params);
    // Les anciennes clés de la version téléphone laissent place à celles de la version ordinateur.
    suite.delete("famille");
    suite.delete("filtre");
    if (filtres.categorie && cle !== "categorie") suite.set("categorie", filtres.categorie);
    if (filtres.statut && cle !== "statut") suite.set("statut", filtres.statut);
    if (valeur) suite.set(cle, valeur);
    else suite.delete(cle);
    setParams(suite, { replace: true, preventScrollReset: true });
  };
  const toutEffacer = () => {
    setTexte("");
    setParams(new URLSearchParams({ onglet: "projets" }), { replace: true, preventScrollReset: true });
  };

  const groupes = filtres.categorie ? [filtres.categorie] : ORDRE_CATEGORIES;

  return (
    <>
      <EnTete
        titre="Projets"
        sous={`${PROJETS.length} projets, dont ${enLigne} en ligne`}
        actions={<BoutonRond titre="Filtrer" icone={SlidersHorizontal} onClick={() => ouvrir("filtres")} badge={finsPoses} sonde="bouton-filtres" />}
      />
      <main className="flex-1 space-y-4 px-4 pb-4 pt-1" data-sonde="projets">
        <label className="flex items-center gap-2 rounded-xl border border-ligne bg-surface px-3 py-2.5 focus-within:border-vert">
          <Search className="size-4 shrink-0 text-encre-3" />
          <input
            value={texte}
            onChange={(e) => {
              setTexte(e.target.value);
              poser("q", e.target.value || null);
            }}
            placeholder="Un projet, une technologie"
            aria-label="Chercher un projet"
            className="min-w-0 flex-1 bg-transparent text-[15px] text-encre outline-none placeholder:text-encre-3"
            data-sonde="recherche-projets"
          />
          {texte && (
            <button
              type="button"
              onClick={() => {
                setTexte("");
                poser("q", null);
              }}
              aria-label="Effacer la recherche"
              className="text-encre-3"
            >
              <X className="size-4" />
            </button>
          )}
        </label>

        <Tuiles colonnes={5} sonde="familles">
          <Tuile icone={LayoutGrid} libelle="Tous" compte={compter(PROJETS, filtres, "categorie", null)} actif={!filtres.categorie} onClick={() => poser("categorie", null)} />
          {ORDRE_CATEGORIES.map((id) => (
            <Tuile
              key={id}
              icone={CATEGORIES[id].icone}
              libelle={CATEGORIES[id].court}
              compte={compter(PROJETS, filtres, "categorie", id)}
              actif={filtres.categorie === id}
              couleur={CATEGORIES[id].couleur}
              onClick={() => poser("categorie", filtres.categorie === id ? null : id)}
            />
          ))}
        </Tuiles>

        {(finsPoses > 0 || texte) && (
          <div className="bords-fondus -mx-4 flex items-center gap-2 overflow-x-auto px-4" data-sonde="filtres-poses">
            {filtres.statut && <Puce texte={STATUTS[filtres.statut].nom} retirer={() => poser("statut", null)} />}
            {filtres.techno && <Puce texte={TECHNOS[filtres.techno].nom} retirer={() => poser("techno", null)} />}
            {texte && (
              <Puce
                texte={`Recherche : ${texte}`}
                retirer={() => {
                  setTexte("");
                  poser("q", null);
                }}
              />
            )}
            <button type="button" onClick={toutEffacer} className="shrink-0 px-1 text-xs font-medium text-encre-2 underline underline-offset-2">
              Tout effacer
            </button>
          </div>
        )}

        {!filtres.categorie && finsPoses === 0 && !texte && <BandeUne />}

        <Bilan projets={resultats} />

        {resultats.length === 0 ? (
          <div className="carte grid place-items-center rounded-2xl px-6 py-12 text-center" data-sonde="aucun-projet">
            <SearchX className="size-7 text-encre-3" />
            <p className="mt-3 text-sm font-medium text-encre">Aucun projet ne réunit tous ces critères.</p>
            <p className="mt-1 text-xs text-encre-3">Retirez un filtre : les nombres disent ce qui reste.</p>
            <button type="button" onClick={toutEffacer} className={cx(CLASSE_PRINCIPAL, "mt-4 flex-none")}>
              Voir tous les projets
            </button>
          </div>
        ) : (
          groupes.map((id) => {
            const liste = resultats.filter((p) => p.categorie === id);
            if (liste.length === 0) return null;
            return (
              <section key={id} data-sonde="groupe-famille">
                <div className="mb-2 flex items-center gap-1.5 px-1">
                  {(() => {
                    const Icone = CATEGORIES[id].icone;
                    return <Icone className="size-3.5" style={{ color: CATEGORIES[id].couleur }} />;
                  })()}
                  <Surtitre>
                    {CATEGORIES[id].court} · {liste.length}
                  </Surtitre>
                </div>
                <ul className="carte divide-y divide-ligne overflow-hidden rounded-2xl">
                  {liste.map((projet) => (
                    <LigneProjet key={projet.slug} projet={projet} />
                  ))}
                </ul>
              </section>
            );
          })
        )}
      </main>

      <Feuille
        ouverte={couche === "filtres"}
        fermer={() => fermer()}
        titre="Filtrer les projets"
        sous="Chaque nombre dit combien de projets resteraient affichés."
        sonde="feuille-filtres"
        pied={
          <div className="flex gap-2">
            <button type="button" onClick={toutEffacer} className={cx(CLASSE_SECONDAIRE, "flex-none")}>
              Effacer
            </button>
            <button type="button" onClick={() => fermer()} className={CLASSE_PRINCIPAL} data-sonde="afficher-resultats">
              Afficher {resultats.length} projet{resultats.length > 1 ? "s" : ""}
            </button>
          </div>
        }
      >
        <ChoixFiltres filtres={filtres} poser={poser} />
      </Feuille>
    </>
  );
}

/**
 * Bloc AF-5 : les projets filmés, en grandes cartes qui défilent du pouce, comme la bande des images d'une fiche.
 * La bande ne se montre que sans filtre ni recherche : qui veut tout voir vite garde la liste, intacte, juste dessous.
 * L'image d'attente du film est montrée entière (DonVie est filmé en portrait) ; toucher une carte ouvre la fiche
 * sur son film.
 */
function BandeUne() {
  const filmes = PROJETS.filter((p) => p.film);
  if (filmes.length < 2) return null;
  return (
    <section data-sonde="bande-une">
      <div className="mb-2 flex items-end justify-between px-1">
        <Surtitre>À la une · {filmes.length} films</Surtitre>
        <span className="text-[11px] text-encre-3">Faites défiler</span>
      </div>
      <div className="bords-fondus -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1" data-sonde="bande-une-defile">
        {filmes.map((projet) => (
          <Link
            key={projet.slug}
            to={`/mobile/projets/${projet.slug}#film`}
            className="carte block w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl transition active:scale-[0.99]"
            data-sonde="carte-une"
          >
            <div className="relative aspect-video bg-[#0e1116]">
              <img src={projet.film!.affiche} alt="" loading="lazy" className="size-full object-contain" />
              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2 py-0.5 text-[11px] font-medium text-white">
                <Play className="size-3 fill-current" />
                {projet.film!.duree.split(",")[0]}
              </span>
            </div>
            <div className="flex items-center gap-2.5 p-3">
              {projet.logo ? (
                <img src={projet.logo} alt="" className="size-9 shrink-0 rounded-lg border border-ligne object-cover" />
              ) : (
                <span className="size-9 shrink-0 rounded-lg" style={{ background: projet.couleur }} />
              )}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-encre">{projet.titre}</h3>
                <BadgeStatut statut={projet.statut} className="mt-0.5" />
              </div>
              <ChevronRight className="size-4 shrink-0 text-encre-3" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Le bilan de la sélection, comme le panneau de la version ordinateur : combien, en ligne, d'images. */
function Bilan({ projets }: { projets: Projet[] }) {
  const enLigne = projets.filter((p) => p.statut === "en-ligne").length;
  const images = projets.reduce((total, p) => total + (p.galerie?.length ?? 0), 0);
  return (
    <div className="grid grid-cols-3 gap-2" data-sonde="bilan">
      {[
        [projets.length, projets.length > 1 ? "projets" : "projet"],
        [enLigne, "en ligne"],
        [images, "images"],
      ].map(([valeur, libelle]) => (
        <div key={libelle} className="carte rounded-xl px-3 py-2">
          <p className="text-lg font-bold tabular-nums text-encre">{valeur}</p>
          <p className="text-[11px] text-encre-3">{libelle}</p>
        </div>
      ))}
    </div>
  );
}

/** Le statut en segments, puis toutes les technologies, les plus fréquentes d'abord. */
function ChoixFiltres({ filtres, poser }: { filtres: Filtres; poser: (cle: string, valeur: string | null) => void }) {
  return (
    <div className="space-y-5">
      <section>
        <Surtitre>Statut</Surtitre>
        <div className="mt-2 grid grid-cols-2 gap-2" data-sonde="choix-statut">
          <BoutonChoix actif={!filtres.statut} onClick={() => poser("statut", null)} libelle="Tous" nombre={compter(PROJETS, filtres, "statut", null)} />
          {ORDRE_STATUTS.map((statut) => (
            <BoutonChoix
              key={statut}
              actif={filtres.statut === statut}
              onClick={() => poser("statut", filtres.statut === statut ? null : statut)}
              libelle={STATUTS[statut].nom}
              nombre={compter(PROJETS, filtres, "statut", statut)}
              pastille={STATUTS[statut].couleur}
              sonde={`statut-${statut}`}
            />
          ))}
        </div>
      </section>
      <section>
        <Surtitre>Technologie</Surtitre>
        <div className="mt-2 flex flex-wrap gap-2" data-sonde="choix-techno">
          {technosFrequentes(PROJETS).map(({ techno }) => {
            const actif = filtres.techno === techno;
            const nombre = compter(PROJETS, filtres, "techno", techno);
            return (
              <button
                key={techno}
                type="button"
                disabled={nombre === 0 && !actif}
                onClick={() => poser("techno", actif ? null : techno)}
                aria-pressed={actif}
                className={cx(
                  "inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition disabled:opacity-35",
                  actif ? "border-encre bg-encre text-surface" : "border-ligne bg-surface text-encre-2",
                )}
              >
                <IconeTechno techno={techno} taille={14} monochrome={actif} />
                {TECHNOS[techno].nom}
                <span className={cx("font-mono text-[10px]", actif ? "text-surface/70" : "text-encre-3")}>{nombre}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function BoutonChoix({ actif, onClick, libelle, nombre, pastille, sonde }: { actif: boolean; onClick: () => void; libelle: string; nombre: number; pastille?: string; sonde?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={nombre === 0 && !actif}
      aria-pressed={actif}
      className={cx(
        "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition disabled:opacity-35",
        actif ? "border-encre bg-encre font-medium text-surface" : "border-ligne bg-surface text-encre-2",
      )}
      data-sonde={sonde}
    >
      {pastille && <span className="size-2 shrink-0 rounded-full" style={{ background: pastille }} />}
      <span className="flex-1">{libelle}</span>
      <span className={cx("font-mono text-xs", actif ? "text-surface/70" : "text-encre-3")}>{nombre}</span>
    </button>
  );
}

/**
 * Une rangée de projet, comme une opération de Banque App : le logo, le nom, une
 * ligne qui dit de quoi il s'agit, l'état en dessous, et à droite ce qu'on peut
 * ouvrir tout de suite (le site, le film).
 */
function LigneProjet({ projet }: { projet: Projet }) {
  const categorie = CATEGORIES[projet.categorie];
  const statut = STATUTS[projet.statut];
  const film = Boolean(projet.film);
  const site = Boolean(projet.demos?.length);
  return (
    <li>
      <Link to={`/mobile/projets/${projet.slug}`} className="flex items-center gap-3 px-3.5 py-3 transition active:bg-surface-2" data-sonde="ligne-projet">
        {projet.logo ? (
          <img src={projet.logo} alt="" className="size-11 shrink-0 rounded-xl border border-ligne object-cover" />
        ) : (
          <span className="grid size-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: projet.couleur }}>
            <categorie.icone className="size-5" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-encre">{projet.titre}</span>
          <span className="block truncate text-[13px] leading-snug text-encre-2">{projet.accroche}</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-encre-3">
            <span className="size-1.5 rounded-full" style={{ background: statut.couleur }} />
            <span style={{ color: statut.couleur }} className="font-medium">
              {statut.nom}
            </span>
            · {projet.annee}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1 text-encre-3">
          {site && <Globe className="size-3.5" aria-label="Site en ligne" />}
          {film && <MonitorPlay className="size-3.5" aria-label="Démonstration filmée" />}
          <ChevronRight className="size-4" />
        </span>
      </Link>
    </li>
  );
}

/**
 * Les filtres de l'adresse, avec les anciennes clés de la version téléphone :
 * `famille` vaut `categorie`, `filtre=en-ligne` vaut `statut=en-ligne`.
 */
function lireFiltresMobile(params: URLSearchParams): Omit<Filtres, "recherche"> {
  const categorie = params.get("categorie") ?? params.get("famille");
  const statut = params.get("statut") ?? (params.get("filtre") === "en-ligne" ? "en-ligne" : null);
  const techno = params.get("techno");
  return {
    categorie: (ORDRE_CATEGORIES as string[]).includes(categorie ?? "") ? (categorie as Categorie) : null,
    statut: (ORDRE_STATUTS as string[]).includes(statut ?? "") ? (statut as Statut) : null,
    techno: techno && techno in TECHNOS ? (techno as Techno) : null,
  };
}
