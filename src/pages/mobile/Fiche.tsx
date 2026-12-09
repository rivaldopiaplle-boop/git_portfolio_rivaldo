import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code,
  Copy,
  FileCode,
  Globe,
  Images,
  Layers,
  Lightbulb,
  Lock,
  Monitor,
  MonitorPlay,
  Route,
  Send,
  Share2,
  ShieldCheck,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { Link } from "react-router";
import { BadgeEvolution, BadgeStatut } from "../../composants/BadgeStatut";
import { EtatRoute } from "../../composants/Blocs";
import { IconeTechno } from "../../composants/IconeTechno";
import { Lecteur } from "../../composants/Lecteur";
import { Pipeline } from "../../composants/Pipeline";
import { CouvertureProjet } from "../../composants/VisuelProjet";
import { Visionneuse } from "../../composants/Visionneuse";
import { TECHNOS } from "../../contenu/technos";
import { cx, useTitre } from "../../outils";
import { demoPrincipale, PROJETS, trouverProjet } from "../../projets";
import { CATEGORIES, STATUTS } from "../../projets/categories";
import type { Extrait, Projet } from "../../projets/types";
import { copier, useMobile } from "./contexte";
import { BarreAction, BoutonRetour, BoutonRond, CLASSE_PRINCIPAL, Feuille, Groupe, Liste, Rangee, Surtitre, Tuile, Tuiles, useCouche } from "./systeme";

/**
 * La fiche d'un projet, dans la version téléphone : un écran empilé, avec son
 * retour, comme le détail d'une carte dans Banque App.
 *
 * - En haut, l'essentiel visible : le visuel, l'état, la phrase qui dit le projet,
 *   le résumé, les chiffres.
 * - Puis une rangée de symboles : chaque onglet de la version ordinateur
 *   (démonstration, galerie, chaîne, code, feuille de route, leçons, technologies)
 *   tient derrière le sien et monte en feuille.
 * - L'étude se lit en rangées, chacune ouvrant sa partie ; les informations se
 *   lisent comme des soldes, la valeur à droite.
 * - En bas, à portée de pouce, l'action principale entre le projet précédent et le
 *   suivant.
 *
 * Deux crans au plus : un extrait de code s'ouvre depuis la feuille du code.
 */
export function FicheMobile({ slug, retour }: { slug: string; retour: () => void }) {
  const projet = trouverProjet(slug);
  const { partager, joindre } = useMobile();
  const [couche, ouvrir, fermer] = useCouche();
  const [image, ouvrirImage, fermerImage] = useCouche("image");
  useTitre(projet ? `${projet.titre} | Rivaldo Piaplle` : "Projet introuvable | Rivaldo Piaplle");
  // Entre accolades : dans Chrome récent, scrollTo rend une promesse, que React prendrait pour un nettoyage.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const actions = (
    <>
      <BoutonRond titre="Me joindre" icone={Send} onClick={() => joindre()} />
      <BoutonRond titre="Partager" icone={Share2} onClick={partager} />
    </>
  );

  if (!projet) {
    return (
      <>
        <EnTeteFiche retour={retour} titre="Projet introuvable" actions={actions} />
        <p className="carte mx-4 rounded-2xl p-6 text-center text-sm text-encre-3">Ce projet n'existe pas, ou plus.</p>
      </>
    );
  }

  const categorie = CATEGORIES[projet.categorie];
  const demo = demoPrincipale(projet, true);
  const films = projet.film ? [projet.film, ...(projet.films ?? [])] : [];
  const galerie = projet.galerie ?? [];
  const index = PROJETS.indexOf(projet);
  const precedent = PROJETS[(index - 1 + PROJETS.length) % PROJETS.length]!;
  const suivant = PROJETS[(index + 1) % PROJETS.length]!;
  const nbCode = projet.depots.length + (projet.extraits?.length ?? 0) + (projet.preuves?.length ?? 0);
  const indexImage = image !== null && galerie[Number(image)] ? Number(image) : null;
  const extrait = couche?.startsWith("extrait-") ? projet.extraits?.[Number(couche.slice(8))] : undefined;
  const section = couche?.startsWith("section-") ? projet.sections?.[Number(couche.slice(8))] : undefined;

  return (
    <>
      <EnTeteFiche retour={retour} titre={projet.titre} sous={`${categorie.court} · ${projet.annee}`} actions={actions} />
      <main className="flex-1 space-y-5 px-4 pb-4 pt-1" data-sonde="fiche-mobile">
        {/* L'essentiel */}
        <section className="space-y-3">
          {galerie.length > 0 ? (
            <button type="button" onClick={() => ouvrirImage("0")} className="block w-full" aria-label="Voir les images">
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
          <button type="button" onClick={() => ouvrir("bref")} className="block w-full text-left" data-sonde="resume">
            <span className="line-clamp-4 text-sm leading-relaxed text-encre-2">
              <TexteGras texte={projet.resume} />
            </span>
            <span className="mt-1 inline-flex items-center gap-0.5 text-sm font-medium text-vert">
              Lire la suite <ChevronRight className="size-4" />
            </span>
          </button>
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

        {/* Chaque onglet de la version ordinateur, derrière son symbole */}
        <section>
          <Surtitre>À voir</Surtitre>
          <div className="mt-2">
            <Tuiles sonde="raccourcis-fiche">
              {(projet.demos?.length ?? 0) > 0 && <Tuile icone={Globe} libelle="En ligne" compte={projet.demos!.length > 1 ? projet.demos!.length : undefined} onClick={() => ouvrir("en-ligne")} sonde="raccourci-en-ligne" />}
              {films.length > 0 && <Tuile icone={MonitorPlay} libelle="Film" onClick={() => ouvrir("film")} sonde="raccourci-film" />}
              {galerie.length > 0 && <Tuile icone={Images} libelle="Images" compte={galerie.length} onClick={() => ouvrirImage("0")} sonde="raccourci-images" />}
              {projet.pipeline && <Tuile icone={Workflow} libelle="Chaîne CI/CD" onClick={() => ouvrir("chaine")} sonde="raccourci-chaine" />}
              <Tuile icone={Code} libelle="Code" compte={nbCode} onClick={() => ouvrir("code")} sonde="raccourci-code" />
              {projet.feuilleDeRoute && <Tuile icone={Route} libelle="Feuille de route" compte={projet.feuilleDeRoute.length} onClick={() => ouvrir("route")} sonde="raccourci-route" />}
              {projet.lecons && <Tuile icone={Lightbulb} libelle="Leçons" compte={projet.lecons.length} onClick={() => ouvrir("lecons")} sonde="raccourci-lecons" />}
              <Tuile icone={Layers} libelle="Technos" compte={projet.stack.length} onClick={() => ouvrir("technos")} sonde="raccourci-technos" />
            </Tuiles>
          </div>
        </section>

        {/* L'étude, une rangée par partie */}
        <Groupe titre="L'étude" sonde="etude">
          <Rangee icone={<BookOpen className="size-4" />} teinte={projet.couleur} titre="En bref" sous={projet.probleme ? "Le résumé, le problème, la réponse" : "Le résumé"} cible={{ onClick: () => ouvrir("bref") }} />
          {projet.role && <Rangee icone={<Wrench className="size-4" />} teinte={projet.couleur} titre="Rôle tenu" sous={projet.equipe ? "Ma part au sein de l'équipe" : `${projet.role.length} points`} cible={{ onClick: () => ouvrir("role") }} />}
          {projet.sections?.map((s, i) => (
            <Rangee
              key={s.titre}
              icone={<span className="font-mono text-[11px] font-semibold">{String(i + 1).padStart(2, "0")}</span>}
              teinte={projet.couleur}
              titre={sansGras(s.titre)}
              sous={s.points ? `${s.points.length} points` : undefined}
              cible={{ onClick: () => ouvrir(`section-${i}`) }}
              sonde="rangee-section"
            />
          ))}
        </Groupe>

        <Groupe titre="Informations">
          <Rangee titre="Catégorie" valeur={categorie.court} cible={{ vers: `/mobile?onglet=projets&categorie=${projet.categorie}` }} />
          <Rangee titre="Statut" valeur={<span style={{ color: STATUTS[projet.statut].couleur }}>{STATUTS[projet.statut].nom}</span>} />
          <Rangee titre="Période" valeur={projet.annee} />
          <Rangee titre="Cadre" valeur={<span className="block max-w-[190px] font-medium">{projet.cadre}</span>} />
          {projet.equipe && <Rangee titre="Équipe" valeur={<span className="block max-w-[190px] font-medium">{projet.equipe}</span>} />}
        </Groupe>

        <nav className="grid grid-cols-2 gap-2" aria-label="Projets voisins" data-sonde="voisins">
          {[
            { p: precedent, sens: "Précédent", gauche: true },
            { p: suivant, sens: "Suivant", gauche: false },
          ].map(({ p, sens, gauche }) => (
            <Link key={sens} to={`/mobile/projets/${p.slug}`} replace className={cx("carte flex items-center gap-2 rounded-2xl p-3 transition active:bg-surface-2", !gauche && "flex-row-reverse text-right")}>
              {gauche ? <ChevronLeft className="size-4 shrink-0 text-encre-3" /> : <ChevronRight className="size-4 shrink-0 text-encre-3" />}
              <span className="min-w-0">
                <span className="block text-[11px] text-encre-3">{sens}</span>
                <span className="block truncate text-sm font-medium text-encre">{p.titre}</span>
              </span>
            </Link>
          ))}
        </nav>

        <Liste>
          <Rangee icone={<Monitor className="size-4" />} titre="Version ordinateur de la fiche" sous="Les mêmes contenus, sur grand écran" cible={{ vers: `/projets/${projet.slug}` }} />
        </Liste>
      </main>

      {/* L'action principale entre le précédent et le suivant, à portée de pouce */}
      <BarreAction>
        <Link to={`/mobile/projets/${precedent.slug}`} replace aria-label={`Projet précédent : ${precedent.titre}`} className="grid size-12 shrink-0 place-items-center rounded-xl border border-ligne bg-surface text-encre-2 active:bg-surface-2" data-sonde="precedent">
          <ChevronLeft className="size-5" />
        </Link>
        <ActionPrincipale projet={projet} ouvrir={ouvrir} />
        <Link to={`/mobile/projets/${suivant.slug}`} replace aria-label={`Projet suivant : ${suivant.titre}`} className="grid size-12 shrink-0 place-items-center rounded-xl border border-ligne bg-surface text-encre-2 active:bg-surface-2" data-sonde="suivant">
          <ChevronRight className="size-5" />
        </Link>
      </BarreAction>

      {/* Les feuilles : un cran */}
      <Feuille ouverte={couche === "en-ligne"} fermer={() => fermer()} titre="En ligne" sous="À ouvrir sur ce téléphone, sans compte à créer" sonde="feuille-en-ligne">
        <Liste>
          {projet.demos?.map((d) => (
            <Rangee key={d.url} icone={<Globe className="size-4" />} teinte="#0c9467" titre={d.libelle} sous={d.detail} cible={{ href: d.url, externe: true }} />
          ))}
        </Liste>
        {demo?.support === "mobile" && <p className="mt-3 px-1 text-xs leading-snug text-encre-3">Sur téléphone, la version faite pour lui est proposée en premier.</p>}
      </Feuille>

      <Feuille ouverte={couche === "film"} fermer={() => fermer()} titre="Démonstration filmée" sous={films.map((f) => f.duree).join(", ")} sonde="feuille-film">
        <div className="space-y-6">
          {films.map((film) => (
            <Lecteur key={film.src} film={film} tactile />
          ))}
        </div>
      </Feuille>

      <Feuille ouverte={couche === "chaine"} fermer={() => fermer()} titre="Chaîne CI/CD" sous="Relevée dans le fichier de workflow du dépôt" sonde="feuille-chaine">
        {projet.pipeline && (
          <div className="space-y-3">
            <div className="sombre rounded-2xl bg-[#0e1119] p-3">
              <Pipeline etapes={projet.pipeline} couleur={projet.couleur} />
            </div>
            <Liste>
              <Rangee icone={<Workflow className="size-4" />} titre="Toutes les chaînes" sous="Les quatre projets qui en ont une, et comment la lire" cible={{ vers: `/mobile/chaine?projet=${projet.slug}` }} />
            </Liste>
          </div>
        )}
      </Feuille>

      <Feuille ouverte={couche === "code"} fermer={() => fermer()} titre="Code et preuves" sous="Où vit le code, et ce qu'un visiteur peut en ouvrir" sonde="feuille-code">
        <div className="space-y-4">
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
            <Groupe titre="Extraits du code" sonde="liste-extraits">
              {projet.extraits.map((e, i) => (
                <Rangee
                  key={e.fichier + i}
                  icone={<FileCode className="size-4" />}
                  titre={<span className="block truncate font-mono text-[13px]">{e.fichier}</span>}
                  sous={e.commentaire ? <span className="line-clamp-2">{sansGras(e.commentaire)}</span> : e.langage}
                  cible={{ onClick: () => ouvrir(`extrait-${i}`, { empiler: true }) }}
                  sonde="rangee-extrait"
                />
              ))}
            </Groupe>
          )}
          {projet.preuves && projet.preuves.length > 0 && (
            <Groupe titre="Preuves">
              {projet.preuves.map((preuve) => (
                <Rangee key={preuve.url} icone={<ShieldCheck className="size-4" />} teinte="#0c9467" titre={preuve.libelle} sous={preuve.detail} cible={{ href: preuve.url, externe: true }} />
              ))}
            </Groupe>
          )}
        </div>
      </Feuille>

      {/* Le second cran : un extrait, depuis la feuille du code */}
      <Feuille ouverte={Boolean(extrait)} fermer={() => fermer({ tout: true })} retour={() => fermer()} titre={extrait?.fichier ?? ""} sous={extrait ? `Tiré tel quel du code source, ${extrait.langage}` : undefined} sonde="feuille-extrait">
        {extrait && <BlocExtrait extrait={extrait} />}
      </Feuille>

      <Feuille ouverte={couche === "route"} fermer={() => fermer()} titre="Feuille de route" sous="Le projet continue : la suite, dans l'ordre" sonde="feuille-route">
        <ol className="carte divide-y divide-ligne overflow-hidden rounded-2xl">
          {projet.feuilleDeRoute?.map((etape, i) => (
            <li key={etape.titre} className="flex items-start gap-3 px-3.5 py-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-3 font-mono text-[11px] text-encre-2">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-encre">{etape.titre}</span>
                <span className="mt-0.5 block text-xs leading-snug text-encre-3">{etape.detail}</span>
              </span>
              <EtatRoute etat={etape.etat} />
            </li>
          ))}
        </ol>
      </Feuille>

      <Feuille ouverte={couche === "lecons"} fermer={() => fermer()} titre="Leçons" sous="Ce que le projet m'a appris, et qui sert ailleurs" sonde="feuille-lecons">
        <div className="space-y-2">
          {projet.lecons?.map((lecon) => (
            <div key={lecon.titre} className="carte rounded-2xl p-3.5">
              <p className="flex items-start gap-2 text-sm font-semibold text-encre">
                <Lightbulb className="mt-0.5 size-4 shrink-0" style={{ color: projet.couleur }} /> {sansGras(lecon.titre)}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-encre-2">
                <TexteGras texte={lecon.texte} />
              </p>
            </div>
          ))}
        </div>
      </Feuille>

      <Feuille ouverte={couche === "technos"} fermer={() => fermer()} titre="Technologies" sous="Toucher l'une d'elles montre les autres projets qui s'en servent" sonde="feuille-technos">
        <Liste>
          {projet.stack.map((techno) => {
            const autres = PROJETS.filter((p) => p.stack.includes(techno)).length;
            return (
              <Rangee
                key={techno}
                icone={<IconeTechno techno={techno} taille={18} />}
                titre={TECHNOS[techno].nom}
                sous={`${autres} projet${autres > 1 ? "s" : ""}`}
                cible={{ vers: `/mobile?onglet=projets&techno=${techno}` }}
                sonde="rangee-techno"
              />
            );
          })}
        </Liste>
      </Feuille>

      <Feuille ouverte={couche === "bref"} fermer={() => fermer()} titre="En bref" sous={projet.cadre} sonde="feuille-bref">
        <p className="text-sm leading-relaxed text-encre-2">
          <TexteGras texte={projet.resume} />
        </p>
        {projet.probleme && projet.solution && (
          <div className="mt-3 space-y-2">
            <Encadre titre="Le problème" teinte="#cf3f4f" texte={projet.probleme} />
            <Encadre titre="La réponse" teinte="#0c9467" texte={projet.solution} />
          </div>
        )}
      </Feuille>

      <Feuille ouverte={couche === "role"} fermer={() => fermer()} titre="Rôle tenu" sous={projet.equipe ? "La part conduite personnellement au sein de l'équipe" : undefined} sonde="feuille-role">
        <ul className="space-y-2">
          {projet.role?.map((ligne) => (
            <li key={ligne} className="flex gap-2.5 rounded-xl bg-surface-2 p-3 text-sm leading-relaxed text-encre-2">
              <Check className="mt-0.5 size-4 shrink-0 text-vert" />
              <TexteGras texte={ligne} />
            </li>
          ))}
        </ul>
      </Feuille>

      <Feuille ouverte={Boolean(section)} fermer={() => fermer()} titre={sansGras(section?.titre ?? "")} sonde="feuille-section">
        {section && (
          <>
            {section.texte && (
              <p className="text-sm leading-relaxed text-encre-2">
                <TexteGras texte={section.texte} />
              </p>
            )}
            {section.points && (
              <ul className="mt-3 divide-y divide-ligne border-t border-ligne">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-3 py-2.5 text-sm leading-relaxed text-encre-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: projet.couleur }} />
                    <TexteGras texte={point} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </Feuille>

      {galerie.length > 0 && <Visionneuse medias={galerie} index={indexImage} changer={(i) => (i === null ? fermerImage() : ouvrirImage(String(i)))} />}
    </>
  );
}

function EnTeteFiche({ retour, titre, sous, actions }: { retour: () => void; titre: string; sous?: string; actions: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-2.5 bg-fond/90 px-4 pb-2.5 pt-[calc(12px+env(safe-area-inset-top))] backdrop-blur">
      <BoutonRetour onClick={retour} />
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-[18px] font-bold tracking-tight text-encre">{titre}</h1>
        {sous && <p className="truncate text-xs text-encre-3">{sous}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">{actions}</div>
    </header>
  );
}

/**
 * Le bouton du milieu dit ce qu'on vient faire : ouvrir le projet s'il tourne en
 * ligne, sinon lire son code, sinon regarder son film.
 */
function ActionPrincipale({ projet, ouvrir }: { projet: Projet; ouvrir: (v: string) => void }) {
  const demo = demoPrincipale(projet, true);
  const depotPublic = projet.depots.find((d) => d.visibilite === "public" && d.url);
  if (demo) {
    return (
      <a href={demo.url} target="_blank" rel="noreferrer" className={CLASSE_PRINCIPAL} data-sonde="action-principale">
        <Globe className="size-4" /> {demo.support === "mobile" ? "Ouvrir l'application" : "Voir en ligne"}
      </a>
    );
  }
  if (depotPublic?.url) {
    return (
      <a href={depotPublic.url} target="_blank" rel="noreferrer" className={CLASSE_PRINCIPAL} data-sonde="action-principale">
        <ArrowUpRight className="size-4" /> Code source
      </a>
    );
  }
  if (projet.film) {
    return (
      <button type="button" onClick={() => ouvrir("film")} className={CLASSE_PRINCIPAL} data-sonde="action-principale">
        <MonitorPlay className="size-4" /> Regarder le film
      </button>
    );
  }
  return (
    <button type="button" onClick={() => ouvrir("code")} className={CLASSE_PRINCIPAL} data-sonde="action-principale">
      <Code className="size-4" /> Le code
    </button>
  );
}

/** Un extrait, sombre comme un éditeur, avec son bouton de copie. */
function BlocExtrait({ extrait }: { extrait: Extrait }) {
  const { annoncer } = useMobile();
  return (
    <figure className="sombre overflow-hidden rounded-2xl border border-ligne bg-[#0e1119]" data-sonde="extrait">
      <div className="flex items-center gap-2 border-b border-ligne px-3 py-2">
        <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] uppercase text-encre-3">{extrait.langage}</span>
        <button type="button" onClick={() => copier(extrait.code, annoncer, "Extrait copié")} className="ml-auto inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-encre-2 active:bg-white/5" data-sonde="copier-extrait">
          <Copy className="size-3.5" /> Copier
        </button>
      </div>
      {extrait.commentaire && (
        <figcaption className="border-b border-ligne px-3 py-2 text-[13px] leading-snug text-encre-2">
          <TexteGras texte={extrait.commentaire} />
        </figcaption>
      )}
      <pre className="overflow-x-auto p-3 font-mono text-[11.5px] leading-relaxed text-encre">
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
