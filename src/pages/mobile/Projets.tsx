import { ChevronRight, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { BadgeStatut } from "../../composants/BadgeStatut";
import { TECHNOS } from "../../contenu/technos";
import { cx } from "../../outils";
import { PROJETS } from "../../projets";
import { CATEGORIES, ORDRE_CATEGORIES } from "../../projets/categories";
import type { Categorie, Projet } from "../../projets/types";

/**
 * Les projets : chercher, filtrer, toucher. La famille, le filtre « à essayer » et
 * la recherche vivent dans l'adresse : le retour depuis une fiche retrouve la liste
 * telle qu'on l'avait laissée.
 */
export function ProjetsMobile() {
  const [params, setParams] = useSearchParams();
  const famille = (ORDRE_CATEGORIES as readonly string[]).includes(params.get("famille") ?? "") ? (params.get("famille") as Categorie) : null;
  const essayer = params.get("filtre") === "en-ligne";
  // Le champ garde son propre texte : lu dans l'adresse, il perdait des lettres à la frappe rapide,
  // l'adresse se mettant à jour une frappe trop tard. L'adresse le reçoit ensuite, pour le retour.
  const [texte, setTexte] = useState(() => params.get("q") ?? "");

  const changer = (cle: string, valeur: string | null) => {
    const suite = new URLSearchParams(params);
    if (valeur) suite.set(cle, valeur);
    else suite.delete(cle);
    setParams(suite, { replace: true });
  };

  const liste = useMemo(() => {
    const cherche = normal(texte);
    return PROJETS.filter(
      (p) =>
        (!famille || p.categorie === famille) &&
        (!essayer || p.statut === "en-ligne") &&
        (!cherche || normal([p.titre, p.accroche, ...p.stack.map((t) => TECHNOS[t].nom)].join(" ")).includes(cherche)),
    );
  }, [famille, essayer, texte]);

  return (
    <div className="space-y-3 pb-4" data-sonde="projets">
      <label className="flex items-center gap-2 rounded-xl border border-ligne bg-surface px-3 py-2.5 focus-within:border-vert">
        <Search className="size-4 shrink-0 text-encre-3" />
        <input
          value={texte}
          onChange={(e) => {
            setTexte(e.target.value);
            changer("q", e.target.value || null);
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
              changer("q", null);
            }}
            aria-label="Effacer"
            className="text-encre-3"
          >
            <X className="size-4" />
          </button>
        )}
      </label>

      <div className="bords-fondus -mx-4 flex gap-2 overflow-x-auto px-4 pb-1" data-sonde="familles">
        <Puce actif={!famille} onClick={() => changer("famille", null)} libelle={`Tous · ${PROJETS.length}`} />
        {ORDRE_CATEGORIES.map((id) => (
          <Puce key={id} actif={famille === id} onClick={() => changer("famille", id)} libelle={`${CATEGORIES[id].court} · ${PROJETS.filter((p) => p.categorie === id).length}`} />
        ))}
      </div>

      <div className="flex items-center justify-between px-1">
        <p className="text-xs text-encre-3">
          {liste.length} projet{liste.length > 1 ? "s" : ""}
        </p>
        <button
          type="button"
          onClick={() => changer("filtre", essayer ? null : "en-ligne")}
          aria-pressed={essayer}
          className={cx("rounded-full border px-2.5 py-1 text-xs font-medium transition", essayer ? "border-vert bg-vert/10 text-vert" : "border-ligne bg-surface text-encre-2")}
        >
          À essayer en ligne
        </button>
      </div>

      {liste.length === 0 ? (
        <p className="carte rounded-2xl p-6 text-center text-sm text-encre-3">Aucun projet ne correspond.</p>
      ) : (
        <ul className="carte divide-y divide-ligne overflow-hidden rounded-2xl">
          {liste.map((projet) => (
            <LigneProjet key={projet.slug} projet={projet} />
          ))}
        </ul>
      )}
    </div>
  );
}

function LigneProjet({ projet }: { projet: Projet }) {
  const categorie = CATEGORIES[projet.categorie];
  return (
    <li>
      <Link to={`/mobile/projets/${projet.slug}`} className="flex items-start gap-3 px-3.5 py-3 transition active:bg-surface-2" data-sonde="ligne-projet">
        {projet.logo ? (
          <img src={projet.logo} alt="" className="size-10 shrink-0 rounded-xl border border-ligne object-cover" />
        ) : (
          <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: projet.couleur }}>
            <categorie.icone className="size-[18px]" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-semibold text-encre">{projet.titre}</span>
            <BadgeStatut statut={projet.statut} className="shrink-0" />
          </span>
          <span className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-encre-2">{projet.accroche}</span>
          <span className="mt-1 block text-[11px] text-encre-3">
            {categorie.court} · {projet.annee}
          </span>
        </span>
        <ChevronRight className="mt-3 size-4 shrink-0 text-encre-3" />
      </Link>
    </li>
  );
}

function Puce({ actif, onClick, libelle }: { actif: boolean; onClick: () => void; libelle: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={actif}
      className={cx("shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition", actif ? "border-encre bg-encre text-surface" : "border-ligne bg-surface text-encre-2")}
    >
      {libelle}
    </button>
  );
}

const normal = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
