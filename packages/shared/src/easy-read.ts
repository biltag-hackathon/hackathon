/** Kolay okuma: metni kısa satırlara böler (en fazla ~8 kelimelik parçalar). */
export function simplify(text: string): string[] {
  const sentences = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?…:;])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const lines: string[] = [];
  for (const sentence of sentences) {
    const parts = sentence.split(/,\s+|\s+(?=(?:ve|ama|çünkü|sonra|yani)\s)/);
    let current = "";
    for (const part of parts) {
      const glue = /^(ve|ama|çünkü|sonra|yani)\s/.test(part) ? " " : ", ";
      const next = current ? current + glue + part : part;
      if (current && next.split(" ").length > 8) {
        lines.push(current);
        current = part;
      } else current = next;
    }
    if (current) lines.push(current);
  }
  return lines;
}
