/**
 * Les fiches marquent l'important entre doubles astérisques, à la manière du
 * Markdown : on le met en gras plutôt que d'afficher les signes. Sert aux deux
 * versions, ordinateur et téléphone.
 */
export function TexteGras({ texte }: { texte: string }) {
  const morceaux = groupesInsecables(texte).split(/\*\*(.+?)\*\*/g);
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

/**
 * Un nombre écrit à la française, comme 605 152, ne doit pas se couper en fin de
 * ligne : l'espace entre ses groupes de trois chiffres devient une espace fine
 * insécable.
 */
export const groupesInsecables = (texte: string) => texte.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u202f");

/** Le même texte sans les signes, pour un titre déjà en gras. */
export const sansGras = (texte: string) => texte.replaceAll("**", "");
