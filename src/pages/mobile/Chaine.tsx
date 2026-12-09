import { ArrowRight, CircleHelp, Gauge, Lock, ShieldCheck, Undo2 } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { GENRES, Pipeline } from "../../composants/Pipeline";
import { TerminalVivant } from "../../composants/TerminalVivant";
import { useTitre } from "../../outils";
import { PROJETS } from "../../projets";
import { CATEGORIES } from "../../projets/categories";
import { BarreAction, BoutonRetour, BoutonRond, CLASSE_PRINCIPAL, Feuille, Groupe, Liste, Rangee, Surtitre, Tuile, Tuiles, useCouche } from "./systeme";

const PRINCIPES = [
  { icone: ShieldCheck, titre: "Tester contre du vrai", texte: "PostgreSQL et serveur de courriel réels dans la chaîne : une imitation ne casse jamais comme la production." },
  { icone: Lock, titre: "Rien ne fuit", texte: "L'historique Git entier passé au crible à chaque poussée. La vigilance ne protège pas un secret." },
  { icone: Undo2, titre: "Toujours pouvoir revenir", texte: "Images étiquetées par hash de commit, jamais latest : on sait ce qui tourne, on redéploie la version d'avant." },
  { icone: Gauge, titre: "Refuser de démarrer mal", texte: "Le serveur s'arrête s'il trouve une commodité de développement en production, et nomme le drapeau fautif." },
];

/**
 * La chaîne CI/CD, la page de la version ordinateur en écran empilé : les projets
 * qui en ont une en tuiles à leur logo, la chaîne choisie dessous, rejouée étage
 * par étage, puis ce qu'elle garantit. La légende monte en feuille depuis le
 * bouton rond ; l'action du bas mène à la fiche du projet.
 */
export function ChaineMobile({ retour }: { retour: () => void }) {
  useTitre("Chaîne CI/CD | Rivaldo Piaplle");
  const [params, setParams] = useSearchParams();
  const [couche, ouvrir, fermer] = useCouche();
  const avecChaine = PROJETS.filter((p) => p.pipeline);
  const projet = avecChaine.find((p) => p.slug === params.get("projet")) ?? avecChaine[0];
  if (!projet?.pipeline) return null;

  return (
    <>
      <header className="sticky top-0 z-20 flex items-center gap-2.5 bg-fond/90 px-4 pb-2.5 pt-[calc(12px+env(safe-area-inset-top))] backdrop-blur">
        <BoutonRetour onClick={retour} />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[18px] font-bold tracking-tight text-encre">Chaîne CI/CD</h1>
          <p className="truncate text-xs text-encre-3">Relevée dans les vrais fichiers de workflow</p>
        </div>
        <BoutonRond titre="Lire la chaîne" icone={CircleHelp} onClick={() => ouvrir("legende")} sonde="bouton-legende" />
      </header>

      <main className="flex-1 space-y-5 px-4 pb-4 pt-1" data-sonde="chaine-mobile">
        <Tuiles sonde="choix-chaine">
          {avecChaine.map((p) => (
            <Tuile
              key={p.slug}
              image={p.logo}
              icone={CATEGORIES[p.categorie].icone}
              couleur={p.couleur}
              libelle={p.titre}
              actif={p.slug === projet.slug}
              onClick={() => setParams({ projet: p.slug }, { replace: true, preventScrollReset: true })}
            />
          ))}
        </Tuiles>

        <section className="sombre overflow-hidden rounded-2xl border border-ligne bg-[#0e1119]" data-sonde="chaine-choisie">
          <div className="flex items-center gap-2.5 border-b border-ligne px-3.5 py-3">
            {projet.logo && <img src={projet.logo} alt="" className="size-7 rounded-lg object-cover" />}
            <p className="min-w-0 flex-1 truncate text-sm font-semibold text-encre">{projet.titre}</p>
            <span className="text-[11px] text-encre-3">.github/workflows</span>
          </div>
          <div className="p-3">
            <Pipeline key={projet.slug} etapes={projet.pipeline} couleur={projet.couleur} />
          </div>
        </section>

        <Groupe titre="Ce que la chaîne garantit">
          {PRINCIPES.map(({ icone: Icone, titre, texte }) => (
            <Rangee key={titre} icone={<Icone className="size-4" />} teinte="#0c9467" titre={titre} sous={texte} />
          ))}
        </Groupe>

        <section>
          <Surtitre>Dernière exécution</Surtitre>
          <div className="mt-2">
            <TerminalVivant />
          </div>
        </section>
      </main>

      <BarreAction>
        <Link to={`/mobile/projets/${projet.slug}`} className={CLASSE_PRINCIPAL} data-sonde="action-principale">
          La fiche de {projet.titre} <ArrowRight className="size-4" />
        </Link>
      </BarreAction>

      <Feuille ouverte={couche === "legende"} fermer={() => fermer()} titre="Lire la chaîne" sous="Ce que veut dire chaque étage" sonde="feuille-legende">
        <Liste>
          {Object.values(GENRES).map(({ nom, icone: Icone, explication }) => (
            <Rangee key={nom} icone={<Icone className="size-4" />} titre={nom} sous={explication} />
          ))}
        </Liste>
        <p className="mt-3 rounded-xl bg-surface-2 p-3 text-[13px] leading-relaxed text-encre-2">
          Une étape sans pastille n'a pas encore tourné ; l'étape entourée est en cours ; le vert dit qu'elle est passée.
        </p>
      </Feuille>
    </>
  );
}
