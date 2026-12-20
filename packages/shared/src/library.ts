import { lessons } from "./lessons";
import type { Preferences } from "./learning";
import { gradeContent } from "./content";

// Stable ids keep local progress independent of the sorting and filtering of the catalogue.
export const subjects = [
  "Matematik",
  "Fen bilimleri",
  "Türkçe",
  "İngilizce",
  "Sosyal bilgiler",
  "Kodlama",
  "Hayat bilgisi",
  "İnkılap tarihi",
] as const;
export const swatches = [
  ["#ffead1", "#944607"],
  ["#d6f5eb", "#00614c"],
  ["#ffdfeb", "#94345b"],
  ["#e3e8ff", "#384b9f"],
  ["#d6effe", "#205478"],
  ["#ece2ff", "#61398f"],
  ["#fff1c2", "#765400"],
  ["#ffe1dc", "#9b2c1f"],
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
  // 2. sınıf
  lesson(
    "g2-abc",
    2,
    "Alfabetik sıralama",
    2,
    "Alfabemizde 29 harf vardır. Sözcükleri sözlükteki gibi sıralarken ilk harflerine bakarız. İlk harfler aynıysa ikinci harfe geçeriz.",
    "elma, armut, kiraz sözcüklerini sıralayalım: armut, elma, kiraz. A harfi E’den, E harfi de K’den önce gelir.",
    [
      "Alfabede B harfinden hemen sonra hangi harf gelir?",
      "C",
      "Ç",
      "D",
      "Alfabe A, B, C, Ç, D diye başlar. B’den sonra C gelir.",
    ],
    [
      "Hangi sözcük alfabetik sırada en önce gelir?",
      "ayva",
      "kalem",
      "top",
      "A harfi, K ve T harflerinden önce gelir.",
    ],
    [
      "‘masa’ ve ‘mavi’ sözcüklerinin ilk iki harfi aynı. Hangisi önce gelir?",
      "masa",
      "mavi",
      "İkisi aynı sırada",
      "Üçüncü harflere bakarız: s ve v. Alfabede S, V’den önce gelir.",
    ],
  ),
  lesson(
    "g2-synonym",
    2,
    "Eş ve zıt anlamlı sözcükler",
    2,
    "Yazılışı farklı, anlamı aynı sözcüklere eş anlamlı denir: okul ve mektep. Anlamca birbirinin karşıtı olan sözcüklere zıt anlamlı denir: uzun ve kısa.",
    "‘Ece bugün çok sevinçliydi.’ cümlesindeki ‘sevinçli’ sözcüğünün zıt anlamlısı ‘üzgün’dür.",
    [
      "‘Cevap’ sözcüğünün eş anlamlısı hangisidir?",
      "yanıt",
      "soru",
      "sözcük",
      "Cevap ve yanıt aynı anlama gelir.",
    ],
    [
      "‘Sıcak’ sözcüğünün zıt anlamlısı hangisidir?",
      "soğuk",
      "ılık",
      "yakın",
      "Sıcak ve soğuk birbirinin karşıtıdır. Ilık ikisinin arasıdır.",
    ],
    [
      "Hangi ikili eş anlamlıdır?",
      "kırmızı – al",
      "büyük – küçük",
      "gece – gündüz",
      "Al, kırmızı demektir. Diğer ikililer zıt anlamlıdır.",
    ],
  ),
  lesson(
    "g2-punct",
    2,
    "Nokta, soru ve ünlem",
    2,
    "Cümleler büyük harfle başlar. Bilgi veren cümlenin sonuna nokta (.), soru soran cümlenin sonuna soru işareti (?), sevinç, korku ya da şaşkınlık anlatan cümlenin sonuna ünlem (!) koyarız.",
    "Bugün hava güneşli. Parka gidelim mi? Ne güzel bir gün!",
    [
      "‘Okula ne zaman gideceğiz’ cümlesinin sonuna hangi işaret gelir?",
      "?",
      ".",
      "!",
      "Bu cümle bir soru soruyor. Sonuna soru işareti koyarız.",
    ],
    [
      "‘Eyvah, sütüm döküldü’ cümlesinin sonuna hangi işaret gelir?",
      "!",
      "?",
      ".",
      "Cümle şaşkınlık ve üzüntü anlatıyor. Sonuna ünlem koyarız.",
    ],
    [
      "Hangi cümle doğru yazılmıştır?",
      "Kedim bahçede uyuyor.",
      "kedim bahçede uyuyor.",
      "Kedim bahçede uyuyor?",
      "Cümle büyük harfle başlar. Bilgi veren cümle noktayla biter.",
    ],
  ),
  lesson(
    "g2-reading",
    2,
    "Okuduğunu anlama",
    2,
    "Bir metni anlamak için ‘Kim? Ne yaptı? Nerede? Ne zaman? Neden?’ sorularını sorarız. Yanıtları metnin içinde ararız.",
    "‘Ece sabah erken bahçeye çıktı. Hava çok sıcak olduğu için kuşlara su koydu.’ Kim? Ece. Ne yaptı? Kuşlara su koydu. Neden? Hava sıcaktı.",
    [
      "‘Ali cumartesi günü dedesiyle balık tutmaya gitti.’ Ali kiminle gitti?",
      "Dedesiyle",
      "Babasıyla",
      "Arkadaşıyla",
      "Metinde ‘dedesiyle’ yazıyor.",
    ],
    [
      "‘Zeynep yağmur yağdığı için şemsiyesini aldı.’ Zeynep şemsiyesini neden aldı?",
      "Yağmur yağdığı için",
      "Hava güneşli olduğu için",
      "Okul kapalı olduğu için",
      "Neden sorusunun yanıtı ‘için’ sözcüğünden önce yazıyor.",
    ],
    [
      "‘Akşam olunca kuşlar yuvalarına döndü.’ Kuşlar ne zaman yuvalarına döndü?",
      "Akşam olunca",
      "Sabah erkenden",
      "Öğle vakti",
      "Ne zaman sorusunun yanıtı ‘akşam olunca’dır.",
    ],
  ),
  lesson(
    "g2-hundred",
    0,
    "100’e kadar sayılar",
    2,
    "İki basamaklı sayılarda soldaki basamak onlar, sağdaki basamak birler basamağıdır. 47 sayısında 4 onluk ve 7 birlik vardır.",
    "4 deste kalem ve 7 tek kalem: 40 + 7 = 47 kalem.",
    [
      "63 sayısında kaç onluk vardır?",
      "6",
      "3",
      "9",
      "Onlar basamağındaki rakam 6’dır. Yani 6 onluk vardır.",
    ],
    [
      "5 onluk ve 8 birlik hangi sayıyı oluşturur?",
      "58",
      "85",
      "13",
      "50 + 8 = 58.",
    ],
    [
      "Hangi sayı 70’ten büyük, 80’den küçüktür?",
      "74",
      "68",
      "81",
      "74, 70 ile 80 arasındadır.",
    ],
  ),
  lesson(
    "g2-skip",
    0,
    "Ritmik sayma",
    2,
    "Ritmik saymada sayılar eşit adımlarla artar ya da azalır. İkişer, beşer, onar sayabiliriz.",
    "Beşer ileri sayalım: 5, 10, 15, 20, 25…",
    [
      "2, 4, 6, 8, … Sıradaki sayı hangisidir?",
      "10",
      "9",
      "12",
      "Sayılar ikişer artıyor. 8 + 2 = 10.",
    ],
    [
      "Onar sayarken 30’dan sonra hangi sayı gelir?",
      "40",
      "31",
      "50",
      "30 + 10 = 40.",
    ],
    [
      "50, 45, 40, … Beşer geri sayıyoruz. Sıradaki sayı hangisidir?",
      "35",
      "30",
      "39",
      "40 − 5 = 35.",
    ],
  ),
  lesson(
    "g2-add",
    0,
    "Eldeli toplama",
    2,
    "Toplarken önce birlikleri toplarız. Birliklerin toplamı 10 ya da daha fazlaysa 1 onluğu onlar basamağına elde olarak aktarırız.",
    "38 + 25: 8 + 5 = 13. 3’ü yazarız, 1 onluğu aktarırız. 3 + 2 + 1 = 6. Sonuç 63.",
    [
      "27 + 15 kaçtır?",
      "42",
      "32",
      "312",
      "7 + 5 = 12. 2’yi yaz, 1 elde. 2 + 1 + 1 = 4. Sonuç 42.",
    ],
    [
      "Elif’in 34 bilyesi vardı. 18 bilye daha aldı. Kaç bilyesi oldu?",
      "52",
      "42",
      "16",
      "4 + 8 = 12. 2’yi yaz, 1 elde. 3 + 1 + 1 = 5. Sonuç 52.",
    ],
    [
      "46 + 46 kaçtır?",
      "92",
      "82",
      "812",
      "6 + 6 = 12. 2’yi yaz, 1 elde. 4 + 4 + 1 = 9. Sonuç 92.",
    ],
  ),
  lesson(
    "g2-sub",
    0,
    "Onluk bozarak çıkarma",
    2,
    "Birler basamağındaki sayı yetmiyorsa onlar basamağından 1 onluğu bozar, 10 birlik olarak birler basamağına ekleriz.",
    "52 − 17: 2’den 7 çıkmaz. 1 onluğu bozarız: 12 − 7 = 5. Kalan 4 onluktan 1 onluk çıkarırız: 3. Sonuç 35.",
    [
      "41 − 16 kaçtır?",
      "25",
      "35",
      "27",
      "11 − 6 = 5. Kalan 3 onluktan 1 onluk çıkar: 2. Sonuç 25.",
    ],
    [
      "Sınıfta 30 öğrenci var. 12’si teneffüse çıktı. Sınıfta kaç öğrenci kaldı?",
      "18",
      "22",
      "42",
      "30 − 12 = 18.",
    ],
    [
      "Hangi işlemde onluk bozmak gerekir?",
      "63 − 28",
      "65 − 23",
      "48 − 16",
      "3’ten 8 çıkmaz. Diğer işlemlerde birlikler yeterlidir.",
    ],
  ),
  lesson(
    "g2-times",
    0,
    "Çarpma: tekrarlı toplama",
    2,
    "Aynı sayıyı tekrar tekrar topladığımızda çarpma işlemini kullanabiliriz. 3 + 3 + 3 + 3 = 4 × 3 = 12.",
    "Her tabakta 2 elma var. 5 tabakta 2 + 2 + 2 + 2 + 2 = 5 × 2 = 10 elma olur.",
    [
      "4 + 4 + 4 toplamı hangi çarpma işlemine eşittir?",
      "3 × 4",
      "4 × 4",
      "3 + 4",
      "4 sayısı 3 kez toplanmış. Bu 3 × 4 demektir.",
    ],
    [
      "Bir bisikletin 2 tekerleği var. 4 bisikletin kaç tekerleği vardır?",
      "8",
      "6",
      "42",
      "2 + 2 + 2 + 2 = 4 × 2 = 8.",
    ],
    ["5 × 3 kaçtır?", "15", "8", "53", "5 kez 3: 3 + 3 + 3 + 3 + 3 = 15."],
  ),
  lesson(
    "g2-shapes",
    0,
    "Geometrik şekiller",
    2,
    "Üçgenin 3 kenarı ve 3 köşesi vardır. Karenin ve dikdörtgenin 4 kenarı ve 4 köşesi vardır. Karenin bütün kenarları eşittir. Çemberin köşesi yoktur.",
    "Pencereler çoğunlukla dikdörtgen, duvar saatinin çevresi çember biçimindedir.",
    [
      "Hangi şeklin 3 kenarı vardır?",
      "Üçgen",
      "Kare",
      "Çember",
      "Üçgen adını üç kenarından alır.",
    ],
    [
      "Bir karenin kaç köşesi vardır?",
      "4",
      "3",
      "5",
      "Karenin 4 kenarı ve 4 köşesi vardır.",
    ],
    [
      "Hangi şeklin köşesi yoktur?",
      "Çember",
      "Dikdörtgen",
      "Üçgen",
      "Çember kapalı ve eğri bir çizgidir. Köşesi yoktur.",
    ],
  ),
  lesson(
    "g2-money",
    0,
    "Paralarımız",
    2,
    "Paramızın birimi Türk lirasıdır. 1 lira 100 kuruştur. Para üstünü bulmak için verdiğimiz paradan ürünün fiyatını çıkarırız.",
    "15 liralık kitap için 20 lira verirsek 20 − 15 = 5 lira para üstü alırız.",
    ["1 lira kaç kuruştur?", "100", "10", "50", "1 Türk lirası 100 kuruştur."],
    [
      "10 liralık defter için 50 lira verdin. Ne kadar para üstü alırsın?",
      "40 lira",
      "60 lira",
      "50 lira",
      "50 − 10 = 40.",
    ],
    [
      "İki tane 5 lira kaç lira eder?",
      "10 lira",
      "55 lira",
      "25 lira",
      "5 + 5 = 10.",
    ],
  ),
  lesson(
    "g2-clock",
    0,
    "Saati okuyalım",
    2,
    "Saatteki kısa ok akreptir ve saati gösterir. Uzun ok yelkovandır ve dakikayı gösterir. Yelkovan 12’deyse saat tamdır, 6’daysa buçuktur.",
    "Akrep 3’te, yelkovan 12’de ise saat üçtür. Akrep 3 ile 4 arasında, yelkovan 6’da ise saat üç buçuktur.",
    [
      "Yelkovan 12’de, akrep 8’de. Saat kaçtır?",
      "Sekiz",
      "On iki",
      "Sekiz buçuk",
      "Yelkovan 12’deyse saat tamdır. Akrep 8’i gösteriyor.",
    ],
    [
      "Yelkovan 6’yı gösteriyorsa saat…",
      "buçuktur",
      "tamdır",
      "çeyrek geçiyordur",
      "Yelkovan 6’dayken yarım saat geçmiştir.",
    ],
    ["1 saat kaç dakikadır?", "60", "100", "30", "1 saat 60 dakikadır."],
  ),
  lesson(
    "g2-school",
    6,
    "Okulda kurallar",
    2,
    "Okulda herkesin rahat ve güvende olması için kurallar vardır. Söz almak için parmak kaldırır, sırayla konuşur, okul eşyalarını özenle kullanırız.",
    "Kütüphanede sessiz oluruz. Böylece arkadaşlarımız dikkatle okuyabilir.",
    [
      "Derste söz almak istiyorsan ne yaparsın?",
      "Parmak kaldırırım",
      "Yüksek sesle bağırırım",
      "Arkadaşımın sözünü keserim",
      "Parmak kaldırıp sıramızı bekleriz.",
    ],
    [
      "Koridorda nasıl yürümeliyiz?",
      "Sakin ve sağdan",
      "Koşarak",
      "Arkadaşlarımızı iterek",
      "Sakin yürümek kazaları önler.",
    ],
    [
      "Kütüphaneden aldığın kitabı ne yaparsın?",
      "Zamanında ve temiz geri veririm",
      "Sayfalarını keserim",
      "Hiç geri getirmem",
      "Kitabı başka arkadaşlarımız da okuyacak.",
    ],
  ),
  lesson(
    "g2-food",
    6,
    "Sağlıklı beslenme",
    2,
    "Sağlıklı büyümek için farklı besinlerden yeterince yemeliyiz. Kahvaltı günün önemli öğünüdür. Bol su içer, şekerli yiyecekleri az tüketiriz.",
    "Peynir, yumurta, domates ve tam buğday ekmeğiyle yapılan kahvaltı bizi öğlene kadar enerjik tutar.",
    [
      "Hangisi daha sağlıklı bir ara öğündür?",
      "Elma ve ceviz",
      "Gazlı içecek",
      "Şekerleme",
      "Meyve ve kuruyemiş vücudumuza gereken besinleri verir.",
    ],
    [
      "Yemekten önce ne yapmalıyız?",
      "Ellerimizi sabunla yıkarız",
      "Oyun oynarız",
      "Televizyonu açarız",
      "Sabunla yıkamak ellerimizdeki mikropları temizler.",
    ],
    [
      "Susadığımızda en iyi içecek hangisidir?",
      "Su",
      "Kola",
      "Şekerli şerbet",
      "Su vücudumuz için en sağlıklı içecektir.",
    ],
  ),
  lesson(
    "g2-traffic",
    6,
    "Trafikte güvenlik",
    2,
    "Karşıdan karşıya yaya geçidinden ve yayalar için yeşil ışık yanınca geçeriz. Önce sola, sonra sağa, sonra yeniden sola bakarız. Araçta emniyet kemerimizi takarız.",
    "Trafik ışığında kırmızı ‘dur’, sarı ‘hazırlan’, yeşil ‘geç’ demektir.",
    [
      "Yayalar için kırmızı ışık ne demektir?",
      "Dur",
      "Geç",
      "Koş",
      "Kırmızı ışıkta beklemeliyiz.",
    ],
    [
      "Karşıdan karşıya nereden geçmeliyiz?",
      "Yaya geçidinden",
      "İki araç arasından",
      "Virajdan",
      "Yaya geçidi yayalar için ayrılmış güvenli yerdir.",
    ],
    [
      "Otomobile bindiğimizde ilk ne yaparız?",
      "Emniyet kemerini takarız",
      "Camdan sarkarız",
      "Sürücüyle şakalaşırız",
      "Emniyet kemeri bizi kazalarda korur.",
    ],
  ),
  lesson(
    "g2-holidays",
    6,
    "Millî bayramlarımız",
    2,
    "Millî bayramlarda ülkemizin önemli günlerini kutlarız. 23 Nisan Ulusal Egemenlik ve Çocuk Bayramı, 19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı, 30 Ağustos Zafer Bayramı, 29 Ekim Cumhuriyet Bayramı’dır.",
    "23 Nisan 1920’de Türkiye Büyük Millet Meclisi açıldı. Atatürk bu bayramı çocuklara armağan etti.",
    [
      "Atatürk’ün çocuklara armağan ettiği bayram hangisidir?",
      "23 Nisan",
      "30 Ağustos",
      "29 Ekim",
      "23 Nisan Ulusal Egemenlik ve Çocuk Bayramı’dır.",
    ],
    [
      "Cumhuriyet Bayramı hangi gün kutlanır?",
      "29 Ekim",
      "19 Mayıs",
      "23 Nisan",
      "Cumhuriyet 29 Ekim 1923’te ilan edildi.",
    ],
    [
      "19 Mayıs hangi bayramdır?",
      "Atatürk’ü Anma, Gençlik ve Spor Bayramı",
      "Zafer Bayramı",
      "Cumhuriyet Bayramı",
      "19 Mayıs gençlere armağan edilen bayramdır.",
    ],
  ),
  lesson(
    "g2-nature",
    6,
    "Doğayı koruyalım",
    2,
    "Doğayı korumak için suyu ve elektriği tasarruflu kullanır, atıkları ayırırız. Kâğıt, plastik, cam ve metal geri dönüştürülerek yeniden kullanılabilir.",
    "Boş su şişesini plastik atık kutusuna atarsak yeni bir ürüne dönüşebilir.",
    [
      "Dişlerimizi fırçalarken musluğu ne yaparız?",
      "Kapatırız",
      "Açık bırakırız",
      "Sonuna kadar açarız",
      "Musluğu kapatmak suyu boşa harcamamızı önler.",
    ],
    [
      "Eski gazeteyi hangi kutuya atarız?",
      "Kâğıt atık kutusuna",
      "Cam atık kutusuna",
      "Pil toplama kutusuna",
      "Gazete kâğıttır. Kâğıt geri dönüştürülebilir.",
    ],
    [
      "Odadan çıkarken ne yapmalıyız?",
      "Işığı kapatırız",
      "Işığı açık bırakırız",
      "Televizyonu açarız",
      "Boşa yanan lamba elektrik harcar.",
    ],
  ),
  lesson(
    "g2-hello",
    3,
    "Selamlaşma",
    2,
    "İngilizcede selam vermek için ‘Hello!’ ya da ‘Hi!’ deriz. Vedalaşırken ‘Goodbye!’ ya da ‘Bye!’ deriz. Adımızı söylerken ‘I am Ayşe.’ deriz.",
    "— Hello! I am Can. — Hi, Can! I am Elif.",
    [
      "‘Goodbye!’ ne anlama gelir?",
      "Hoşça kal!",
      "Merhaba!",
      "Teşekkürler!",
      "Goodbye vedalaşırken söylenir.",
    ],
    [
      "Tanışırken adını nasıl söylersin?",
      "I am Deniz.",
      "Goodbye, Deniz.",
      "Thank you, Deniz.",
      "‘I am’ ‘ben …’ demektir.",
    ],
    [
      "‘Merhaba!’ demek için hangisini kullanırız?",
      "Hello!",
      "Bye!",
      "Sorry!",
      "Hello, merhaba demektir.",
    ],
  ),
  lesson(
    "g2-numbers",
    3,
    "Sayılar (1–10)",
    2,
    "one 1, two 2, three 3, four 4, five 5, six 6, seven 7, eight 8, nine 9, ten 10.",
    "I have two hands and ten fingers. (İki elim ve on parmağım var.)",
    ["‘Three’ hangi sayıdır?", "3", "2", "8", "Three üç demektir."],
    [
      "7 sayısı İngilizcede nasıl söylenir?",
      "seven",
      "six",
      "nine",
      "Seven yedi demektir.",
    ],
    [
      "two + three = ?",
      "five",
      "four",
      "ten",
      "2 + 3 = 5. Beş İngilizcede five’dır.",
    ],
  ),
  lesson(
    "g2-colours",
    3,
    "Renkler",
    2,
    "red kırmızı, blue mavi, yellow sarı, green yeşil, orange turuncu, pink pembe, white beyaz, black siyah.",
    "The sun is yellow. The sky is blue. (Güneş sarı. Gökyüzü mavi.)",
    [
      "‘Green’ hangi renktir?",
      "Yeşil",
      "Kırmızı",
      "Mor",
      "Green yeşil demektir.",
    ],
    [
      "Olgun domates genellikle hangi renktir?",
      "red",
      "blue",
      "black",
      "Olgun domates kırmızıdır. Kırmızı İngilizcede red’dir.",
    ],
    [
      "‘Beyaz’ İngilizcede nasıl söylenir?",
      "white",
      "yellow",
      "pink",
      "White beyaz demektir.",
    ],
  ),
  lesson(
    "g2-animals",
    3,
    "Hayvanlar",
    2,
    "cat kedi, dog köpek, bird kuş, fish balık, rabbit tavşan, cow inek, duck ördek.",
    "A fish can swim. A bird can fly. (Balık yüzebilir. Kuş uçabilir.)",
    ["‘Cat’ hangi hayvandır?", "Kedi", "Köpek", "Kuş", "Cat kedi demektir."],
    [
      "Hangi hayvan uçabilir?",
      "bird",
      "fish",
      "cow",
      "Bird kuş demektir. Kuşlar uçabilir.",
    ],
    [
      "‘Tavşan’ İngilizcede nasıl söylenir?",
      "rabbit",
      "duck",
      "dog",
      "Rabbit tavşan demektir.",
    ],
  ),
  // Topics for the remaining units, one file per grade under ./content.
  ...gradeContent.flatMap(([level, rows]) =>
    rows.map(([id, subject, , title, intro, example, ...cards]) =>
      lesson(id, subject, title, level, intro, example, ...cards),
    ),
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
export function suggestions(prefs?: Preferences | null, level?: number) {
  const grade = level ?? prefs?.grade ?? 5;
  const interests = prefs?.interests ?? [];
  const weight = (t: Topic) =>
    Math.abs(t.level - Math.min(grade, 8)) * 3 -
    (interests.some((i) =>
      [
        ["sports"],
        ["nature", "space"],
        ["art"],
        ["music"],
        ["nature"],
        ["tech", "games"],
        ["nature"],
        [],
      ][t.subject]?.includes(i),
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
  // Grade chosen on this device when no learning profile provides one.
  grade?: number;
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
  const grade = value?.grade;
  if (
    grade !== undefined &&
    Number.isInteger(grade) &&
    grade >= 1 &&
    grade <= 12
  )
    data.grade = grade;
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
  level?: number,
) {
  const grade = level ?? prefs?.grade;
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
  const recommendations = suggestions(prefs, grade).filter(
    (t) => finished[t.id] === undefined,
  );
  const next =
    pending ??
    (nextIndex < 0 ||
    (grade !== undefined && Math.min(grade, 8) !== 5) ||
    (prefs && !p.recent && count === 0)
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
    // Progress within the learner's own grade.
    ...(() => {
      const scope = catalogue.filter(
        (t) => grade !== undefined && t.level === Math.min(grade, 8),
      );
      const done = scope.filter((t) => finished[t.id] !== undefined).length;
      return {
        inGrade: done,
        gradeTotal: scope.length,
        gradePercentage: scope.length
          ? Math.round((100 * done) / scope.length)
          : 0,
      };
    })(),
    games: Object.keys(p.games).length,
  };
}
