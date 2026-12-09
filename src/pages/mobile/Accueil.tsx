import { ArrowUpRight, ChevronRight, FileText, GraduationCap, Layers, Monitor, MousePointerClick, Star } from "lucide-react";
import { Link } from "react-router";
import { BadgeStatut } from "../../composants/BadgeStatut";
import { IconeTechno } from "../../composants/IconeTechno";
import { Logo } from "../../composants/Logo";
import { FORMATION } from "../../contenu/parcours";
import { PROFIL } from "../../contenu/profil";
import { demoPrincipale, PHARES, PROJETS } from "../../projets";
import { CATEGORIES, ORDRE_CATEGORIES } from "../../projets/categories";
import type { Projet } from "../../projets/types";
import type { IdOnglet } from "../Mobile";
import { Liste, Rangee, Repli, Tuile, Tuiles } from "./systeme";

/**
 * L'accueil, en trois strates, et c'est l'ordre qui compte (comme l'accueil de Banque App) :
 *
 * 1. **L'essentiel**, seul, en grand : ce que je cherche et pour quand. C'est ce
 *    qu'un recruteur vient vérifier, rien ne passe au-dessus.
 * 2. **Les raccourcis**, en symboles : huit entrées dans la hauteur de trois liens.
 * 3. **Le reste replié** : les projets phares, ouverts d'office, chacun à un toucher.
 */
export function AccueilMobile({ aller }: { aller: (id: IdOnglet, extra?: Record<string, string>) => void }) {
  const enLigne = PROJETS.filter((p) => p.statut === "en-ligne").length;

  return (
    <div className="space-y-4 pb-4">
      {/* 1. L'essentiel */}
      <section className="sombre carte relative overflow-hidden rounded-2xl p-4" data-sonde="essentiel">
        <div className="grille pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <Logo taille={40} />
            <p className="min-w-0 flex-1 text-xs text-encre-3">Ce que je cherche</p>
          </div>
          <p className="mt-3 text-[22px] font-bold leading-tight tracking-tight text-encre">{PROFIL.recherche}</p>
          <p className="mt-1 flex items-center gap-2 text-sm text-vert">
            <span className="size-1.5 animate-pulsation rounded-full bg-vert text-vert/40" />
            {PROFIL.disponibilite}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-surface-3 px-2.5 py-1 text-[11px] font-medium text-encre-2">
              {PROFIL.niveau}, {PROFIL.ecole}
            </span>
            <span className="rounded-full bg-surface-3 px-2.5 py-1 text-[11px] font-medium text-encre-2">{PROFIL.ville}</span>
          </div>
          <div className="mt-4 grid grid-cols-3 divide-x divide-ligne border-t border-ligne pt-3">
            <Chiffre valeur={PROJETS.length} libelle="projets" onClick={() => aller("projets")} />
            <Chiffre valeur={enLigne} libelle="à essayer" onClick={() => aller("projets", { filtre: "en-ligne" })} />
            <Chiffre valeur={FORMATION.length} libelle="diplômes" onClick={() => aller("parcours")} />
          </div>
        </div>
      </section>

      {/* 2. Les raccourcis */}
      <Tuiles>
        {ORDRE_CATEGORIES.map((id) => (
          <Tuile
            key={id}
            icone={CATEGORIES[id].icone}
            libelle={CATEGORIES[id].court}
            compte={PROJETS.filter((p) => p.categorie === id).length}
            onClick={() => aller("projets", { famille: id })}
          />
        ))}
        <Tuile icone={MousePointerClick} libelle="À essayer" compte={enLigne} onClick={() => aller("projets", { filtre: "en-ligne" })} />
        <Tuile icone={GraduationCap} libelle="Parcours" onClick={() => aller("parcours")} />
        <Tuile icone={Layers} libelle="Compétences" onClick={() => aller("parcours", { vue: "competences" })} />
        <Tuile icone={FileText} libelle="CV" href={PROFIL.cv} telecharger />
      </Tuiles>

      {/* 3. Le reste, replié */}
      <Repli titre="Projets phares" sous="À ouvrir directement sur le téléphone" icone={Star} ouvertParDefaut sonde="phares">
        <div className="space-y-3">
          {PHARES.map((projet) => (
            <CartePhare key={projet.slug} projet={projet} />
          ))}
        </div>
      </Repli>

      <Liste>
        <Rangee icone={<Monitor className="size-4" />} titre="Version ordinateur" sous="Chaîne CI/CD rejouée, compétences, études de cas" cible={{ vers: "/" }} />
      </Liste>
    </div>
  );
}

function Chiffre({ valeur, libelle, onClick }: { valeur: number; libelle: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="px-2 text-left first:pl-0 active:opacity-60">
      <span className="block text-xl font-bold tabular-nums text-encre">{valeur}</span>
      <span className="block text-[11px] text-encre-3">{libelle}</span>
    </button>
  );
}

function CartePhare({ projet }: { projet: Projet }) {
  const demo = demoPrincipale(projet, true);
  return (
    <article className="rounded-xl border border-ligne bg-surface-2 p-3">
      <div className="flex items-center gap-3">
        {projet.logo ? (
          <img src={projet.logo} alt="" className="size-10 rounded-xl border border-ligne object-cover" />
        ) : (
          <span className="size-10 rounded-xl" style={{ background: projet.couleur }} />
        )}
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-encre">{projet.titre}</h3>
          <BadgeStatut statut={projet.statut} className="mt-0.5" />
        </div>
      </div>
      <p className="mt-2.5 text-[13px] leading-relaxed text-encre-2">{projet.accroche}</p>
      <div className="mt-2.5 flex items-center gap-2.5">
        {projet.stack.slice(0, 7).map((techno) => (
          <IconeTechno key={techno} techno={techno} taille={15} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {demo ? (
          <a href={demo.url} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-xl bg-encre px-3 py-2.5 text-sm font-medium text-surface">
            {demo.support === "mobile" ? "L'application" : "Ouvrir"} <ArrowUpRight className="size-4" />
          </a>
        ) : (
          <span />
        )}
        <Link to={`/mobile/projets/${projet.slug}`} className="flex items-center justify-center gap-1.5 rounded-xl border border-ligne-forte bg-surface px-3 py-2.5 text-sm font-medium text-encre">
          La fiche <ChevronRight className="size-4" />
        </Link>
      </div>
      {demo?.detail && <p className="mt-2 text-xs leading-snug text-encre-3">{demo.detail}</p>}
    </article>
  );
}
