// Quantities are in mL for liquids and g for solids. Density and volume are
// classroom approximations, not a chemistry or hazard prediction service.
export const shelves = [
  "Sıvılar",
  "Tozlar",
  "Renkler",
  "Taneler",
  "Doğa",
  "Hayal",
] as const;
export type Kind =
  | "water"
  | "oil"
  | "acid"
  | "base"
  | "soap"
  | "soluble"
  | "grain"
  | "magnetic"
  | "dye"
  | "indicator"
  | "float"
  | "magic";
type Material = {
  name: string;
  shelf: number;
  kind: Kind;
  color: string;
  density?: number;
};
function item(
  name: string,
  shelf: number,
  kind: Kind,
  color: string,
  density?: number,
): Material {
  return { name, shelf, kind, color, density };
}
export const materials = {
  water: item("Su", 0, "water", "#52c4ef", 1),
  oil: item("Zeytinyağı", 0, "oil", "#efb534", 0.91),
  lemon: item("Limon suyu", 0, "acid", "#ffd740", 1.03),
  vinegar: item("Sirke", 0, "acid", "#eeb479", 1.01),
  soap: item("Sıvı sabun", 0, "soap", "#36ccb1", 1.05),
  soda: item("Maden suyu", 0, "water", "#77deff", 1),
  salt: item("Tuz", 1, "soluble", "#d8ebff"),
  sugar: item("Şeker", 1, "soluble", "#ffe4bc"),
  baking: item("Karbonat", 1, "base", "#f3f1ff"),
  starch: item("Nişasta", 1, "grain", "#eee1bb"),
  cocoa: item("Kakao", 1, "grain", "#935540"),
  chalk: item("Tebeşir", 1, "grain", "#b9d5de"),
  red: item("Kırmızı boya", 2, "dye", "#ed365e", 1),
  yellow: item("Sarı boya", 2, "dye", "#ffd52b", 1),
  blue: item("Mavi boya", 2, "dye", "#2184ed", 1),
  purple: item("Mor boya", 2, "dye", "#8c54de", 1),
  green: item("Yeşil boya", 2, "dye", "#0bb881", 1),
  white: item("Beyaz boya", 2, "dye", "#fcfcff", 1),
  sand: item("Kum", 3, "grain", "#e49a53"),
  iron: item("Demir tanesi", 3, "magnetic", "#657889"),
  gravel: item("Çakıl", 3, "grain", "#a49b90"),
  glass: item("Cam boncuk", 3, "grain", "#1280b5"),
  cork: item("Mantar tıpa", 3, "float", "#bc773d"),
  rice: item("Pirinç", 3, "grain", "#fff2d0"),
  cabbage: item("Mor lahana suyu", 4, "indicator", "#9158dc", 1),
  tea: item("Çay", 4, "water", "#bd622a", 1),
  milk: item("Süt", 4, "water", "#fff7da", 1.03),
  honey: item("Bal", 4, "soluble", "#e98d18", 1.4),
  leaf: item("Kuru yaprak", 4, "float", "#86b644"),
  flower: item("Çiçek yaprağı", 4, "float", "#f384ae"),
  star: item("Yıldız tozu", 5, "magic", "#ffb526"),
  moon: item("Ay iksiri", 5, "magic", "#7163f4", 1),
  nova: item("Nova kristali", 5, "magic", "#fd668c"),
  cloud: item("Bulut özü", 5, "magic", "#94caff", 1),
  comet: item("Kuyruklu yıldız", 5, "magic", "#15e5c4"),
  dawn: item("Şafak damlası", 5, "magic", "#ff914c", 1),
};
export type Id = keyof typeof materials;
export const materialIds = Object.keys(materials) as Id[];
export type Contents = Partial<Record<Id, number>>;
export const missions = [
  {
    title: "Serbest keşif",
    goal: "En az iki malzeme seç, miktarlarını ayarla ve kaba ekle.",
    answer:
      "Her karışımın tek bir cevabı yok. Suyu ve zeytinyağını karıştırıp beklet. Yağ daha az yoğun olduğu için üstte toplanır.",
  },
  {
    title: "Köpük sürprizi",
    goal: "Hayal rafındaki iki malzemeyle yıldızları uyandır.",
    answer:
      "Hayal rafından Yıldız tozu ile Ay iksirini ekleyip karıştır. Bu ikili yalnızca sanal dünyada enerji açığa çıkarır.",
  },
  {
    title: "İki katman",
    goal: "Aynı kapta iki ayrı sıvı katmanı oluştur.",
    answer:
      "Su ve zeytinyağı ekle. Karıştırdıktan sonra Beklet aracını kullan. Birbirine karışmayan sıvılardan daha az yoğun olan yağ üstte kalır.",
  },
  {
    title: "Renk dedektifi",
    goal: "Mor lahana suyunu pembe gösteren bir sıvı bul.",
    answer:
      "Mor lahana suyu ile limon suyunu karıştır. Lahana pigmentleri asitli ortamda pembe tonlarına döner.",
  },
  {
    title: "Yeşili yakala",
    goal: "Yeşil boyayı kullanmadan yeşil elde et.",
    answer:
      "Yalnızca sarı ve mavi boyayı eşit miktarda ekleyip karıştır. Bu modelde iki pigmentin ortak yansıttığı renk yeşildir.",
  },
  {
    title: "Kumu ayır",
    goal: "Kum ve demir tanelerini ekle. Kapta yalnızca kum kalsın.",
    answer:
      "Kum ve demir tanesi ekleyip mıknatısı kullan. Demir mıknatısa çekilir, kum kapta kalır.",
  },
  {
    title: "Hassas ölçüm",
    goal: "Kabı sıfırla ve yalnızca 1,25 g tuz tart.",
    answer:
      "Boş kapta Dara al. Önce 1 g, ardından 0,25 g tuz ekle. Terazide 1,25 g okursun.",
  },
];
export const emptyMass = 82.4;
export const round = (v: number) => Math.round(v * 100) / 100;
export const fmt = (v: number) => String(round(v)).replace(".", ",");
export const grams = (v: number) =>
  round(v).toFixed(2).replace(".", ",") + " g";
export const unit = (id: Id) => (materials[id].density ? "mL" : "g");
export const doses = (id: Id) =>
  materials[id].density ? [0.05, 1, 5, 20, 50] : [0.01, 0.1, 0.25, 1, 5];
export type Mix = {
  contents: Contents;
  tare: number;
  temperature: number;
  seconds: number;
  mixed: boolean;
  magnet: boolean;
  mission: number;
};
export const fresh = (mission = 0): Mix => ({
  contents: {},
  tare: 0,
  temperature: 22,
  seconds: 0,
  mixed: false,
  magnet: false,
  mission,
});
export const parts = (c: Contents) => materialIds.filter((id) => !!c[id]);
export const totals = (c: Contents) => {
  let mass = 0,
    volume = 0,
    solid = 0;
  for (const id of parts(c)) {
    const n = c[id]!,
      d = materials[id].density;
    mass += n * (d ?? 1);
    if (d) volume += n;
    else solid += n;
  }
  return { mass: round(mass), volume: round(volume), solid: round(solid) };
};
const fits = (c: Contents) => {
  const { volume, solid } = totals(c);
  return round(volume + solid) <= 250;
};
export function validMix(m: Mix): boolean {
  return (
    !!m &&
    !!m.contents &&
    typeof m.contents === "object" &&
    !Array.isArray(m.contents) &&
    Object.entries(m.contents).every(
      ([k, v]) =>
        materialIds.includes(k as Id) &&
        typeof v === "number" &&
        v > 0 &&
        v <= 250 &&
        round(v) === v,
    ) &&
    fits(m.contents) &&
    Number.isInteger(m.mission) &&
    m.mission >= 0 &&
    m.mission < missions.length &&
    Number.isFinite(m.tare) &&
    m.tare >= 0 &&
    m.tare <= 450 &&
    [10, 22, 40].includes(m.temperature) &&
    Number.isInteger(m.seconds) &&
    m.seconds >= 0 &&
    m.seconds <= 60 &&
    typeof m.mixed === "boolean" &&
    typeof m.magnet === "boolean"
  );
}
export const contentsText = (c: Contents) =>
  parts(c)
    .map((id) => materials[id].name + " " + fmt(c[id]!) + " " + unit(id))
    .join(" · ") || "Kap boş";
export function add(m: Mix, id: Id, n: number): Mix | null {
  if (!doses(id).includes(n)) return null;
  const contents = { ...m.contents, [id]: round((m.contents[id] ?? 0) + n) };
  return fits(contents)
    ? { ...m, contents, mixed: false, seconds: 0, magnet: false }
    : null;
}
export function separate(m: Mix, magnetic: boolean): Mix | null {
  const contents = { ...m.contents };
  for (const id of parts(contents)) {
    const kind = materials[id].kind;
    if (
      magnetic
        ? kind === "magnetic"
        : ["grain", "magnetic", "float"].includes(kind)
    )
      delete contents[id];
  }
  return parts(contents).length === parts(m.contents).length
    ? null
    : { ...m, contents, magnet: magnetic, mixed: false, seconds: 0 };
}
const blend = (c: Contents, ids: Id[]) => {
  const colors = ids.filter((id) => materials[id].kind === "dye");
  if (colors.length === 2 && colors.every((id) => c[id] === c[colors[0]])) {
    if (c.blue && c.yellow) return "#24b978";
    if (c.red && c.yellow) return "#ff842a";
    if (c.red && c.blue) return "#9b56db";
  }
  const selected = colors.length
    ? colors
    : ids.filter((id) => materials[id].kind !== "oil");
  if (!selected.length) return "#eab138";
  const weight = selected.reduce((v, id) => v + c[id]!, 0);
  return (
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.round(
          selected.reduce(
            (v, id) =>
              v + c[id]! * parseInt(materials[id].color.slice(i, i + 2), 16),
            0,
          ) / weight,
        )
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
};
export function observe(m: Mix, grade?: number) {
  const c = m.contents,
    ids = parts(c),
    { mass, volume, solid } = totals(c);
  const has = (kind: Kind) => ids.some((id) => materials[id].kind === kind);
  const acid = has("acid"),
    base = !!c.baking,
    wet = volume > (c.oil ?? 0),
    liquid = volume > 0;
  const ph = !wet
    ? "Sulu örnek yok"
    : acid && base
      ? "Belirsiz"
      : acid
        ? "Asidik"
        : base
          ? "Bazik"
          : "Belirsiz";
  const oil = !!c.oil && wet;
  const layered = oil && (!m.mixed || m.seconds >= (c.soap ? 30 : 10));
  const magic = !!(
    (c.star && c.moon) ||
    (c.nova && c.comet) ||
    (c.cloud && c.dawn)
  );
  const fizz = !!((acid && base) || (c.soap && wet) || c.soda);
  const effect =
    m.mixed && magic
      ? grade && grade >= 7 && grade <= 12
        ? "wave"
        : "smile"
      : m.mixed && fizz
        ? "foam"
        : "none";
  const pigment = m.mixed && c.cabbage && !has("dye");
  const dyes = ids.filter((id) => materials[id].kind === "dye");
  const thermal = !!c.dawn && !has("dye") && !pigment;
  const color = thermal
    ? m.temperature === 10
      ? "#49cfee"
      : m.temperature === 40
        ? "#f15464"
        : "#ff914c"
    : dyes.length > 1 && !m.mixed
      ? materials[dyes[0]].color
      : pigment && acid && !base
        ? "#ee6298"
        : pigment && base && !acid
          ? "#31b7b0"
          : pigment
            ? "#9761d9"
            : blend(c, ids);
  const grains = ids.filter(
    (id) =>
      ["grain", "float", "magnetic"].includes(materials[id].kind) ||
      (!materials[id].density && (!m.mixed || !wet)),
  );
  const findings: string[] = [];
  if (thermal)
    findings.push(
      "Şafak damlası kurgusal bir sıcaklık göstergesidir. Su banyosunda soğukken mavi, ılıkken turuncu, sıcakken kırmızı görünür.",
    );
  if (magic)
    findings.push("Hayal malzemeleri buluştu. Bu gösteri tamamen kurgusal.");
  if (acid && base)
    findings.push(
      "Asit ve karbonatın etkileşimi gaz kabarcıkları oluşturur. Son asitlik bu modelden çıkarılamaz.",
    );
  if (c.soap && wet)
    findings.push("Sabun hava kabarcıklarını çevreleyerek köpüğü korur.");
  if (c.soda)
    findings.push(
      "Maden suyunda çözünmüş gaz kabarcıklar hâlinde ayrılabilir.",
    );
  if (oil)
    findings.push(
      layered
        ? "Yağ üstte ayrı bir katman oluşturdu. Bu modelde yağ sudan daha az yoğundur."
        : "Yağ damlacıkları sıvıya dağıldı. Bekletince yeniden ayrılır. Sabun bu süreci yavaşlatır.",
    );
  if (pigment)
    findings.push(
      acid && base
        ? "Gösterge rengi için tek bir ortam seç."
        : acid
          ? "Mor lahana asitli ortamda pembeleşti."
          : base
            ? "Mor lahana bazik ortamda mavi-yeşile döndü."
            : "Mor lahana bir renk göstergesidir.",
    );
  if (has("dye"))
    findings.push(
      color === "#24b978"
        ? "Mavi ile sarı pigmentlerden yeşil elde ettin."
        : "Boyalar karışımın rengini değiştirir. Tonlar temsilidir.",
    );
  if (wet && (c.salt || c.sugar || c.honey))
    findings.push(
      "Çözünen maddeler görünmese de kütleleri terazide ölçülür. Doygunluk bu modelde hesaplanmaz.",
    );
  if (has("grain") || has("magnetic"))
    findings.push(
      "İri taneler süzgeçle ayrılabilir. Mıknatıs yalnızca demiri toplar.",
    );
  if (has("float") && liquid) findings.push("Hafif parçalar yüzeyde kalır.");
  if (!findings.length)
    findings.push(
      "Bu birleşim için özel bir etkileşim tanımlı değil. Miktarı ve kütleyi karşılaştırabilirsin.",
    );
  const solved = [
    false,
    magic && m.mixed,
    layered && m.seconds >= 10 && m.mixed,
    !!pigment && acid && !base,
    !!(
      c.yellow &&
      c.blue &&
      c.yellow === c.blue &&
      dyes.length === 2 &&
      m.mixed
    ),
    !!c.sand && ids.length === 1 && m.magnet,
    c.salt === 1.25 && ids.length === 1 && m.tare === emptyMass,
  ][m.mission];
  return {
    ids,
    mass,
    volume,
    solid,
    ph,
    layered,
    color,
    grains,
    dyes,
    effect: effect as keyof typeof effectNames,
    findings,
    solved,
    reading: round(emptyMass + mass - m.tare),
    fill: Math.min(1, (volume + solid) / 250),
    oilFraction: layered ? (c.oil ?? 0) / volume : 0,
  };
}
export type Observation = ReturnType<typeof observe>;
export const effectNames = {
  smile: "Pof! Köpük bıyıklı bir bulut!",
  wave: "Enerji dalgası",
  foam: "Kabarcıklar yükseldi",
  none: "Karışım hazır",
};
