import { lessons } from "./lessons";
import type { Preferences } from "./learning";

// Stable ids keep local progress independent of the sorting and filtering of the catalogue.
export const subjects = [
  "Matematik",
  "Fen bilimleri",
  "Türkçe",
  "İngilizce",
  "Sosyal bilgiler",
  "Kodlama",
] as const;
export const swatches = [
  ["#ffead1", "#944607"],
  ["#d6f5eb", "#00614c"],
  ["#ffdfeb", "#94345b"],
  ["#e3e8ff", "#384b9f"],
  ["#d6effe", "#205478"],
  ["#ece2ff", "#61398f"],
];
export type Challenge = {
  prompt: string;
  options: string[];
  correct: number;
  why: string;
};
export type Topic = {
  id: string;
  subject: number;
  title: string;
  level: number;
  minutes: number;
  intro: string;
  example: string;
  questions: Challenge[];
};
type Card = [string, string, string, string, string];
function lesson(
  id: string,
  subject: number,
  title: string,
  level: number,
  intro: string,
  example: string,
  ...cards: Card[]
): Topic {
  return {
    id,
    subject,
    title,
    level,
    intro,
    example,
    minutes: cards.length + 2,
    questions: cards.map(([prompt, right, a, b, why], i) => {
      const correct = (id.charCodeAt(0) + id.length + i * 2) % 3;
      const options = [a, b];
      options.splice(correct, 0, right);
      return { prompt, options, correct, why };
    }),
  };
}
export const topics: Topic[] = [
  lesson(
    "area",
    0,
    "Çevre ve alan",
    4,
    "Çevre bir şeklin sınırının uzunluğudur. Alan, şeklin kapladığı yüzeyi birim karelerle ölçer.",
    "3 m × 5 m bir bahçe için 16 m çit ve zemini kaplamak için 15 m² çim gerekir.",
    [
      "4 cm × 6 cm dikdörtgenin çevresi kaç cm?",
      "20",
      "24",
      "10",
      "İki kısa ve iki uzun kenarı topla. 4 + 6 + 4 + 6 = 20.",
    ],
    [
      "Bir kenarı 7 m olan karenin alanı kaç m²?",
      "49",
      "28",
      "14",
      "Her satırda 7 kare, toplam 7 satır var. 7 × 7 = 49.",
    ],
  ),
  lesson(
    "percent",
    0,
    "Yüzde hesabı",
    6,
    "Yüzde, bir bütünü yüz eş parçaya ayırarak anlatır. %25 = 25/100 = 1/4.",
    "80 sayfalık bir kitabın %25’ini okuduysan 80 ÷ 4 = 20 sayfa bitirdin.",
    [
      "60’ın %50’si kaçtır?",
      "30",
      "12",
      "10",
      "Yüzde elli yarımdır. 60 ÷ 2 = 30.",
    ],
    [
      "40 sorunun %10’u kaç sorudur?",
      "4",
      "10",
      "14",
      "%10 onda birdir. 40 ÷ 10 = 4.",
    ],
  ),
  lesson(
    "ratio",
    0,
    "Oran ve ölçek",
    6,
    "Oran, iki çokluğun bölme yoluyla karşılaştırılmasıdır. İki terimi de aynı pozitif sayıyla çarpmak oranı değiştirmez.",
    "Bir boyada 2 ölçü sarıya 3 ölçü mavi eklenirse 4 ölçü sarı için 6 ölçü mavi gerekir.",
    [
      "8 kırmızı, 12 mavi bilye var. Kırmızının maviye oranı nedir?",
      "2/3",
      "3/2",
      "2/5",
      "8/12 kesrini 4 ile sadeleştir.",
    ],
    [
      "Haritada 1 cm gerçekte 3 km. 5 cm kaç km?",
      "15",
      "8",
      "2",
      "Her 1 cm için 3 km olduğundan 5 × 3 = 15.",
    ],
  ),
  lesson(
    "balance",
    0,
    "Denklemin dengesi",
    7,
    "Eşitliğin iki tarafına aynı işlemi uygularsan denge korunur. Bilinmeyen terimi yalnız bırakmak için ters işlem yap.",
    "x + 4 = 9 eşitliğinin iki tarafından 4 çıkarırsan x = 5 olur.",
    [
      "x − 3 = 8 ise x kaçtır?",
      "11",
      "5",
      "24",
      "İki tarafa 3 ekle. 8 + 3 = 11.",
    ],
    [
      "3 × x = 18 ise x kaçtır?",
      "6",
      "15",
      "21",
      "İki tarafı 3’e böl. 18 ÷ 3 = 6.",
    ],
  ),
  lesson(
    "water",
    1,
    "Suyun yolculuğu",
    4,
    "Sıvı su buharlaşarak gaz hâline geçer. Su buharı soğuduğunda küçük damlalara dönüşür. Buna yoğuşma denir.",
    "Soğuk bir bardağın dışındaki damlalar, havadaki su buharının soğuk yüzeyde yoğuşmasıyla oluşur.",
    [
      "Islak çamaşırın kurumasında hangi olay etkilidir?",
      "Buharlaşma",
      "Donma",
      "Erime",
      "Sıvı su havaya su buharı olarak karışır.",
    ],
    [
      "Banyodaki aynanın buğulanması hangi olaya örnektir?",
      "Yoğuşma",
      "Kaynama",
      "Erime",
      "Su buharı daha soğuk aynada sıvı damlalara dönüşür.",
    ],
  ),
  lesson(
    "orbit",
    1,
    "Dünya ve Ay",
    5,
    "Dünya kendi ekseni etrafında dönerken Güneş’in çevresinde dolanır. Ay ise Dünya çevresinde dolanır ve Güneş’ten aldığı ışığı yansıtır.",
    "Dünya’nın Güneş’e bakan yüzünde gündüz, diğer yüzünde gece yaşanır.",
    [
      "Gece ve gündüzü hangi hareket oluşturur?",
      "Dünya’nın dönüşü",
      "Ay’ın dolanması",
      "Güneş’in dönüşü",
      "Dünya döndükçe bulunduğumuz yer ışık alan bölgeye girer ve çıkar.",
    ],
    [
      "Ay’ı neden aydınlık görürüz?",
      "Güneş ışığını yansıtır",
      "Kendi ışığını üretir",
      "İçinde lamba vardır",
      "Ay doğal bir ışık kaynağı değildir.",
    ],
  ),
  lesson(
    "density",
    1,
    "Yoğunluk ve yüzme",
    6,
    "Yoğunluk, kütlenin hacme oranıdır. Bir cismin ortalama yoğunluğu sıvının yoğunluğundan küçükse cisim sıvıda yüzer.",
    "20 cm³ hacminde 40 g bir taşın yoğunluğu 40 ÷ 20 = 2 g/cm³ olur.",
    [
      "30 g kütle, 10 cm³ hacim. Yoğunluk kaç g/cm³?",
      "3",
      "20",
      "300",
      "Kütleyi hacme böl. 30 ÷ 10 = 3.",
    ],
    [
      "Yoğunluğu 0,8 g/cm³ olan cisim 1 g/cm³ yoğunluklu suda ne yapar?",
      "Yüzer",
      "Dibe batar",
      "Mutlaka erir",
      "0,8 sayısı 1’den küçük. Erimeyi bu bilgiyle belirleyemeyiz.",
    ],
  ),
  lesson(
    "energy",
    1,
    "Enerjinin dönüşümü",
    7,
    "Hareket eden bir cismin kinetik enerjisi vardır. Yer çekimi alanında yükseltilen cisim enerji depolar. Bu enerji biçimleri birbirine dönüşebilir.",
    "Yokuş aşağı inen bisiklet hızlanır. Sürtünme nedeniyle enerjinin bir bölümü ısıya dönüşür.",
    [
      "Aynı top hangi konumda daha çok çekim potansiyel enerjisine sahiptir?",
      "Yüksek rafta",
      "Yerde",
      "Alçak rafta",
      "Kütle aynıyken yükseklik arttıkça çekim potansiyel enerjisi artar.",
    ],
    [
      "Fren yapan bisikletin kinetik enerjisi nereye gider?",
      "Bir kısmı ısıya dönüşür",
      "Yok olur",
      "Tamamı ışık olur",
      "Fren yüzeyleri sürtünme nedeniyle ısınır.",
    ],
  ),
  lesson(
    "meaning",
    2,
    "Sözcükte anlam",
    4,
    "Sözcüğün cümledeki komşularına bak. Gerçek anlam temel kullanımı, mecaz anlam ise başka bir düşünceyi anlatır.",
    "Sıcak çorba ısıyı, sıcak karşılama samimi davranışı anlatır.",
    [
      "Hangi sözde mecaz anlam var?",
      "Kırıcı söz",
      "Kırık bardak",
      "Kırılan dal",
      "Söz bir nesneyi parçalamıyor, birini üzüyor.",
    ],
    [
      "Hangi kullanım gerçek anlamlıdır?",
      "Tatlı elma",
      "Tatlı sohbet",
      "Tatlı gülüş",
      "Elmanın tadını doğrudan anlatıyor.",
    ],
  ),
  lesson(
    "cause",
    2,
    "Neden ve amaç",
    5,
    "Neden, bir olayın niçin gerçekleştiğini açıklar. Amaç ise ulaşılmak istenen sonucu gösterir.",
    "Yağmur yağdığı için bekledim cümlesi sebep bildirir. Islanmamak için bekledim cümlesinde ise bir hedef vardır.",
    [
      "Hangisi amaç bildiriyor?",
      "Öğrenmek için okudum.",
      "Üşüdüğüm için döndüm.",
      "Hasta olduğumdan gelmedim.",
      "Öğrenmek henüz ulaşılmak istenen sonuç.",
    ],
    [
      "Yol kapandığı için geciktik. Gecikmenin nedeni nedir?",
      "Yolun kapanması",
      "Geç kalmak",
      "Hızlanmak",
      "İlk bölüm gerçekleşen nedeni açıklar.",
    ],
  ),
  lesson(
    "idea",
    2,
    "Ana düşünceyi bul",
    5,
    "Konu, metnin ne hakkında olduğudur. Ana düşünce ise yazarın okuyucuya vermek istediği temel mesajdır.",
    "Her gün birkaç sayfa okumak zamanla çok sayıda kitabı bitirmeyi sağlar. Burada asıl mesaj düzenli okumanın değeridir.",
    [
      "Küçük birikimler zamanla büyük sonuçlar verir. Ana düşünce hangisi?",
      "Az da olsa düzenli biriktirmek etkilidir.",
      "Hemen çok para gerekir.",
      "Bir gün yeterlidir.",
      "Cümle küçük miktarların zaman içindeki etkisini vurguluyor.",
    ],
    [
      "Bir paragrafın konusunu bulmak için hangi soru sorulur?",
      "Neyden söz ediliyor?",
      "Kaç satır var?",
      "Yazar kaç yaşında?",
      "Konu, üzerinde durulan olay veya kavramdır.",
    ],
  ),
  lesson(
    "verbs",
    2,
    "Fiiller ve zaman",
    6,
    "Fiiller iş, oluş veya durum bildirir. Zaman ekleri bu olayın ne zaman gerçekleştiğine dair ipucu verir.",
    "Yazdım geçmişi, yazıyorum şu anı, yazacağım ise geleceği gösterir.",
    [
      "Hangi fiil gelecek zamanı gösterir?",
      "Gideceğiz",
      "Gittik",
      "Gidiyoruz",
      "-ecek eki gelecek zaman bildirir.",
    ],
    [
      "Çocuklar bahçede oynuyor. Fiil hangisi?",
      "Oynuyor",
      "Çocuklar",
      "Bahçede",
      "Oynuyor, yapılan işi bildiriyor.",
    ],
  ),
  lesson(
    "colors",
    3,
    "Renkler ve nesneler",
    4,
    "İngilizcede renk bildiren sözcük çoğunlukla isimden önce gelir. Red kırmızı, green yeşil, blue mavidir.",
    "A blue pencil, mavi bir kalem demektir. A green bag ise yeşil bir çanta anlamına gelir.",
    [
      "Kırmızı bir top nasıl söylenir?",
      "A red ball",
      "A blue ball",
      "A green ball",
      "Red, kırmızı anlamına gelir.",
    ],
    [
      "A green apple hangi renktir?",
      "Yeşil",
      "Mavi",
      "Kırmızı",
      "Green, yeşil demektir.",
    ],
  ),
  lesson(
    "time",
    3,
    "Saati söyle",
    5,
    "Tam saatlerde o’clock, buçuklarda half past kullanılır. Quarter past ise saatin çeyrek geçtiğini anlatır.",
    "It is half past two, saat iki buçuk demektir.",
    [
      "It is three o’clock. Saat kaç?",
      "03.00",
      "03.30",
      "03.15",
      "O’clock tam saati gösterir.",
    ],
    [
      "Saat altı buçuk nasıl söylenir?",
      "Half past six",
      "Quarter past six",
      "Six o’clock",
      "Half past, yarım saatin geçtiğini belirtir.",
    ],
  ),
  lesson(
    "routine",
    3,
    "Günlük rutinler",
    6,
    "Simple present alışkanlıkları anlatır. I ve they ile fiil yalın kullanılır. He ve she ile çoğu fiile -s eklenir.",
    "I read every day. She reads every day. İki kişi de her gün okur.",
    [
      "She ... tennis on Sundays.",
      "plays",
      "play",
      "playing",
      "She tekil olduğu için play fiiline -s eklenir.",
    ],
    [
      "They ... to school by bus.",
      "go",
      "goes",
      "going",
      "They ile geniş zamanda go yalın kullanılır.",
    ],
  ),
  lesson(
    "directions",
    3,
    "Yol tarif et",
    5,
    "Turn left sola dön, turn right sağa dön, go straight ise düz git anlamına gelir.",
    "Go straight and turn left komutu önce düz gitmeni, sonra sola dönmeni ister.",
    [
      "Sağa dön komutu hangisi?",
      "Turn right",
      "Turn left",
      "Go straight",
      "Right burada sağ yönünü belirtir.",
    ],
    [
      "Go straight ne demektir?",
      "Düz git",
      "Sola dön",
      "Geri dön",
      "Straight yönünü değiştirmeden ilerlemeyi anlatır.",
    ],
  ),
  lesson(
    "compass",
    4,
    "Yönler ve pusula",
    4,
    "Kuzey, güney, doğu ve batı dört ana yöndür. Kuzeye bakarken sağ tarafın doğu, sol tarafın batıdır.",
    "Kuzeyi yukarı gösteren bir haritada sağa doğru ilerlersen doğuya gidersin.",
    [
      "Kuzeyin karşısı hangi yön?",
      "Güney",
      "Doğu",
      "Batı",
      "Kuzey ile güney zıt yönlerdir.",
    ],
    [
      "Doğuya bakan birinin solunda hangi yön bulunur?",
      "Kuzey",
      "Güney",
      "Batı",
      "Doğu yönünden çeyrek tur sola dönünce kuzeye bakarsın.",
    ],
  ),
  lesson(
    "timeline",
    4,
    "Zaman çizelgesi",
    5,
    "Olayları gerçekleşme sırasına göre dizmeye kronoloji denir. Bir zaman çizelgesinde yıllar arasındaki fark geçen süreyi gösterir.",
    "2000’de başlayan, 2008’de aynı gün biten bir çalışma 8 yıl sürer.",
    [
      "Hangi yıl daha öncedir?",
      "1919",
      "1923",
      "1938",
      "Bu tarihler arasında sayı değeri en küçük olan yıl önce gelir.",
    ],
    ["1995’ten 2015’e kaç yıl geçti?", "20", "10", "30", "2015 − 1995 = 20."],
  ),
  lesson(
    "land",
    4,
    "Doğal ve beşerî çevre",
    5,
    "Doğal unsurlar doğadaki süreçlerle oluşur. İnsanların yaptığı köprü, yol ve bina gibi yapılar beşerî unsurlardır.",
    "Nehir doğal, üzerinden geçen köprü beşerî bir unsurdur.",
    [
      "Hangisi doğal bir unsurdur?",
      "Vadi",
      "Tünel",
      "Baraj",
      "Vadi doğadaki aşınma süreçleriyle şekillenir.",
    ],
    [
      "Hangisi beşerî unsurdur?",
      "Demir yolu",
      "Dağ",
      "Şelale",
      "Demir yolu insanlar tarafından inşa edilir.",
    ],
  ),
  lesson(
    "source",
    4,
    "Kaynakları değerlendir",
    6,
    "Bir bilgiyi değerlendirirken yazarı, tarihi ve dayandığı kanıtları incele. Aynı iddiayı birbirinden bağımsız kaynaklarda karşılaştır.",
    "Bir paylaşımın çok beğenilmesi iddianın doğruluğunu kanıtlamaz. Verinin ilk yayımlandığı belgeye bakabilirsin.",
    [
      "Hangi özellik bir iddiayı kontrol etmeyi kolaylaştırır?",
      "Veriye bağlantı",
      "Büyük harfler",
      "Çok sayıda beğeni",
      "Veriye ulaşınca sonucu kontrol edebilirsin.",
    ],
    [
      "Aynı metni kopyalayan iki sayfa kaç bağımsız kaynağa dayanıyor?",
      "Bir",
      "İki",
      "Dört",
      "Kopya sayısı kanıt sayısını artırmaz.",
    ],
  ),
  lesson(
    "steps",
    5,
    "Algoritma kur",
    4,
    "Bir hedefe ulaşmak için sırayla uygulanan açık ve sonlu adımlara algoritma denir. Bir adımın çıktısı bir sonraki adımın girdisi olabilir.",
    "Bir robot 2 kare ileri, sonra 1 kare sağa giderse başladığı sütunun bir sağında biter.",
    [
      "3 ile başla, 2 ekle, sonra ikiyle çarp. Sonuç?",
      "10",
      "8",
      "7",
      "Önce 3 + 2 = 5. Sonra 5 × 2 = 10.",
    ],
    [
      "Bir komut belirsizse ne yapabilirsin?",
      "Mesafeyi ve yönü belirtirim",
      "Daha hızlı okurum",
      "Adımı rastgele seçerim",
      "İleri git yerine iki kare ileri git daha açıktır.",
    ],
  ),
  lesson(
    "loop",
    5,
    "Döngüler",
    5,
    "Döngü bir komutu veya komut grubunu tekrarlar. Kaç tekrar yapıldığını ve her tekrardaki değişimi ayrı takip et.",
    "Dört kez iki adım ilerle komutu toplam sekiz adım ilerletir.",
    [
      "3 kez 5 yıldız çiz. Kaç yıldız olur?",
      "15",
      "8",
      "10",
      "Her turda 5 yıldız, 3 turda 15 yıldız.",
    ],
    [
      "0’dan başlayıp 4 kez 3 eklersek nerede biteriz?",
      "12",
      "7",
      "9",
      "0 → 3 → 6 → 9 → 12.",
    ],
  ),
  lesson(
    "branch",
    5,
    "Koşullu kararlar",
    6,
    "Bir koşul doğruysa bir komut, yanlışsa başka bir komut çalışabilir. Sınır değerlerini özellikle kontrol et.",
    "Sayı 10’dan büyükse mavi, değilse sarı kuralında 10 sayısı sarıdır.",
    [
      "Puan en az 5 ise yıldız ver. 5 puan ne kazandırır?",
      "Yıldız",
      "Hiçbir şey",
      "İki yıldız",
      "En az 5 ifadesi 5’i de kapsar.",
    ],
    [
      "Sayı çiftse sağa, değilse sola git. 7 için yön nedir?",
      "Sol",
      "Sağ",
      "Düz",
      "7 tek sayıdır, dolayısıyla ikinci komut uygulanır.",
    ],
  ),
  lesson(
    "binary",
    5,
    "İkili sayılar",
    7,
    "İkili sistem yalnız 0 ve 1 kullanır. Basamaklar sağdan sola 1, 2, 4, 8 biçiminde iki katına çıkar.",
    "101 sayısının değeri 1 × 4 + 0 × 2 + 1 × 1 = 5 olur.",
    [
      "İkili 110 hangi sayıya eşit?",
      "6",
      "3",
      "5",
      "4 ve 2 basamakları açık. 4 + 2 = 6.",
    ],
    [
      "İkili 1000 hangi sayıya eşit?",
      "8",
      "4",
      "10",
      "Sağdan dördüncü basamağın değeri 8.",
    ],
  ),
];
export const catalogue = [
  ...lessons.map((l, i) => ({
    id: l.id,
    title: l.title,
    subject: 0,
    level: 5,
    minutes: l.minutes,
    core: i,
    length: l.questions.length,
  })),
  ...topics.map((l) => ({ ...l, length: l.questions.length, core: -1 })),
];
export function suggestions(prefs?: Preferences | null) {
  const grade = prefs?.grade ?? 5;
  const interests = prefs?.interests ?? [];
  const weight = (t: Topic) =>
    Math.abs(t.level - grade) -
    (interests.some((i) =>
      [
        ["sports"],
        ["nature", "space"],
        ["art"],
        ["music"],
        ["nature"],
        ["tech", "games"],
      ][t.subject].includes(i),
    )
      ? 2
      : 0);
  return [...topics].sort((a, b) => weight(a) - weight(b));
}

export type Practice = {
  best: Record<string, number>;
  drafts: Record<string, number[]>;
  bookmarks: string[];
  games: Record<string, number>;
  recent?: string;
};
export const blankPractice = (): Practice => ({
  best: {},
  drafts: {},
  bookmarks: [],
  games: {},
});
export function restorePractice(value?: Practice): Practice {
  const data = blankPractice();
  for (const t of topics) {
    const best = value?.best?.[t.id],
      answers = value?.drafts?.[t.id];
    if (
      best !== undefined &&
      Number.isInteger(best) &&
      best >= 0 &&
      best <= t.questions.length
    )
      data.best[t.id] = best;
    if (
      Array.isArray(answers) &&
      answers.length <= t.questions.length &&
      answers.every(
        (n, i) =>
          Number.isInteger(n) && n >= 0 && n < t.questions[i].options.length,
      )
    )
      data.drafts[t.id] = answers;
  }
  for (const t of catalogue) {
    if (value?.recent === t.id) data.recent = t.id;
    if (Array.isArray(value?.bookmarks) && value.bookmarks.includes(t.id))
      data.bookmarks.push(t.id);
  }
  for (const key of ["orbit", "robot", "cubes"]) {
    const n = value?.games?.[key];
    if (n !== undefined && Number.isInteger(n) && n >= 0 && n <= 5)
      data.games[key] = n;
  }
  return data;
}
export function respond(p: Practice, t: Topic, choice: number): Practice {
  const row = p.drafts[t.id] ?? [];
  if (!Number.isInteger(choice) || !t.questions[row.length]?.options[choice])
    return p;
  const next = [...row, choice];
  const complete = next.length === t.questions.length;
  const score = next.filter((a, i) => a === t.questions[i].correct).length;
  return {
    ...p,
    recent: t.id,
    drafts: { ...p.drafts, [t.id]: next },
    best: complete
      ? { ...p.best, [t.id]: Math.max(p.best[t.id] ?? 0, score) }
      : p.best,
  };
}
export function learningOverview(
  p: Practice,
  scores: Record<string, number>,
  nextIndex: number,
  prefs?: Preferences | null,
) {
  const finished = { ...p.best, ...scores };
  const count = Object.keys(finished).length;
  const pending =
    topics.find(
      (t) =>
        t.id === p.recent && (p.drafts[t.id]?.length ?? 0) < t.questions.length,
    ) ??
    topics.find(
      (t) => p.drafts[t.id] && p.drafts[t.id].length < t.questions.length,
    );
  const recommendations = suggestions(prefs).filter(
    (t) => finished[t.id] === undefined,
  );
  const next =
    pending ??
    (nextIndex < 0 || (prefs && !p.recent && count === 0)
      ? recommendations[0]
      : undefined);
  const earned = Object.values(finished).reduce((a, b) => a + b, 0);
  const questions =
    lessons.reduce(
      (a, l) => a + (scores[l.id] !== undefined ? l.questions.length : 0),
      0,
    ) +
    topics.reduce(
      (a, t) => a + (p.best[t.id] !== undefined ? t.questions.length : 0),
      0,
    );
  return {
    finished,
    recommendations,
    count,
    next,
    pending,
    earned,
    questions,
    percentage: Math.round((100 * count) / catalogue.length),
    games: Object.keys(p.games).length,
  };
}
