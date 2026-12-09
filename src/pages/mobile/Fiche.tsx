import {
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  Code,
  Globe,
  Images,
  Lightbulb,
  Lock,
  Monitor,
  MonitorPlay,
  Route,
  Share2,
  ShieldCheck,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { BadgeEvolution, BadgeStatut } from "../../composants/BadgeStatut";
import { EtatRoute } from "../../composants/Blocs";
import { IconeTechno, PastilleTechno } from "../../composants/IconeTechno";
import { Lecteur } from "../../composants/Lecteur";
import { Pipeline } from "../../composants/Pipeline";
import { CouvertureProjet, ImageCadree } from "../../composants/VisuelProjet";
import { Visionneuse } from "../../composants/Visionneuse";
import { useTitre } from "../../outils";
import { demoPrincipale, trouverProjet } from "../../projets";
import { CATEGORIES } from "../../projets/categories";
import { BoutonRond, EnTete, Liste, Rangee, Repli } from "./systeme";

/**
 * La fiche d'un projet, dans la version téléphone elle-même : un écran de plus
 * dans la pile, avec son retour, au lieu de la page faite pour un ordinateur.
 *
 * En haut, ce qu'on vient faire : voir le projet tourner ou lire son code. Puis
 * les chiffres, la galerie qui défile du pouce, et chaque partie de l'étude
 * derrière un repli ; seule « Le projet » est ouverte d'office.
 */
export function FicheMobile({ slug, retour, partager }: { slug: string; retour: () => void; partager: () => void }) {
  const projet = trouverProjet(slug);
  const [image, setImage] = useState<number | null>(null);
  useTitre(projet ? `${projet.titre} | Rivaldo Piaplle` : "Projet introuvable | Rivaldo Piaplle");
  // Entre accolades : dans Chrome récent, scrollTo rend une promesse, que React prendrait pour un nettoyage.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const enTete = (titre: string, sous?: string) => (
    <EnTete
      titre={titre}
      sous={sous}
      gauche={
        <button type="button" onClick={retour} aria-label="Retour" data-sonde="retour" className="grid size-9 shrink-0 place-items-center rounded-xl border border-ligne bg-surface text-encre-2 active:opacity-60">
          <ChevronLeft className="size-5" />
        </button>
      }
      actions={<BoutonRond titre="Partager" icone={Share2} onClick={partager} />}
    />
  );

  if (!projet) {
    return (
      <>
        {enTete("Projet introuvable")}
        <p className="carte mx-4 rounded-2xl p-6 text-center text-sm text-encre-3">Ce projet n'existe pas, ou plus.</p>
      </>
    );
  }

  const categorie = CATEGORIES[projet.categorie];
  const demo = demoPrincipale(projet, true);
  const depotPublic = projet.depots.find((d) => d.visibilite === "public" && d.url);
  const films = projet.film ? [projet.film, ...(projet.films ?? [])] : [];
  const autresDemos = (projet.demos ?? []).filter((d) => d !== demo);

  return (
    <>
      {enTete(projet.titre, `${categorie.court} · ${projet.annee}`)}
      <main className="flex-1 space-y-4 px-4 pb-4 pt-1" data-sonde="fiche-mobile">
        <CouvertureProjet projet={projet} className="!aspect-[16/10]" />

        <section>
          <div className="flex flex-wrap items-center gap-1.5">
            <BadgeStatut statut={projet.statut} />
            {projet.feuilleDeRoute && <BadgeEvolution />}
            {projet.equipe && (
              <span className="inline-flex items-center gap-1 rounded-full border border-ligne bg-surface-2 px-2 py-0.5 text-[11px] text-encre-2">
                <Users className="size-3" /> {projet.equipe}
              </span>
            )}
          </div>
          <p className="mt-2 text-xs text-encre-3">{projet.cadre}</p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-encre">{projet.accroche}</p>
        </section>

        {(demo || depotPublic) && (
          <div className="grid grid-cols-2 gap-2" data-sonde="actions-fiche">
            {demo ? (
              <a href={demo.url} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-xl bg-vert px-3 py-3 text-sm font-semibold text-white">
                <Globe className="size-4" /> {demo.support === "mobile" ? "L'application" : "Ouvrir"}
              </a>
            ) : (
              <span />
            )}
            {depotPublic?.url ? (
              <a href={depotPublic.url} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 rounded-xl border border-ligne-forte bg-surface px-3 py-3 text-sm font-medium text-encre">
                <IconeTechno techno="github" monochrome taille={16} /> Code source
              </a>
            ) : (
              <span />
            )}
          </div>
        )}
        {demo?.detail && <p className="-mt-2 px-1 text-xs leading-snug text-encre-3">{demo.detail}</p>}

        {projet.chiffres && (
          <div className="grid grid-cols-2 gap-2" data-sonde="chiffres-fiche">
            {projet.chiffres.slice(0, 4).map((c) => (
              <div key={c.libelle} className="carte rounded-2xl p-3">
                <p className="text-xl font-bold tabular-nums text-encre">
                  {c.valeur.toLocaleString("fr-FR")}
                  {c.suffixe}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-encre-3">{c.libelle}</p>
              </div>
            ))}
          </div>
        )}

        {projet.galerie && projet.galerie.length > 0 && (
          <section data-sonde="galerie-fiche">
            <div className="mb-2 flex items-center gap-2 px-1">
              <Images className="size-4 text-vert" />
              <h2 className="flex-1 text-sm font-semibold text-encre">Galerie</h2>
              <span className="text-xs text-encre-3">{projet.galerie.length} images</span>
            </div>
            <div className="bords-fondus -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1">
              {projet.galerie.map((media, i) => (
                <button key={media.src} type="button" onClick={() => setImage(i)} className="w-[78%] shrink-0 snap-start text-left" aria-label={`Agrandir : ${media.alt}`}>
                  <ImageCadree media={media} couleur={projet.couleur} />
                  {media.legende && <span className="mt-1.5 line-clamp-2 px-1 text-xs text-encre-2">{media.legende}</span>}
                </button>
              ))}
            </div>
          </section>
        )}

        <Repli titre="Le projet" sous="En bref, le problème, la réponse" icone={BookOpen} ouvertParDefaut sonde="repli-projet">
          <p className="text-sm leading-relaxed text-encre-2">{projet.resume}</p>
          {projet.probleme && projet.solution && (
            <div className="mt-3 space-y-2">
              <Encadre titre="Le problème" teinte="#cf3f4f" texte={projet.probleme} />
              <Encadre titre="La réponse" teinte="#0c9467" texte={projet.solution} />
            </div>
          )}
        </Repli>

        {projet.role && (
          <Repli titre="Rôle tenu" sous={projet.equipe ? "Ma part au sein de l'équipe" : "Ce que j'ai fait"} icone={Wrench}>
            <ul className="space-y-1.5">
              {projet.role.map((ligne) => (
                <li key={ligne} className="flex gap-2 text-sm leading-snug text-encre-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-vert" />
                  {ligne}
                </li>
              ))}
            </ul>
          </Repli>
        )}

        {films.length > 0 && (
          <Repli titre="Démonstration filmée" sous={films.map((f) => f.duree).join(", ")} icone={MonitorPlay}>
            <div className="space-y-4">
              {films.map((film) => (
                <Lecteur key={film.src} film={film} />
              ))}
            </div>
          </Repli>
        )}

        {autresDemos.length > 0 && (
          <Repli titre="Autres démonstrations" sous={`${autresDemos.length} à ouvrir`} icone={Globe}>
            <ul className="-mx-3.5 -my-3 divide-y divide-ligne">
              {autresDemos.map((d) => (
                <Rangee key={d.url} titre={d.libelle} sous={d.detail} cible={{ href: d.url, externe: true }} icone={<ArrowUpRight className="size-4" />} />
              ))}
            </ul>
          </Repli>
        )}

        {projet.sections?.map((section) => (
          <Repli key={section.titre} titre={section.titre} icone={Lightbulb}>
            {section.texte && <p className="text-sm leading-relaxed text-encre-2">{section.texte}</p>}
            {section.points && (
              <ul className="mt-2 space-y-1.5">
                {section.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-snug text-encre-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-vert" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </Repli>
        ))}

        <Repli titre="Technologies" sous={`${projet.stack.length} outils`} icone={Code}>
          <div className="flex flex-wrap gap-1.5">
            {projet.stack.map((techno) => (
              <PastilleTechno key={techno} techno={techno} />
            ))}
          </div>
        </Repli>

        {projet.pipeline && (
          <Repli titre="Chaîne CI/CD" sous="Relevée dans le fichier de workflow" icone={Workflow}>
            <div className="sombre -mx-1 overflow-x-auto rounded-xl bg-[#0e1119] p-3">
              <Pipeline etapes={projet.pipeline} couleur={projet.couleur} />
            </div>
          </Repli>
        )}

        {projet.feuilleDeRoute && (
          <Repli titre="Feuille de route" sous="Le projet continue" icone={Route}>
            <ol className="-mx-3.5 -my-3 divide-y divide-ligne">
              {projet.feuilleDeRoute.map((etape, i) => (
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
          </Repli>
        )}

        {projet.lecons && (
          <Repli titre="Leçons" sous={`${projet.lecons.length} retenues`} icone={Lightbulb}>
            <div className="space-y-3">
              {projet.lecons.map((lecon) => (
                <div key={lecon.titre}>
                  <p className="text-sm font-medium text-encre">{lecon.titre}</p>
                  <p className="mt-0.5 text-[13px] leading-snug text-encre-2">{lecon.texte}</p>
                </div>
              ))}
            </div>
          </Repli>
        )}

        <Repli titre="Code et preuves" sous={`${projet.depots.length} dépôt${projet.depots.length > 1 ? "s" : ""}${projet.preuves?.length ? `, ${projet.preuves.length} preuve${projet.preuves.length > 1 ? "s" : ""}` : ""}`} icone={ShieldCheck} sonde="repli-code">
          <ul className="-mx-3.5 -my-3 divide-y divide-ligne">
            {projet.depots.map((depot) =>
              depot.url && depot.visibilite === "public" ? (
                <Rangee key={depot.libelle} icone={<IconeTechno techno="github" monochrome taille={16} />} titre={depot.libelle} sous={depot.detail ?? "Dépôt public sur GitHub"} cible={{ href: depot.url, externe: true }} />
              ) : (
                <Rangee
                  key={depot.libelle}
                  icone={<Lock className="size-4" />}
                  titre={depot.libelle}
                  sous={depot.url ? `${depot.detail ?? "Dépôt privé"} ; accès sur demande` : "Pas encore publié"}
                />
              ),
            )}
            {projet.preuves?.map((preuve) => (
              <Rangee key={preuve.url} icone={<ShieldCheck className="size-4" />} titre={preuve.libelle} sous={preuve.detail} cible={{ href: preuve.url, externe: true }} />
            ))}
          </ul>
        </Repli>

        <Liste>
          <Rangee icone={<Monitor className="size-4" />} titre="La fiche complète" sous="Version ordinateur : extraits de code, toutes les vues" cible={{ vers: `/projets/${projet.slug}` }} />
        </Liste>
        <p className="px-1 text-center text-xs text-encre-3">
          <Link to="/mobile?onglet=projets" className="underline underline-offset-2">
            Tous les projets
          </Link>
        </p>
      </main>

      {projet.galerie && <Visionneuse medias={projet.galerie} index={image} changer={setImage} />}
    </>
  );
}

function Encadre({ titre, texte, teinte }: { titre: string; texte: string; teinte: string }) {
  return (
    <div className="rounded-xl border border-ligne bg-surface-2 p-3" style={{ borderLeft: `3px solid ${teinte}` }}>
      <p className="text-xs font-semibold" style={{ color: teinte }}>
        {titre}
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-encre-2">{texte}</p>
    </div>
  );
}
