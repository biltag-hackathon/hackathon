import { catalogue } from "./library";
import { placement } from "./content";

// Grade → course → unit → topic. Unit titles follow the primary and middle
// school programme loosely; they still need checking against the current MEB
// curriculum. A unit without topics is shown as "Yakında".
export const grades = [1, 2, 3, 4, 5, 6, 7, 8] as const;
export type Item = (typeof catalogue)[number];
export type Unit = { id: string; title: string; items: Item[] };
export type Course = { subject: number; units: Unit[] };

const [M, F, T, E, S, K, H, I] = [0, 1, 2, 3, 4, 5, 6, 7];
const social =
  "Birey ve toplum; Kültür ve miras; İnsanlar, yerler ve çevreler; Bilim, teknoloji ve toplum; Üretim, dağıtım ve tüketim; Etkin vatandaşlık";
const life =
  "Ben ve okulum; Sağlığım ve güvenliğim; Ailem ve toplum; Yaşadığım yer ve ülkem; Doğa ve çevre; Bilim, teknoloji ve sanat";

// "Unit title | topic ids" separated by semicolons.
const plan: Record<number, [number, string][]> = {
  1: [
    [
      T,
      "Harfleri tanıyorum; Hece ve sözcük; İlk okuma ve yazma; Dinleme ve konuşma",
    ],
    [
      M,
      "20’ye kadar sayılar; Toplama ve çıkarma; Geometrik şekiller; Ölçme; Veri toplama",
    ],
    [H, life],
  ],
  2: [
    [
      T,
      "Harfler ve sözcükler|g2-abc; Sözcükte anlam|g2-synonym; Cümle ve noktalama|g2-punct; Okuma ve anlama|g2-reading",
    ],
    [
      M,
      "Doğal sayılar|g2-hundred g2-skip; Toplama ve çıkarma|g2-add g2-sub; Çarpmaya giriş|g2-times; Geometrik şekiller|g2-shapes; Ölçme|g2-money g2-clock; Veri toplama",
    ],
    [
      H,
      "Ben ve okulum|g2-school; Sağlığım ve güvenliğim|g2-food g2-traffic; Ailem ve toplum; Yaşadığım yer ve ülkem|g2-holidays; Doğa ve çevre|g2-nature; Bilim, teknoloji ve sanat",
    ],
    [
      E,
      "Selamlaşma|g2-hello; Sayılar|g2-numbers; Renkler|g2-colours; Hayvanlar|g2-animals; Vücudumuz",
    ],
  ],
  3: [
    [
      T,
      "Sözcük bilgisi; Okuma ve anlama; Yazım ve noktalama; Dinleme ve konuşma",
    ],
    [
      M,
      "1000’e kadar sayılar; Dört işlem; Kesirlere giriş; Geometri; Ölçme; Veri",
    ],
    [H, life],
    [
      F,
      "Gezegenimizi tanıyalım; Beş duyumuz; Kuvveti tanıyalım; Maddeyi tanıyalım; Işık ve ses; Canlılar dünyası; Elektrikli araçlar",
    ],
    [
      E,
      "Ailem; Duygular; Oyuncaklar ve oyunlar; Evim; Şehrim; Ulaşım; Hava durumu; Doğa",
    ],
  ],
  4: [
    [
      T,
      "Sözcükte anlam|meaning; Okuma ve anlama; Yazım ve noktalama; Söz varlığı",
    ],
    [
      M,
      "Doğal sayılar; Dört işlem; Kesirler; Zaman ölçme; Uzunluk, çevre ve alan|area; Veri",
    ],
    [
      F,
      "Yer kabuğu ve Dünya’nın hareketleri; Besinlerimiz; Kuvvetin etkileri; Maddenin özellikleri|water; Aydınlatma ve ses; İnsan ve çevre; Basit elektrik devreleri",
    ],
    [
      S,
      "Birey ve toplum; Kültür ve miras; İnsanlar, yerler ve çevreler|compass; Bilim, teknoloji ve toplum; Üretim, dağıtım ve tüketim; Etkin vatandaşlık",
    ],
    [
      E,
      "Sınıfımız ve nesneler|colors; Milliyetler; Boş zaman; Günüm; Meslekler; Kıyafetler; Yiyecek ve içecek",
    ],
    [K, "Algoritmalar|steps; Blok tabanlı kodlama; Dijital vatandaşlık"],
  ],
  5: [
    [
      T,
      "Sözcük ve cümlede anlam|cause; Paragraf ve ana düşünce|idea; Yazım ve noktalama; Metin türleri",
    ],
    [
      M,
      "Doğal sayılar; Kesirler|parts equal compare; Ondalık gösterim; Yüzdeler; Geometri; Veri",
    ],
    [
      F,
      "Güneş, Dünya ve Ay|orbit; Canlılar dünyası; Kuvvetin ölçülmesi; Madde ve değişim; Işığın yayılması; İnsan ve çevre; Elektrik devre elemanları",
    ],
    [
      S,
      "Birey ve toplum; Kültür ve miras|timeline; İnsanlar, yerler ve çevreler|land; Bilim, teknoloji ve toplum; Üretim, dağıtım ve tüketim; Etkin vatandaşlık",
    ],
    [
      E,
      "Merhaba; Şehrim|directions; Oyunlar ve hobiler; Günüm|time; Sağlık; Filmler; Festivaller",
    ],
    [K, "Algoritmalar ve döngüler|loop; Problem çözme; Bilişim etiği"],
  ],
  6: [
    [
      T,
      "Sözcük türleri|verbs; Okuma ve anlama; Yazım ve noktalama; Söz sanatları",
    ],
    [
      M,
      "Doğal sayılarla işlemler; Kesirlerle işlemler; Ondalık gösterim; Oran ve yüzde|ratio percent; Cebirsel ifadeler; Veri analizi; Geometri ve ölçme",
    ],
    [
      F,
      "Güneş sistemi ve tutulmalar; Vücudumuzdaki sistemler; Kuvvet ve hareket; Madde ve ısı|density; Ses ve özellikleri; Elektriğin iletimi",
    ],
    [
      S,
      "Birey ve toplum; Kültür ve miras; İnsanlar, yerler ve çevreler; Bilim, teknoloji ve toplum; Üretim, dağıtım ve tüketim|source; Etkin vatandaşlık; Küresel bağlantılar",
    ],
    [
      E,
      "Günlük yaşam|routine; Kahvaltı; Şehir merkezi; Hava ve duygular; Meslekler; Tatiller; Gezegeni koruyalım",
    ],
    [K, "Koşullu yapılar|branch; Veri ve değişkenler; Güvenli internet"],
  ],
  7: [
    [
      T,
      "Fiiller ve ekler; Okuma ve anlama; Anlatım bozuklukları; Yazım ve noktalama",
    ],
    [
      M,
      "Tam sayılar; Rasyonel sayılar; Cebirsel ifadeler; Eşitlik ve denklem|balance; Oran, orantı ve yüzde; Doğrular ve açılar; Çember ve daire; Veri analizi",
    ],
    [
      F,
      "Güneş sistemi ve ötesi; Hücre ve bölünmeler; Kuvvet ve enerji|energy; Saf madde ve karışımlar; Işığın madde ile etkileşimi; Canlılarda üreme; Elektrik devreleri",
    ],
    [S, social + "; Küresel bağlantılar"],
    [
      E,
      "Görünüş ve kişilik; Spor; Biyografiler; Vahşi hayvanlar; Kutlamalar; Hayaller; Çevre",
    ],
    [K, "Sayı sistemleri|binary; Algoritma tasarımı; Robotik ve sensörler"],
  ],
  8: [
    [T, "Fiilimsiler; Cümlenin ögeleri; Okuma ve anlama; Yazım ve noktalama"],
    [
      M,
      "Çarpanlar ve katlar; Üslü ifadeler; Kareköklü ifadeler; Veri analizi; Olasılık; Cebirsel ifadeler; Doğrusal denklemler; Eşitsizlikler; Üçgenler; Dönüşüm geometrisi; Geometrik cisimler",
    ],
    [
      F,
      "Mevsimler ve iklim; DNA ve genetik kod; Basınç; Madde ve endüstri; Basit makineler; Enerji dönüşümleri; Elektrik yükleri",
    ],
    [
      I,
      "Bir kahraman doğuyor; Millî uyanış; Ya istiklal ya ölüm!; Atatürkçülük ve çağdaşlaşan Türkiye; Demokratikleşme çabaları; Atatürk’ten sonra Türkiye",
    ],
    [
      E,
      "Arkadaşlık; Gençlik; Mutfakta; Telefonda; İnternet; Maceralar; Turizm; Bilim",
    ],
    [K, "Programlama temelleri; Veri yapıları; Proje geliştirme"],
  ],
};

export const curriculum: Record<number, Course[]> = Object.fromEntries(
  Object.entries(plan).map(([grade, courses]) => [
    grade,
    courses.map(([subject, text]) => ({
      subject,
      units: text.split(";").map((part, i) => {
        const [title, ids = ""] = part.split("|").map((x) => x.trim());
        return {
          id: grade + "-" + subject + "-" + i,
          title,
          items: [
            ...ids
              .split(/\s+/)
              .filter(Boolean)
              .map((id) => {
                const item = catalogue.find((t) => t.id === id);
                if (!item) throw Error("Müfredatta bilinmeyen konu: " + id);
                return item;
              }),
            // Topics from ./content name their unit by title.
            ...catalogue.filter(
              (t) =>
                placement[t.id] === title &&
                t.level === Number(grade) &&
                t.subject === subject,
            ),
          ],
        };
      }),
    })),
  ]),
);

// Grades 9–12 have no content yet; they use the 8th grade programme.
export function gradeLevel(grade?: number) {
  return grade === undefined ? undefined : Math.min(Math.max(grade, 1), 8);
}
export function coursesFor(grade?: number): Course[] {
  return curriculum[gradeLevel(grade) ?? 5] ?? [];
}
export function unitOf(id: string) {
  for (const grade of grades)
    for (const course of curriculum[grade])
      for (const unit of course.units)
        if (unit.items.some((t) => t.id === id))
          return { grade, subject: course.subject, unit };
}
