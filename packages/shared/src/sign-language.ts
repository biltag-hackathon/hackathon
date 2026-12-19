export type SignId =
  | "merhaba"
  | "kesir"
  | "pay"
  | "payda"
  | "esit"
  | "buyuk"
  | "kucuk"
  | "dogru"
  | "tekrar"
  | "devam"
  | "yardim"
  | "secenekA"
  | "secenekB"
  | "secenekC";

export type SignCue = {
  id: SignId;
  label: string;
  en: string;
  category: "iletisim" | "matematik" | "secenek";
  motion: string;
  motionEn: string;
  keywords: string[];
  svg: string;
};

const wrap = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const signLibrary: SignCue[] = [
  {
    id: "merhaba",
    label: "Merhaba",
    en: "Hello",
    category: "iletisim",
    motion: "Açık el omuz hizasında hafifçe sağa-sola sallanır.",
    motionEn: "Open hand waves gently at shoulder height.",
    keywords: ["merhaba", "hoş geldin", "selam", "tanış"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#e9f7f3"/>
       <path d="M35 56V32a4 4 0 0 1 8 0v14M43 44V27a4 4 0 0 1 8 0v18M51 45V30a4 4 0 0 1 8 0v18M59 48V37a4 4 0 0 1 8 0v22c0 11-7 19-18 19-10 0-17-6-20-15l-5-11a4 4 0 0 1 7-4l4 8" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M22 28c3-5 8-8 13-9M72 24c4 3 7 8 8 13" stroke="#03685f" stroke-width="3" stroke-dasharray="4 4"/>`,
    ),
  },
  {
    id: "kesir",
    label: "Kesir / Parça",
    en: "Fraction",
    category: "matematik",
    motion: "İki el yatay kesir çizgisinin üstünde ve altında paralel durur.",
    motionEn: "Two flat hands align above and below a horizontal fraction line.",
    keywords: ["kesir", "kesr", "parça", "bütün", "dilim", "şerit", "böl"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#eef2ff"/>
       <rect x="20" y="45" width="56" height="6" rx="3" fill="#03685f"/>
       <path d="M28 36h26c4 0 7-3 7-7s-3-7-7-7H34c-4 0-6 3-6 7v7z" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M68 60H42c-4 0-7 3-7 7s3 7 7 7h20c4 0 6-3 6-7v-7z" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M70 29h6M20 67h6" stroke="#32388d" stroke-width="3"/>`,
    ),
  },
  {
    id: "pay",
    label: "Pay (Üst)",
    en: "Numerator",
    category: "matematik",
    motion: "İşaret parmağı yukarıyı, kesir çizgisinin üstündeki sayıyı gösterir.",
    motionEn: "Index finger points upward to the top number.",
    keywords: ["pay", "üst", "seçilen", "boyalı", "gol", "şut"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#fff6e0"/>
       <path d="M44 50V22a4.5 4.5 0 0 1 9 0v28" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M35 52c0-5 4-8 9-8h12c5 0 9 4 9 9v10c0 9-6 15-15 15h-4c-9 0-15-6-15-15v-5c0-3 2-6 4-6z" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M48 11v6M42 16l6-6 6 6" stroke="#b96d00" stroke-width="3.2"/>`,
    ),
  },
  {
    id: "payda",
    label: "Payda (Alt)",
    en: "Denominator",
    category: "matematik",
    motion: "Avuç aşağı bakacak şekilde tabanı ve tüm eşit parçaları gösterir.",
    motionEn: "Flat palm faces downward to indicate all equal parts.",
    keywords: ["payda", "alt", "tüm", "toplam", "eşit parça"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#e9f7f3"/>
       <path d="M22 44h44c4 0 8 3 8 7s-4 7-8 7H30c-5 0-8-4-8-9v-5z" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M48 66v14M41 74l7 7 7-7" stroke="#03685f" stroke-width="3.2"/>
       <rect x="24" y="24" width="48" height="10" rx="4" fill="#c7efe3" stroke="#03685f" stroke-width="2.5"/>
       <path d="M36 24v10M48 24v10M60 24v10" stroke="#03685f" stroke-width="2"/>`,
    ),
  },
  {
    id: "esit",
    label: "Denk / Eşit",
    en: "Equivalent",
    category: "matematik",
    motion: "İki elin işaret parmakları yatay ve paralel biçimde yan yana gelir.",
    motionEn: "Both index fingers align horizontally parallel to each other.",
    keywords: ["denk", "eşit", "aynı", "yarım", "sadeleştir", "genişlet"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#efeaff"/>
       <rect x="22" y="34" width="52" height="11" rx="5.5" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <rect x="22" y="53" width="52" height="11" rx="5.5" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M16 40h-2M82 40h-2M16 58h-2M82 58h-2" stroke="#5439a7" stroke-width="3.2"/>`,
    ),
  },
  {
    id: "buyuk",
    label: "Büyük",
    en: "Greater",
    category: "matematik",
    motion: "İki avuç karşılıklı durur ve dışa doğru genişleyerek açılır.",
    motionEn: "Both palms face inward and move apart outward.",
    keywords: ["büyük", "fazla", "karşılaştır", "çok", "art"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#fff3e0"/>
       <rect x="22" y="28" width="13" height="40" rx="6.5" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <rect x="61" y="28" width="13" height="40" rx="6.5" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M18 48H9M13 43l-5 5 5 5M78 48h9M83 43l5 5-5 5" stroke="#b96d00" stroke-width="3"/>`,
    ),
  },
  {
    id: "kucuk",
    label: "Küçük",
    en: "Smaller",
    category: "matematik",
    motion: "İki avuç birbirine doğru yaklaşarak küçük aralığı gösterir.",
    motionEn: "Both palms move closer together to show a smaller amount.",
    keywords: ["küçük", "az", "eksik", "kısa"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#eaf4ff"/>
       <rect x="33" y="30" width="11" height="36" rx="5.5" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <rect x="52" y="30" width="11" height="36" rx="5.5" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M14 48h13M22 43l5 5-5 5M82 48H69M74 43l-5 5 5 5" stroke="#1d5d8f" stroke-width="3"/>`,
    ),
  },
  {
    id: "dogru",
    label: "Doğru / Tebrikler",
    en: "Correct",
    category: "iletisim",
    motion: "Başparmak yukarı kalkar; doğru yanıtı ve başarıyı onaylar.",
    motionEn: "Thumb raised upward to confirm a correct answer.",
    keywords: ["doğru", "harika", "tebrik", "tamam", "başar"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#e1f6ec"/>
       <path d="M40 46l8-19c2-4 7-3 7 2v13h13c4 0 7 3 6 7l-3 17c-1 4-4 7-9 7H40V46z" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <rect x="24" y="45" width="16" height="28" rx="4" fill="#03685f" stroke="#162141" stroke-width="3"/>
       <path d="M68 20l4 4 9-9" stroke="#03685f" stroke-width="3.5"/>`,
    ),
  },
  {
    id: "tekrar",
    label: "Tekrar dene",
    en: "Try again",
    category: "iletisim",
    motion: "İşaret parmağı küçük bir daire çizerek yeniden denemeyi gösterir.",
    motionEn: "Index finger traces a gentle circle for trying again.",
    keywords: ["yanlış", "tekrar", "yeniden", "ipucu"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#fff2eb"/>
       <path d="M30 48a18 18 0 1 1 6 13" stroke="#b94723" stroke-width="3.5"/>
       <path d="M24 44l6 6 7-5" stroke="#b94723" stroke-width="3.5"/>
       <circle cx="48" cy="48" r="10" fill="#ffdf9e" stroke="#162141" stroke-width="3"/>`,
    ),
  },
  {
    id: "devam",
    label: "Devam / İleri",
    en: "Next",
    category: "iletisim",
    motion: "Açık el hafifçe ileri doğru hareket eder.",
    motionEn: "Open hand glides gently forward to continue.",
    keywords: ["devam", "sonraki", "ileri", "başla", "test"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#e9f7f3"/>
       <path d="M22 48h44M54 34l14 14-14 14" stroke="#03685f" stroke-width="4"/>
       <circle cx="28" cy="48" r="8" fill="#ffdf9e" stroke="#162141" stroke-width="3"/>`,
    ),
  },
  {
    id: "yardim",
    label: "Yardım / Soru",
    en: "Help",
    category: "iletisim",
    motion: "Bir el altta destek verir, diğer el yukarı kalkarak yardım ister.",
    motionEn: "One palm supports the other moving upward to ask for help.",
    keywords: ["yardım", "asistan", "soru", "takıldım"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#eef2ff"/>
       <path d="M24 62h48c3 0 6 3 6 6s-3 6-6 6H24c-3 0-6-3-6-6s3-6 6-6z" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M40 58V35a5 5 0 0 1 10 0v8h7a5 5 0 0 1 5 5v10H40z" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <path d="M48 16v8M43 21l5-5 5 5" stroke="#32388d" stroke-width="3"/>`,
    ),
  },
  {
    id: "secenekA",
    label: "A · 1. Seçenek",
    en: "Option A (1)",
    category: "secenek",
    motion: "Tek işaret parmağı yukarı kalkar (1 / A seçeneği).",
    motionEn: "One index finger raised for option A.",
    keywords: ["secenek a"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#e9f7f3"/>
       <path d="M43 52V22a5 5 0 0 1 10 0v30" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <rect x="31" y="48" width="34" height="26" rx="11" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <text x="48" y="66" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#162141">A</text>`,
    ),
  },
  {
    id: "secenekB",
    label: "B · 2. Seçenek",
    en: "Option B (2)",
    category: "secenek",
    motion: "İki parmak (V biçiminde) yukarı kalkar (2 / B seçeneği).",
    motionEn: "Two fingers raised for option B.",
    keywords: ["secenek b"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#eef2ff"/>
       <path d="M38 52l-5-26a4.5 4.5 0 0 1 9-1l4 24M51 52l5-26a4.5 4.5 0 0 1 9 1l-4 25" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <rect x="31" y="48" width="34" height="26" rx="11" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <text x="48" y="66" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#162141">B</text>`,
    ),
  },
  {
    id: "secenekC",
    label: "C · 3. Seçenek",
    en: "Option C (3)",
    category: "secenek",
    motion: "Üç parmak açık yukarı kalkar (3 / C seçeneği).",
    motionEn: "Three fingers raised for option C.",
    keywords: ["secenek c"],
    svg: wrap(
      `<circle cx="48" cy="48" r="42" fill="#fff6e0"/>
       <path d="M34 52V28a4 4 0 0 1 8 0v22M44 50V22a4 4 0 0 1 8 0v28M54 52V28a4 4 0 0 1 8 0v24" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <rect x="31" y="48" width="34" height="26" rx="11" fill="#ffdf9e" stroke="#162141" stroke-width="3.2"/>
       <text x="48" y="66" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#162141">C</text>`,
    ),
  },
];

export function signById(id: SignId): SignCue {
  return signLibrary.find((s) => s.id === id) ?? signLibrary[0];
}

export function signsForText(text: string, limit = 4): SignCue[] {
  const low = text.toLocaleLowerCase("tr");
  const matched = signLibrary.filter(
    (s) =>
      s.category !== "secenek" &&
      s.keywords.some((k) => low.includes(k)),
  );
  if (matched.length >= limit) return matched.slice(0, limit);
  const fallback: SignId[] = ["kesir", "pay", "payda", "devam"];
  const result = [...matched];
  for (const id of fallback) {
    if (result.length >= limit) break;
    if (!result.some((x) => x.id === id)) result.push(signById(id));
  }
  return result;
}

export function signsForLesson(lessonIndex: number): SignCue[] {
  const map: Record<number, SignId[]> = {
    0: ["kesir", "pay", "payda", "devam"],
    1: ["esit", "kesir", "pay", "payda"],
    2: ["buyuk", "kucuk", "payda", "esit"],
  };
  return (map[lessonIndex] ?? map[0]).map(signById);
}

export function signsForQuiz(
  answered: boolean,
  isCorrect: boolean,
): SignCue[] {
  if (!answered) return (["secenekA", "secenekB", "secenekC", "yardim"] as SignId[]).map(signById);
  return isCorrect
    ? (["dogru", "devam"] as SignId[]).map(signById)
    : (["tekrar", "yardim", "devam"] as SignId[]).map(signById);
}
