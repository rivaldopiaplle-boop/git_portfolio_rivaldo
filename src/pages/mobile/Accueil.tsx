import { ArrowUpRight, BookOpen, ChevronRight, Download, FileText, Globe, Layers, Route, Share2, Workflow } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { BadgeStatut } from "../../composants/BadgeStatut";
import { EtatRoute } from "../../composants/Blocs";
import { Logo } from "../../composants/Logo";
import { PROFIL } from "../../contenu/profil";
import { demoPrincipale, PHARES, PROJETS, trouverProjet } from "../../projets";
import type { Projet } from "../../projets/types";
import { useMobile } from "./contexte";
import { BoutonRond, EnTete, Groupe, Liste, Rangee, RangeeDepliable, Surtitre, Tuile, Tuiles } from "./systeme";

/**
 * L'accueil, allégé : quatre étages courts, rien d'ouvert d'office.
 *
 * 1. L'essentiel, seul, en grand : ce que je cherche et pour quand, et trois
 *    chiffres qui mènent chacun quelque part.
 * 2. Une rangée de quatre symboles : les pages de la version ordinateur qui
 *    n'ont pas d'onglet (la chaîne, les compétences, le CV) et les projets en ligne.
 * 3. Par où commencer : trois façons d'évaluer ce travail, avec leur durée.
 * 4. Les projets phares en cartes qui défilent du pouce, et ce qui arrive, qui
 *    se déplie sur place.
 *
 * Les familles de projets ont quitté l'accueil : elles vivent en tête de l'onglet
 * Projets, là où elles filtrent.
 */
export function AccueilMobile() {
  const { aller, partager } = useMobile();
  const navigate = useNavigate();
  const enLigne = PROJETS.filter((p) => p.statut === "en-ligne").length;
  const nombreTechnos = new Set(PROJETS.flatMap((p) => p.stack)).size;
  const demo = trouverProjet("rivdinde")?.demos?.[0];
  const aVenir = PHARES.flatMap((projet) => (projet.feuilleDeRoute ?? []).slice(0, 3).map((etape) => ({ projet, etape })));

  return (
    <>
      <EnTete
        titre={`${PROFIL.prenom} ${PROFIL.nom}`}
        sous={PROFIL.titre}
        actions={
          <>
            <BoutonRond titre="Télécharger le CV" icone={Download} href={PROFIL.cv} telecharger />
            <BoutonRond titre="Partager" icone={Share2} onClick={partager} />
          </>
        }
      />
      <main className="flex-1 space-y-5 px-4 pb-4 pt-1">
        {/* 1. L'essentiel */}
        <section className="sombre relative overflow-hidden rounded-2xl bg-[#0e1119] p-4" data-sonde="essentiel">
          <div className="grille pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative">
            <div className="flex items-center gap-3">
              <Logo taille={36} />
              <p className="text-[11px] font-semibold uppercase tracking-wider text-encre-3">Recherche</p>
            </div>
            <p className="mt-3 text-[22px] font-bold leading-tight tracking-tight text-encre">{PROFIL.recherche}</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-vert">
              <span className="size-1.5 animate-pulsation rounded-full bg-vert text-vert/40" />
              {PROFIL.disponibilite}
            </p>
            <div className="mt-4 grid grid-cols-3 divide-x divide-ligne border-t border-ligne pt-3">
              <Chiffre valeur={PROJETS.length} libelle="projets" onClick={() => aller("projets")} />
              <Chiffre valeur={enLigne} libelle="en ligne" onClick={() => aller("projets", { statut: "en-ligne" })} />
              <Chiffre valeur={nombreTechnos} libelle="technologies" onClick={() => aller("parcours", { vue: "competences" })} />
            </div>
          </div>
        </section>

        {/* 2. Les raccourcis */}
        <Tuiles>
          <Tuile icone={Globe} libelle="En ligne" compte={enLigne} onClick={() => aller("projets", { statut: "en-ligne" })} sonde="tuile-en-ligne" />
          <Tuile icone={Workflow} libelle="Chaîne CI/CD" onClick={() => navigate("/mobile/chaine")} sonde="tuile-chaine" />
          <Tuile icone={Layers} libelle="Compétences" onClick={() => aller("parcours", { vue: "competences" })} />
          <Tuile icone={FileText} libelle="CV" href={PROFIL.cv} telecharger />
        </Tuiles>

        {/* 3. Par où commencer */}
        <Groupe titre="Par où commencer" sonde="commencer">
          <Rangee icone={<Workflow className="size-4" />} teinte="#0c9467" titre="Voir une chaîne CI/CD s'exécuter" sous="Les workflows réels, étage par étage" valeur={<Duree texte="1 min" />} cible={{ vers: "/mobile/chaine" }} />
          {demo && <Rangee icone={<Globe className="size-4" />} teinte="#0a7fb0" titre="Ouvrir une plateforme en ligne" sous="Sans créer de compte : identifiants fournis" valeur={<Duree texte="2 min" />} cible={{ href: demo.url, externe: true }} />}
          <Rangee icone={<BookOpen className="size-4" />} teinte="#6d5bd0" titre="Lire une étude de cas" sous="Banque App : le problème, les choix, la suite" valeur={<Duree texte="5 min" />} cible={{ vers: "/mobile/projets/banque" }} />
        </Groupe>

        {/* 4. Les projets phares, puis ce qui arrive */}
        <section>
          <div className="mb-2 flex items-end justify-between px-1">
            <Surtitre>Projets phares</Surtitre>
            <button type="button" onClick={() => aller("projets")} className="text-xs font-medium text-vert">
              Tous les projets
            </button>
          </div>
          <div className="bords-fondus -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1" data-sonde="phares">
            {PHARES.map((projet) => (
              <CartePhare key={projet.slug} projet={projet} />
            ))}
          </div>
        </section>

        {aVenir.length > 0 && (
          <Liste>
            <RangeeDepliable icone={<Route className="size-4" />} teinte="#6d5bd0" titre="Ce qui arrive" sous="Les feuilles de route des projets phares" valeur={<span className="text-xs font-medium text-encre-3">{aVenir.length}</span>} sonde="ce-qui-arrive">
              <ul className="divide-y divide-ligne overflow-hidden rounded-xl bg-surface-2" data-sonde="a-venir">
                {aVenir.map(({ projet, etape }) => (
                  <li key={projet.slug + etape.titre}>
                    <Link to={`/mobile/projets/${projet.slug}#route`} className="flex items-center gap-3 px-3 py-2.5 transition active:bg-surface-3" data-sonde="etape-a-venir">
                      {projet.logo ? <img src={projet.logo} alt="" className="size-8 shrink-0 rounded-lg object-cover" /> : <span className="size-8 shrink-0 rounded-lg" style={{ background: projet.couleur }} />}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-medium leading-snug text-encre">{etape.titre}</span>
                        <span className="block text-xs text-encre-3">{projet.titre}</span>
                      </span>
                      <EtatRoute etat={etape.etat} />
                      <ChevronRight className="size-4 shrink-0 text-encre-3" />
                    </Link>
                  </li>
                ))}
              </ul>
            </RangeeDepliable>
          </Liste>
        )}
      </main>
    </>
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

function Duree({ texte }: { texte: string }) {
  return <span className="rounded-full bg-surface-3 px-2 py-0.5 font-mono text-[10.5px] font-medium text-encre-2">{texte}</span>;
}

/** Une carte phare, étroite, qui défile : le nom, l'état, la phrase, et les deux gestes. */
function CartePhare({ projet }: { projet: Projet }) {
  const demo = demoPrincipale(projet, true);
  return (
    <article className="carte flex w-[82%] shrink-0 snap-start flex-col rounded-2xl p-3.5" data-sonde="carte-phare">
      <div className="flex items-center gap-3">
        {projet.logo ? <img src={projet.logo} alt="" className="size-10 rounded-xl border border-ligne object-cover" /> : <span className="size-10 rounded-xl" style={{ background: projet.couleur }} />}
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-encre">{projet.titre}</h3>
          <BadgeStatut statut={projet.statut} className="mt-0.5" />
        </div>
      </div>
      <p className="mt-2.5 line-clamp-3 flex-1 text-[13px] leading-relaxed text-encre-2">{projet.accroche}</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {demo ? (
          <a href={demo.url} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-vert px-2 py-2.5 text-[13px] font-semibold text-white">
            Voir en ligne <ArrowUpRight className="size-3.5 shrink-0" />
          </a>
        ) : (
          <span />
        )}
        <Link to={`/mobile/projets/${projet.slug}`} className="flex items-center justify-center gap-1.5 rounded-xl border border-ligne-forte bg-surface px-3 py-2.5 text-sm font-medium text-encre">
          La fiche
        </Link>
      </div>
    </article>
  );
}
