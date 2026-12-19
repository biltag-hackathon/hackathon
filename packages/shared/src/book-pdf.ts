import { PDFDocument, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import font from "./book-font.json";
import { type Book, codeOf, exercises, notes } from "./booklets";
import { curriculum } from "./knowledge";

export async function bookletPDF(book: Book) {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  const face = await doc.embedFont(font);
  const code = codeOf(book);
  doc.setTitle("EşitAI · " + code + " · " + book.week + ". hafta");
  const ink = rgb(0.06, 0.14, 0.14),
    green = rgb(0.02, 0.32, 0.25),
    pale = rgb(0.93, 0.96, 0.94),
    rule = rgb(0.65, 0.73, 0.7),
    white = rgb(1, 1, 1);
  let page = doc.addPage([595, 842]);
  const box = (
    x: number,
    y: number,
    width: number,
    height: number,
    color = ink,
  ) => page.drawRectangle({ x, y: 842 - y - height, width, height, color });
  const text = (s: string, x: number, y: number, size = 12, color = ink) =>
    page.drawText(s, { font: face, x, y: 842 - y, size, color });
  function paragraph(
    s: string,
    x: number,
    y: number,
    width: number,
    size: number,
  ) {
    let line = "";
    for (const word of s.split(" ")) {
      const next = line ? line + " " + word : word;
      if (face.widthOfTextAtSize(next, size) > width) {
        text(line, x, y, size);
        y += size + 5;
        line = word;
      } else line = next;
    }
    text(line, x, y, size);
  }
  function title(n: number, label: string) {
    text("EşitAI    /    MATEMATİK     ·     KESİRLER", 50, 60, 11, green);
    text(
      "KOD   " + code + "     /     " + book.week + ". HAFTA",
      378,
      60,
      11,
      green,
    );
    box(50, 73, 495, 1, green);
    text(label, 49, 111, 26);
    text("Adım  _________________________________________", 50, 139, 11);
    text("Tarih  ____ / ____ / ______", 408, 139, 11);
    text("EşitAI     /     " + code, 50, 793, 10, green);
    text(n + "   /   2", 515, 793, 10, green);
  }
  title(1, "Haftalık çalışma planım");
  text(
    "Her gün bir konuyu çalış. Örneği incele ve kendi çözümünü aşağıya yaz.",
    50,
    172,
    12,
  );
  book.topics.forEach((k, i) => {
    const y = 197 + i * 194;
    box(50, y, 495, 30, pale);
    box(50, y, 4, 30, green);
    text(i + 1 + ". GÜN", 64, y + 20, 10, green);
    text(curriculum[k].name, 123, y + 21, 15);
    paragraph(notes[k], 53, y + 53, 485, 12);
    text("ÇÖZÜMLÜ ÖRNEK", 53, y + 97, 10, green);
    paragraph(curriculum[k].tip, 53, y + 117, 484, 12);
    text("Kendi örneğim", 53, y + 168, 10, green);
    box(142, y + 169, 403, 0.6, rule);
  });
  page = doc.addPage([595, 842]);
  title(2, "Tek başıma deniyorum");
  text(
    "Her soru için bir kutuyu tamamen boya veya sağdaki alana 1, 2 ya da 3 yaz.",
    50,
    164,
    12,
  );
  // A4 coordinates in points, matched by backend/paper.py. Never print profile identifiers.
  for (const x of [28, 567])
    for (const y of [28, 814]) box(x - 8, y - 8, 16, 16, rgb(0, 0, 0));
  const bits = parseInt(code, 16).toString(2).padStart(32, "0");
  [...("1010" + bits + "1100")].forEach((v, i) => {
    if (v === "1") box(101 + 10 * i, 22, 8, 10);
  });
  exercises(book).forEach((q, i) => {
    const y = 188 + 95 * i;
    box(50, y, 495, 0.6, rule);
    text(i + 1 + ".", 51, y + 24, 13, green);
    text(q.prompt, 74, y + 24, 12);
    q.options.forEach((opt, j) => {
      const x = 88 + j * 132;
      box(x - 11, y + 47, 22, 22, ink);
      box(x - 10, y + 48, 20, 20, white);
      text(j + 1 + ")   " + opt, x + 18, y + 63, 12);
    });
    text("veya", 453, y + 61, 10, green);
    box(493, y + 36, 44, 44, rule);
    box(494, y + 37, 42, 42, white);
  });
  box(50, 758, 495, 0.6, rule);
  return doc.save();
}
