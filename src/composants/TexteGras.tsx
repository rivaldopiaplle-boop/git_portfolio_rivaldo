/**
 * Les fiches marquent l'important entre doubles astérisques, à la manière du
 * Markdown : on le met en gras plutôt que d'afficher les signes. Sert aux deux
 * versions, ordinateur et téléphone.
 */
export function TexteGras({ texte }: { texte: string }) {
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

/** Le même texte sans les signes, pour un titre déjà en gras. */
export const sansGras = (texte: string) => texte.replaceAll("**", "");
