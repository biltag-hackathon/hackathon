import { splitFractions } from "@esitai/shared/src/fraction-speech";

/*
 * Kesirleri ekranda "3/8" olarak gösterir, ekran okuyucuya "sekizde üç" diye
 * okutur. Ekran okuyucular "3/8"i "üç bölü sekiz" ya da tarih gibi okur.
 */
export function MathText({ text }: { text: string }) {
  if (typeof text !== "string") return text;
  const parts = splitFractions(text);
  if (parts.length === 1 && !parts[0].spoken) return <>{text}</>;
  return (
    <>
      {parts.map((p, i) =>
        p.spoken ? (
          <span key={i} className="mathFraction">
            <span aria-hidden="true">{p.text}</span>
            <span className="srOnly">{p.spoken}</span>
          </span>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

/** Kesrin okunuşunu ekranda da yazar (diskalkuli: sayı, şekil ve söz birlikte). */
export function FractionWords({ text }: { text: string }) {
  const spoken = splitFractions(text)
    .filter((p) => p.spoken)
    .map((p) => p.spoken)
    .join(", ");
  if (!spoken) return null;
  return (
    <small className="fractionWords" aria-hidden="true">
      {spoken}
    </small>
  );
}
