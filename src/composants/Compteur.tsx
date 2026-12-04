import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

interface Props {
  valeur: number;
  suffixe?: string;
  duree?: number;
}

/**
 * Le nombre de decimales se deduit de la valeur, et ne se declare pas.
 *
 * Un compteur qui arrondit tout a l'entier affiche 1 pour un coefficient de
 * 0,53 et 0 pour 2,1 heures. Demander aux fiches de preciser leurs decimales
 * aurait marche aussi, mais la valeur les porte deja : 25 214 n'en veut
 * aucune, 0,53 en veut deux.
 */
const decimales = (v: number) => {
  if (Number.isInteger(v)) return 0;
  return Math.abs(v) < 1 ? 2 : 1;
};

const formater = (v: number, suffixe: string, chiffres: number) =>
  `${v.toLocaleString("fr-FR", { minimumFractionDigits: chiffres, maximumFractionDigits: chiffres })}${suffixe}`;

export function Compteur({ valeur, suffixe = "", duree = 1.8 }: Props) {
  const chiffres = decimales(valeur);
  const ref = useRef<HTMLSpanElement>(null);
  const vu = useInView(ref, { once: true, margin: "-40px" });
  const reduit = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !vu) return;
    if (reduit) {
      el.textContent = formater(valeur, suffixe, chiffres);
      return;
    }
    const controles = animate(0, valeur, {
      duration: duree,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = formater(v, suffixe, chiffres);
      },
    });
    return () => controles.stop();
  }, [vu, valeur, suffixe, duree, reduit, chiffres]);

  return (
    <span ref={ref} className="tabular-nums">
      {formater(0, suffixe, chiffres)}
    </span>
  );
}
