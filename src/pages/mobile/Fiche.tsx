import { BookOpen, Check, ChevronLeft, ChevronRight, ChevronUp, Code, Copy, Globe, Lightbulb, Lock, Monitor, MonitorPlay, Route, Share2, ShieldCheck, Users, Workflow } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { BadgeEvolution, BadgeStatut } from "../../composants/BadgeStatut";
import { EtatRoute } from "../../composants/Blocs";
import { IconeTechno } from "../../composants/IconeTechno";
import { Lecteur } from "../../composants/Lecteur";
import { CouvertureProjet } from "../../composants/VisuelProjet";
import { Visionneuse } from "../../composants/Visionneuse";
import { TECHNOS } from "../../contenu/technos";
import { cx, useTitre } from "../../outils";
import { demoPrincipale, PROJETS, trouverProjet } from "../../projets";
import { CATEGORIES, STATUTS } from "../../projets/categories";
import type { Extrait, Projet } from "../../projets/types";
import { copier, useMobile } from "./contexte";
import { BoutonRetour, BoutonRond, CLASSE_COMPACT, Groupe, Liste, MenuAncre, Rangee, Repli, Surtitre, useCouche } from "./systeme";

type Partie = "etude" | "code";

/**
 * La fiche d'un projet, dans la version téléphone : une page poussée, la barre
 * d'onglets toujours visible dessous.
 *
 * - La barre du haut porte le retour, le titre, l'action principale en un mot
 *   (En ligne, Code ou Film) et Partager. C'est là qu'on la cherche, comme le
 *   bouton Code d'un dépôt GitHub ou le lien Source d'une page de projet.
 * - La page se lit de haut en bas, tout sur place : le résumé se déplie, le film
 *   se lance, les images défilent en bande, les leçons et la feuille de route se
 *   déplient.
 * - Ce qui se lit longtemps a sa propre page : l'étude de cas, le code. On y
 *   entre par une rangée, on en revient par la flèche.
 * - En fin de page, le projet précédent et le suivant, comme un article mène au
 *   suivant.
 */
export function FicheMobile({ slug, partie, retour }: { slug: string; partie?: Partie; retour: () => void }) {
  const projet = trouverProjet(slug);
  const { partager } = useMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const nomPartie = partie === "etude" ? "Étude de cas, " : partie === "code" ? "Code, " : "";
  useTitre(projet ? `${nomPartie}${projet.titre} | Rivaldo Piaplle` : "Projet introuvable | Rivaldo Piaplle");

  // Entre accolades : dans Chrome récent, scrollTo rend une promesse, que React prendrait pour un nettoyage.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug, partie]);

  // Une adresse en #ancre (venue de l'accueil, ou d'une ancienne feuille) descend à sa section.
  useEffect(() => {
    if (!location.hash) return;
    const id = window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: "start" }), 160);
    return () => window.clearTimeout(id);
  }, [location.hash, slug]);

  // Les liens de la version précédente ouvraient des feuilles : chacun mène à la page ou à l'endroit qui la remplace.
  useEffect(() => {
    const feuille = params.get("feuille");
    if (!feuille) return;
    const base = `/mobile/projets/${slug}`;
    if (feuille === "code" || feuille.startsWith("extrait-")) navigate(`${base}/code`, { replace: true });
    else if (feuille === "bref" || feuille === "role" || feuille.startsWith("section-")) navigate(`${base}/etude`, { replace: true });
    else if (feuille === "chaine") navigate(`/mobile/chaine?projet=${slug}`, { replace: true });
    else {
      const ancre = ({ film: "film", route: "route", lecons: "lecons", technos: "technos" } as Record<string, string>)[feuille];
      navigate({ pathname: base, hash: ancre ? `#${ancre}` : "" }, { replace: true });
    }
  }, [params, slug, navigate]);

  const partagerRond = <BoutonRond titre="Partager" icone={Share2} onClick={partager} sonde="partager" />;

  if (!projet) {
    return (
      <>
        <EnTeteFiche retour={retour} titre="Projet introuvable" actions={partagerRond} />
        <p className="carte mx-4 rounded-2xl p-6 text-center text-sm text-encre-3">Ce projet n'existe pas, ou plus.</p>
      </>
    );
  }

  if (partie === "etude") return <EtudeMobile projet={projet} retour={retour} actions={partagerRond} />;
  if (partie === "code") return <CodeMobile projet={projet} retour={retour} actions={partagerRond} />;

  return (
    <>
      <EnTeteFiche
        retour={retour}
        titre={projet.titre}
        sous={`${CATEGORIES[projet.categorie].court} · ${projet.annee}`}
        actions={
          <>
            <ActionHaut projet={projet} />
            {partagerRond}
          </>
        }
      />
      <CorpsFiche projet={projet} ancre={location.hash.slice(1)} />
    </>
  );
}

function CorpsFiche({ projet, ancre }: { projet: Projet; ancre: string }) {
  const [image, ouvrirImage, fermerImage] = useCouche("image");
  const [resumeOuvert, setResumeOuvert] = useState(false);
  useEffect(() => setResumeOuvert(false), [projet.slug]);

  const categorie = CATEGORIES[projet.categorie];
  const films = projet.film ? [projet.film, ...(projet.films ?? [])] : [];
  const galerie = projet.galerie ?? [];
  const index = PROJETS.indexOf(projet);
  const precedent = PROJETS[(index - 1 + PROJETS.length) % PROJETS.length]!;
  const suivant = PROJETS[(index + 1) % PROJETS.length]!;
  const indexImage = image !== null && galerie[Number(image)] ? Number(image) : null;
  const extraits = projet.extraits?.length ?? 0;
  const preuves = projet.preuves?.length ?? 0;
  const aUneEtude = Boolean(projet.sections?.length || projet.role || projet.probleme);

  return (
    <main className="flex-1 space-y-6 px-4 pb-4 pt-1" data-sonde="fiche-mobile">
      {/* L'essentiel */}
      <section className="space-y-3">
        {galerie.length > 0 ? (
          <button type="button" onClick={() => ouvrirImage("0")} className="block w-full" aria-label="Agrandir les images">
            <CouvertureProjet projet={projet} className="!aspect-[16/10]" />
          </button>
        ) : (
          <CouvertureProjet projet={projet} className="!aspect-[16/10]" />
        )}
        <div className="flex flex-wrap items-center gap-1.5">
          <BadgeStatut statut={projet.statut} />
          {projet.feuilleDeRoute && <BadgeEvolution />}
          {projet.equipe && (
            <span className="inline-flex items-center gap-1 rounded-full border border-ligne bg-surface-2 px-2 py-0.5 text-[11px] text-encre-2">
              <Users className="size-3" /> {projet.equipe}
            </span>
          )}
        </div>
        <p className="text-[15px] font-medium leading-relaxed text-encre">{projet.accroche}</p>
        <div data-sonde="resume">
          <p className={cx("text-sm leading-relaxed text-encre-2", !resumeOuvert && "line-clamp-4")}>
            <TexteGras texte={projet.resume} />
          </p>
          {resumeOuvert && projet.probleme && projet.solution && (
            <div className="mt-3 space-y-2">
              <Encadre titre="Le problème" teinte="#cf3f4f" texte={projet.probleme} />
              <Encadre titre="La réponse" teinte="#0c9467" texte={projet.solution} />
            </div>
          )}
          <button type="button" onClick={() => setResumeOuvert(!resumeOuvert)} aria-expanded={resumeOuvert} className="mt-1 inline-flex items-center gap-0.5 py-1 text-sm font-medium text-vert" data-sonde="lire-la-suite">
            {resumeOuvert ? (
              <>
                Réduire <ChevronUp className="size-4" />
              </>
            ) : (
              <>
                Lire la suite <ChevronRight className="size-4 rotate-90" />
              </>
            )}
          </button>
        </div>
      </section>

      {projet.chiffres && (
        <div className="grid grid-cols-2 gap-2" data-sonde="chiffres-fiche">
          {projet.chiffres.slice(0, 4).map((c, i) => (
            <div key={c.libelle} className="carte rounded-2xl p-3">
              <p className="text-xl font-bold tabular-nums" style={{ color: i === 0 ? projet.couleur : undefined }}>
                {c.valeur.toLocaleString("fr-FR")}
                {c.suffixe}
              </p>
              <p className="mt-0.5 line-clamp-3 text-[11.5px] leading-snug text-encre-3">{c.libelle}</p>
            </div>
          ))}
        </div>
      )}

      {/* Le film se lance sur place */}
      {films.length > 0 && (
        <section id="film" className="scroll-mt-20" data-sonde="film">
          <EnTeteSection titre="Démonstration filmée" sous={films.map((f) => f.duree).join(", ")} />
          <div className="space-y-5">
            {films.map((film) => (
              <Lecteur key={film.src} film={film} tactile />
            ))}
          </div>
        </section>
      )}

      {/* Les images défilent en bande ; un toucher les agrandit */}
      {galerie.length > 0 && (
        <section id="images" className="scroll-mt-20">
          <EnTeteSection titre="Images" sous={`${galerie.length} capture${galerie.length > 1 ? "s" : ""}, à agrandir d'un toucher`} />
          <div className="bords-fondus -mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1" data-sonde="bande-images">
            {galerie.map((media, i) => (
              <button key={media.src} type="button" onClick={() => ouvrirImage(String(i))} className="shrink-0 snap-start overflow-hidden rounded-xl border border-ligne bg-surface-2" aria-label={`Agrandir : ${media.alt}`} data-sonde="vignette">
                <img src={media.src} alt="" loading="lazy" className={cx("h-44 w-auto object-cover", media.format === "mobile" ? "max-w-[100px]" : "max-w-[280px]")} />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Ce qui se lit longtemps a sa page */}
      <Groupe titre="Aller plus loin" sonde="aller-plus-loin">
        {aUneEtude && (
          <Rangee
            icone={<BookOpen className="size-4" />}
            teinte={projet.couleur}
            titre="L'étude de cas"
            sous={majuscule([projet.role && "le rôle tenu", projet.probleme && "le problème posé", projet.sections?.length && `${projet.sections.length} parties`].filter(Boolean).join(", "))}
            cible={{ vers: `/mobile/projets/${projet.slug}/etude` }}
            sonde="vers-etude"
          />
        )}
        <Rangee
          icone={<Code className="size-4" />}
          teinte={projet.couleur}
          titre="Le code"
          sous={[`${projet.depots.length} dépôt${projet.depots.length > 1 ? "s" : ""}`, extraits && `${extraits} extrait${extraits > 1 ? "s" : ""}`, preuves && `${preuves} preuve${preuves > 1 ? "s" : ""}`].filter(Boolean).join(", ")}
          cible={{ vers: `/mobile/projets/${projet.slug}/code` }}
          sonde="vers-code"
        />
        {projet.pipeline && (
          <Rangee icone={<Workflow className="size-4" />} teinte={projet.couleur} titre="La chaîne CI/CD" sous="Rejouée étage par étage, relevée dans le dépôt" cible={{ vers: `/mobile/chaine?projet=${projet.slug}` }} sonde="vers-chaine" />
        )}
      </Groupe>

      {/* Ce qui se lit en quelques lignes se déplie sur place */}
      {(projet.lecons || projet.feuilleDeRoute) && (
        <div className="space-y-2.5">
          {projet.lecons && (
            <Repli titre="Leçons" sous={`${projet.lecons.length} choses apprises, qui servent ailleurs`} icone={Lightbulb} ancre="lecons" ouvertParDefaut={ancre === "lecons"} sonde="repli-lecons">
              <ul className="space-y-3">
                {projet.lecons.map((lecon) => (
                  <li key={lecon.titre}>
                    <p className="flex items-start gap-2 text-sm font-semibold text-encre">
                      <Lightbulb className="mt-0.5 size-4 shrink-0" style={{ color: projet.couleur }} /> {sansGras(lecon.titre)}
                    </p>
                    <p className="mt-1 pl-6 text-[13px] leading-relaxed text-encre-2">
                      <TexteGras texte={lecon.texte} />
                    </p>
                  </li>
                ))}
              </ul>
            </Repli>
          )}
          {projet.feuilleDeRoute && (
            <Repli titre="Feuille de route" sous={`La suite du projet, ${projet.feuilleDeRoute.length} étapes dans l'ordre`} icone={Route} ancre="route" ouvertParDefaut={ancre === "route"} sonde="repli-route">
              <ol className="space-y-3">
                {projet.feuilleDeRoute.map((etape, i) => (
                  <li key={etape.titre} className="flex items-start gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-3 font-mono text-[11px] text-encre-2">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-encre">{etape.titre}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-encre-3">{etape.detail}</span>
                    </span>
                    <EtatRoute etat={etape.etat} />
                  </li>
                ))}
              </ol>
            </Repli>
          )}
        </div>
      )}

      {/* Les technologies, chacune vers les autres projets qui s'en servent */}
      <section id="technos" className="scroll-mt-20">
        <EnTeteSection titre="Technologies" sous="Toucher l'une d'elles montre les projets qui s'en servent" />
        <div className="flex flex-wrap gap-2" data-sonde="technos-fiche">
          {projet.stack.map((techno) => (
            <Link
              key={techno}
              to={`/mobile?onglet=projets&techno=${techno}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-ligne bg-surface py-1.5 pl-2 pr-3 text-[13px] font-medium text-encre-2 transition active:bg-surface-2"
              data-sonde="techno"
            >
              <IconeTechno techno={techno} taille={15} />
              {TECHNOS[techno].nom}
            </Link>
          ))}
        </div>
      </section>

      <Groupe titre="Informations">
        <Rangee titre="Catégorie" valeur={categorie.court} cible={{ vers: `/mobile?onglet=projets&categorie=${projet.categorie}` }} />
        <Rangee titre="Statut" valeur={<span style={{ color: STATUTS[projet.statut].couleur }}>{STATUTS[projet.statut].nom}</span>} />
        <Rangee titre="Période" valeur={projet.annee} />
        <Rangee titre="Cadre" valeur={<span className="block max-w-[190px] font-medium">{projet.cadre}</span>} />
        {projet.equipe && <Rangee titre="Équipe" valeur={<span className="block max-w-[190px] font-medium">{projet.equipe}</span>} />}
      </Groupe>

      {/* En fin de page, le projet d'avant et celui d'après */}
      <nav className="grid grid-cols-2 gap-2.5" aria-label="Projets voisins" data-sonde="voisins">
        <CarteVoisin projet={precedent} sens="precedent" />
        <CarteVoisin projet={suivant} sens="suivant" />
      </nav>

      <Liste>
        <Rangee icone={<Monitor className="size-4" />} titre="Version ordinateur de la fiche" sous="Les mêmes contenus, sur grand écran" cible={{ vers: `/projets/${projet.slug}` }} />
      </Liste>

      {galerie.length > 0 && <Visionneuse medias={galerie} index={indexImage} changer={(i) => (i === null ? fermerImage() : ouvrirImage(String(i)))} />}
    </main>
  );
}

/** La barre du haut d'une page de projet : le retour, le titre, puis l'action et Partager. */
function EnTeteFiche({ retour, titre, sous, actions }: { retour: () => void; titre: string; sous?: string; actions: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-2 bg-fond/90 px-4 pb-2.5 pt-[calc(12px+env(safe-area-inset-top))] backdrop-blur" data-sonde="barre-du-haut">
      <BoutonRetour onClick={retour} />
      <div className="min-w-0 flex-1 pl-0.5">
        <h1 className="truncate text-[17px] font-bold tracking-tight text-encre">{titre}</h1>
        {sous && <p className="truncate text-xs text-encre-3">{sous}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">{actions}</div>
    </header>
  );
}

/**
 * L'action principale, en un mot, dans la barre du haut : ouvrir le projet s'il
 * tourne en ligne, sinon son code, sinon son film. Un seul lien s'ouvre
 * directement ; plusieurs, ou un lien qui a besoin d'une précision (des
 * identifiants fournis), tombent dans un menu sous le bouton.
 */
function ActionHaut({ projet }: { projet: Projet }) {
  const principale = demoPrincipale(projet, true);
  const demos = principale ? [principale, ...(projet.demos ?? []).filter((d) => d !== principale)] : [];
  if (demos.length === 1 && !demos[0]!.detail) {
    return (
      <a href={demos[0]!.url} target="_blank" rel="noreferrer" className={CLASSE_COMPACT} data-sonde="action-principale">
        <Globe className="size-4" /> En ligne
      </a>
    );
  }
  if (demos.length > 0) {
    return <MenuAncre libelle="En ligne" icone={Globe} sonde="action-principale" choix={demos.map((d) => ({ titre: d.libelle, detail: d.detail, href: d.url, icone: <Globe className="size-4" /> }))} />;
  }
  const publics = projet.depots.filter((d) => d.visibilite === "public" && d.url);
  if (publics.length === 1) {
    return (
      <a href={publics[0]!.url!} target="_blank" rel="noreferrer" className={CLASSE_COMPACT} data-sonde="action-principale">
        <Code className="size-4" /> Code
      </a>
    );
  }
  if (publics.length > 1) {
    return <MenuAncre libelle="Code" icone={Code} sonde="action-principale" choix={publics.map((d) => ({ titre: d.libelle, detail: d.detail ?? "Dépôt public sur GitHub", href: d.url!, icone: <IconeTechno techno="github" monochrome taille={16} /> }))} />;
  }
  if (projet.film) {
    return (
      <button type="button" onClick={() => document.getElementById("film")?.scrollIntoView({ behavior: "smooth", block: "start" })} className={CLASSE_COMPACT} data-sonde="action-principale">
        <MonitorPlay className="size-4" /> Film
      </button>
    );
  }
  return (
    <Link to={`/mobile/projets/${projet.slug}/code`} className={CLASSE_COMPACT} data-sonde="action-principale">
      <Code className="size-4" /> Code
    </Link>
  );
}

/** Le titre d'une section de la fiche, du même dessin que celui d'un groupe de rangées. */
function EnTeteSection({ titre, sous }: { titre: string; sous?: string }) {
  return (
    <div className="mb-2 px-1">
      <Surtitre>{titre}</Surtitre>
      {sous && <p className="mt-0.5 text-xs text-encre-3">{sous}</p>}
    </div>
  );
}

function CarteVoisin({ projet, sens }: { projet: Projet; sens: "precedent" | "suivant" }) {
  const avant = sens === "precedent";
  return (
    <Link to={`/mobile/projets/${projet.slug}`} replace className={cx("carte flex flex-col gap-2 rounded-2xl p-3 transition active:bg-surface-2", !avant && "items-end text-right")} data-sonde={sens}>
      <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-encre-3">
        {avant && <ChevronLeft className="size-3.5" />}
        {avant ? "Projet précédent" : "Projet suivant"}
        {!avant && <ChevronRight className="size-3.5" />}
      </span>
      <span className={cx("flex items-center gap-2", !avant && "flex-row-reverse")}>
        {projet.logo ? <img src={projet.logo} alt="" className="size-8 shrink-0 rounded-lg object-cover" /> : <span className="size-8 shrink-0 rounded-lg" style={{ background: projet.couleur }} />}
        <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-encre">{projet.titre}</span>
      </span>
    </Link>
  );
}

/* ─── Les pages poussées depuis la fiche ───────────────────────────────────── */

/** L'étude de cas, en une page qu'on lit d'une traite, comme sur la version ordinateur. */
function EtudeMobile({ projet, retour, actions }: { projet: Projet; retour: () => void; actions: ReactNode }) {
  return (
    <>
      <EnTeteFiche retour={retour} titre="L'étude de cas" sous={projet.titre} actions={actions} />
      <main className="flex-1 space-y-6 px-4 pb-4 pt-1" data-sonde="etude">
        <section className="space-y-3">
          <Surtitre>En bref</Surtitre>
          <p className="text-[15px] leading-relaxed text-encre-2">
            <TexteGras texte={projet.resume} />
          </p>
          {projet.probleme && projet.solution && (
            <div className="space-y-2">
              <Encadre titre="Le problème" teinte="#cf3f4f" texte={projet.probleme} />
              <Encadre titre="La réponse" teinte="#0c9467" texte={projet.solution} />
            </div>
          )}
        </section>

        {projet.role && (
          <section className="space-y-2.5" data-sonde="role">
            <Surtitre>{projet.equipe ? "Ma part dans l'équipe" : "Rôle tenu"}</Surtitre>
            <ul className="space-y-2">
              {projet.role.map((ligne) => (
                <li key={ligne} className="flex gap-2.5 rounded-xl bg-surface-2 p-3 text-sm leading-relaxed text-encre-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-vert" />
                  <TexteGras texte={ligne} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {projet.sections?.map((section, i) => (
          <section key={section.titre} className="space-y-2" data-sonde="partie">
            <h2 className="flex items-baseline gap-2 text-base font-semibold leading-snug text-encre">
              <span className="font-mono text-xs" style={{ color: projet.couleur }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {sansGras(section.titre)}
            </h2>
            {section.texte && (
              <p className="text-sm leading-relaxed text-encre-2">
                <TexteGras texte={section.texte} />
              </p>
            )}
            {section.points && (
              <ul className="divide-y divide-ligne border-t border-ligne">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-3 py-2.5 text-sm leading-relaxed text-encre-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: projet.couleur }} />
                    <TexteGras texte={point} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <Liste>
          <Rangee icone={<Code className="size-4" />} teinte={projet.couleur} titre="Le code" sous="Les dépôts, des extraits commentés, les preuves" cible={{ vers: `/mobile/projets/${projet.slug}/code` }} sonde="vers-code" />
        </Liste>
      </main>
    </>
  );
}

/** Le code : où il vit, des extraits lus en entier, et ce qui prouve qu'il tourne. */
function CodeMobile({ projet, retour, actions }: { projet: Projet; retour: () => void; actions: ReactNode }) {
  return (
    <>
      <EnTeteFiche retour={retour} titre="Le code" sous={projet.titre} actions={actions} />
      <main className="flex-1 space-y-6 px-4 pb-4 pt-1" data-sonde="code">
        <Groupe titre="Dépôts">
          {projet.depots.map((depot) =>
            depot.url && depot.visibilite === "public" ? (
              <Rangee key={depot.libelle} icone={<IconeTechno techno="github" monochrome taille={16} />} titre={depot.libelle} sous={depot.detail ?? "Dépôt public sur GitHub"} cible={{ href: depot.url, externe: true }} />
            ) : (
              <Rangee key={depot.libelle} icone={<Lock className="size-4" />} titre={depot.libelle} sous={!depot.url ? "Pas encore publié" : depot.detail?.includes("demande") ? depot.detail : `${depot.detail ?? "Dépôt privé"} ; accès sur demande`} />
            ),
          )}
        </Groupe>

        {projet.extraits && projet.extraits.length > 0 && (
          <section className="space-y-3">
            <Surtitre>Extraits, tels quels</Surtitre>
            {projet.extraits.map((e, i) => (
              <BlocExtrait key={e.fichier + i} extrait={e} />
            ))}
          </section>
        )}

        {projet.preuves && projet.preuves.length > 0 && (
          <Groupe titre="Preuves">
            {projet.preuves.map((preuve) => (
              <Rangee key={preuve.url} icone={<ShieldCheck className="size-4" />} teinte="#0c9467" titre={preuve.libelle} sous={preuve.detail} cible={{ href: preuve.url, externe: true }} />
            ))}
          </Groupe>
        )}
      </main>
    </>
  );
}

/** Un extrait, sombre comme un éditeur : son fichier, son bouton de copie, ce qu'il montre. */
function BlocExtrait({ extrait }: { extrait: Extrait }) {
  const { annoncer } = useMobile();
  return (
    <figure className="sombre overflow-hidden rounded-2xl border border-ligne bg-[#0e1119]" data-sonde="extrait">
      <div className="flex items-center gap-2 border-b border-ligne px-3 py-2">
        <span className="min-w-0 flex-1 truncate font-mono text-[11.5px] text-encre-2">{extrait.fichier}</span>
        <span className="shrink-0 rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] uppercase text-encre-3">{extrait.langage}</span>
        <button type="button" onClick={() => copier(extrait.code, annoncer, "Extrait copié")} aria-label={`Copier ${extrait.fichier}`} className="grid size-8 shrink-0 place-items-center rounded-md text-encre-2 active:bg-white/5" data-sonde="copier-extrait">
          <Copy className="size-3.5" />
        </button>
      </div>
      {extrait.commentaire && (
        <figcaption className="border-b border-ligne px-3 py-2 text-[13px] leading-snug text-encre-2">
          <TexteGras texte={extrait.commentaire} />
        </figcaption>
      )}
      <pre className="max-h-[420px] overflow-auto p-3 font-mono text-[11.5px] leading-relaxed text-encre">
        <code>{extrait.code}</code>
      </pre>
    </figure>
  );
}

function Encadre({ titre, texte, teinte }: { titre: string; texte: string; teinte: string }) {
  return (
    <div className="rounded-xl border border-ligne bg-surface-2 p-3" style={{ borderLeft: `3px solid ${teinte}` }}>
      <p className="text-xs font-semibold" style={{ color: teinte }}>
        {titre}
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-encre-2">
        <TexteGras texte={texte} />
      </p>
    </div>
  );
}

const sansGras = (texte: string) => texte.replaceAll("**", "");
const majuscule = (texte: string) => texte.charAt(0).toUpperCase() + texte.slice(1);

/** Les fiches marquent l'important entre doubles astérisques : on le met en gras plutôt que d'afficher les signes. */
function TexteGras({ texte }: { texte: string }) {
  const morceaux = texte.split(/\*\*(.+?)\*\*/g);
  return (
    <span>
      {morceaux.map((m, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-encre">
            {m}
          </strong>
        ) : (
          m
        ),
      )}
    </span>
  );
}
