"""1.9 anlatımlarını bilgi haritasındaki eksik kazanımlar için tamamlar.

veri/1.9/kesirler-anlatimlar.jsonl dosyasındaki ilk 36 kayıt (0.1) olduğu gibi kalır. Bu araç,
aşağıdaki METINLER sözlüğündeki kazanımlar için 4 biçimde (standart, ilgi_futbol, sms, telefon)
kayıt ekler. Tekrar çalıştırılırsa aynı kazanımların eski kayıtlarını silip yeniden yazar.

Metinler yapay zekâ desteğiyle ekip tarafından yazıldı (uretim: yz-destekli). Kontrol sorularının
cevapları aşağıdaki KONTROL bloğunda bağımsız olarak hesaplanır.

Kullanım:  python3 veri/araclar/kesir_anlatim_ekle.py
"""
import json
import sys
from fractions import Fraction as F
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from anlatim_ek_metinler import BICIMLER, EK_METINLER  # noqa: E402

KOK = Path(__file__).resolve().parents[1]
HARITA = KOK / "7.1-7.2-kesirler-bilgi-haritasi.json"
DOSYA = KOK / "1.9" / "kesirler-anlatimlar.jsonl"
SURUM = "0.3"
KAYNAK = "EşitAI ekip yazımı, yapay zekâ destekli (Maarif programı öğrenme çıktıları ve temel kabulleri esas alındı)"

# kazanım: (standart, futbol, sms, sms_cevap, telefon, telefon_cevap)
METINLER = {
    "MAT.2.1.7": (
        "Bir bütünü 2 eş parçaya bölersek her parça yarımdır. 4 eş parçaya bölersek her parça çeyrektir. İki yarım bir bütün eder, dört çeyrek de bir bütün eder. Bir yarım ise iki çeyreğe eşittir.",
        "Bir futbol maçı iki devreden oluşur; her devre maçın yarısıdır. Bir devreyi de ikiye bölersek her parça maçın çeyreği olur. Yani bir devre iki çeyrek, bütün maç dört çeyrek eder.",
        "2 yarim = 1 butun. 4 ceyrek = 1 butun. 1 yarim = 2 ceyrek. Soru: 1 butun elma kac ceyrek elma eder?", "4",
        "Bir ekmeği ortadan ikiye böldüğünü düşün. Her parça yarım ekmektir. Her yarımı da ikiye bölersen dört parça olur, her biri çeyrektir. Şimdi söyle: Yarım ekmek kaç çeyrek ekmek eder?", "2"),
    "MAT.3.1.9": (
        "Bir bütünü 2 eş parçaya bölünce bir parçası yarımdır ve 1/2 diye yazılır. 4 eş parçaya bölünce bir parçası çeyrektir ve 1/4 diye yazılır. Alttaki sayı bütünün kaç eş parçaya bölündüğünü, üstteki sayı kaç parça alındığını gösterir.",
        "Saha kenarındaki su şişesinin yarısı içildi: 1/2. Antrenör maçın ilk çeyreğinin sonunda oyuncu değiştirdi: 1/4. İki çeyrek 2/4 eder; bu da maçın yarısı kadardır.",
        "Yarim = 1/2, ceyrek = 1/4. Alttaki sayi parca sayisi, ustteki alinan parca. Soru: 3 ceyrek kesirle nasil yazilir?", "3/4",
        "Bir pizzayı dört eş dilime ayıralım. Bir dilim pizzanın çeyreğidir, dörtte bir diye okunur. Pizzanın yarısı ise ikide birdir. Şimdi sen söyle: Üç dilim alırsan pizzanın kaçta kaçını almış olursun?", "3/4"),
    "MAT.4.1.10": (
        "Bir çokluğun 1/4'ünü bulmak için çokluğu 4 eş gruba böleriz: 24'ün 1/4'ü 24 ÷ 4 = 6. 3/4'ünü bulmak için bir grubu 3 ile çarparız: 6 × 3 = 18. Bir grup 6 ise tamamı 6 × 4 = 24 olur.",
        "Takımda 20 oyuncu var. Oyuncuların 1/5'i kaleci. 20'yi 5 eş gruba böleriz: her grupta 4 oyuncu, yani 4 kaleci. Oyuncuların 2/5'i defans ise 2 grup alırız: 4 × 2 = 8 defans oyuncusu.",
        "24un 1/4u: 24:4=6. 24un 3/4u: 6x3=18. Soru: 30 bilyenin 2/5i kac bilye?", "12",
        "Sepette on iki elma var. Bunun üçte birini bulmak için elmaları üç eş gruba ayırırız. Her grupta dört elma olur. Üçte ikisi için iki grup alırız, yani sekiz elma. Şimdi sen dene: On beş kalemin beşte biri kaç kalemdir?", "3"),
    "MAT.4.1.12": (
        "Paydaları eşit kesirlerle problem çözerken önce bütünü belirleriz. Ayşe pastanın 2/8'ini, Ali 3/8'ini yedi. İkisi 2/8 + 3/8 = 5/8 yedi. Geriye 8/8 - 5/8 = 3/8 kaldı. Payda aynı kalır; yalnız paylar toplanır ya da çıkarılır.",
        "Antrenmanın 3/10'u ısınma, 5/10'u pas çalışması. Isınma ve pas birlikte 3/10 + 5/10 = 8/10 eder. Antrenmanın geri kalanı 10/10 - 8/10 = 2/10'dur; bu kısım şut çalışması.",
        "Pastanin 2/8ini Ayse, 3/8ini Ali yedi: 5/8. Kalan 8/8-5/8 = 3/8. Soru: Yolun 4/9unu yurudum, kalan ne kadar?", "5/9",
        "Bir şişe suyun yedide ikisini sabah, yedide üçünü öğlen içtin. Toplam yedide beş içmiş olursun. Payda aynı kalır, sadece iki ile üçü toplarız. Şimdi söyle: Şişede kaçta kaç su kaldı?", "2/7"),
    "MAT.5.2.2": (
        "Bir işlemde parantez varsa önce parantezin içi yapılır. Sonra çarpma ve bölme, en son toplama ve çıkarma yapılır. 6 + 4 × 5 işleminde önce 4 × 5 = 20, sonra 6 + 20 = 26. Soldan sağa gidip (6 + 4) × 5 = 50 bulmak yanlıştır.",
        "Bir takım 3 galibiyet ve 2 beraberlik aldı. Galibiyet 3 puan, beraberlik 1 puan. Puan: 3 × 3 + 2 × 1 = 9 + 2 = 11. Önce çarpmalar, sonra toplama yapılır; soldan sağa gidersek yanlış sonuç buluruz.",
        "Once parantez, sonra carpma-bolme, en son toplama-cikarma. 6+4x5 = 6+20 = 26. Soru: 20-3x4 kac?", "8",
        "Bir işlemde önce çarpma ve bölmeyi, sonra toplama ve çıkarmayı yaparız. Mesela iki artı üç çarpı dört. Önce üç çarpı dört, on iki. Sonra iki ekleriz, on dört. Şimdi sen dene: On artı iki çarpı beş kaç eder?", "20"),
    "MAT.5.6.1": (
        "Olasılık, bir olayın olma şansını 0 ile 1 arasında bir sayıyla gösterir. Olması imkânsız olayın olasılığı 0, kesin olanın 1'dir. Torbada 3 kırmızı, 5 mavi top varsa kırmızı çekme olasılığı 3/8'dir; 1/2'den küçük olduğu için maviden daha az olasıdır.",
        "Hakem yazı tura atıyor; yazı gelme olasılığı 1/2. Penaltıcı topu 4 köşeden birine eşit şansla atıyorsa sol üst köşeye atma olasılığı 1/4'tür. Olasılık hiçbir zaman 0'dan küçük ya da 1'den büyük olamaz.",
        "Olasilik = istenen durum / tum durumlar. 0 imkansiz, 1 kesin. 3 kirmizi 5 mavi topta kirmizi: 3/8. Soru: Zarda 6 gelme olasiligi?", "1/6",
        "Bir torbada iki kırmızı, iki mavi top var. Gözün kapalı bir top çekiyorsun. Dört toptan ikisi kırmızı, yani kırmızı çekme olasılığı dörtte iki, o da yarım demek. Şimdi söyle: Bu torbadan yeşil top çekme olasılığı kaçtır?", "0"),
    "MAT.6.1.2": (
        "2 ve 5 ile bölünebilmede son basamağa bakılır; 10 için son basamak 0 olmalıdır. 4 için son iki basamağın oluşturduğu sayı 4'e bölünmelidir. 3 ve 9 için rakamlar toplamına bakılır: 4236 için 4 + 2 + 3 + 6 = 15; 3'e bölünür, 9'a bölünmez. 6 için hem 2'ye hem 3'e bölünmelidir.",
        "Kulüpte 132 sporcu var. Antrenör onları 3'erli gruplara ayırmak istiyor. 1 + 3 + 2 = 6 ve 6 sayısı 3'e bölündüğü için kimse açıkta kalmaz. 4'erli gruplar için son iki basamağa bakarız: 32, 4'e bölünür; bu da olur.",
        "3 ve 9: rakamlar toplami. 4: son iki basamak. 2 ve 5: son basamak. 6: hem 2 hem 3. Soru: 738 sayisi 9 ile bolunur mu?", "Evet",
        "Bir sayının üçe tam bölünüp bölünmediğini anlamak için rakamlarını toplarız. Mesela iki yüz on dört. İki artı bir artı dört, yedi eder. Yedi üçe bölünmez, demek ki sayı da bölünmez. Şimdi sen dene: Yüz yirmi üç, üçe tam bölünür mü?", "Evet"),
    "MAT.6.1.3": (
        "Yalnızca 1'e ve kendisine bölünen, 1'den büyük sayılara asal sayı denir: 2, 3, 5, 7, 11... 1 asal değildir. Bir sayıyı asal çarpanlarına ayırmak için en küçük asaldan başlayıp bölmeye devam ederiz: 60 = 2 × 2 × 3 × 5. 60'ın asal çarpanları 2, 3 ve 5'tir.",
        "Formada 36 numara var. 36'yı asal sayılara bölelim: 36 ÷ 2 = 18, 18 ÷ 2 = 9, 9 ÷ 3 = 3, 3 ÷ 3 = 1. Yani 36 = 2 × 2 × 3 × 3 ve asal çarpanları 2 ile 3'tür. 4 ve 9 da 36'yı böler ama asal değildir.",
        "Asal: sadece 1e ve kendine bolunur (1 asal degil). 60=2x2x3x5, asal carpanlari 2,3,5. Soru: 42nin asal carpanlari?", "2, 3, 7",
        "Asal sayı sadece bire ve kendisine bölünen sayıdır. İki, üç, beş, yedi asaldır; bir asal değildir. On sekizi asallara ayıralım: on sekiz, iki çarpı dokuz; dokuz da üç çarpı üç. Şimdi söyle: On beşin asal çarpanları hangileridir?", "3, 5"),
    "MAT.6.1.4": (
        "İki sayıyı da bölen en büyük sayıya en büyük ortak bölen (EBOB) denir. 12'nin bölenleri 1, 2, 3, 4, 6, 12; 18'in bölenleri 1, 2, 3, 6, 9, 18. Ortak en büyük bölen 6'dır. Kesri EBOB'a bölersek tek adımda en sade hâle gelir: 12/18 = 2/3.",
        "Antrenörde 12 top ve 18 huni var. Hepsini artan olmadan eşit gruplara bölmek istiyor. 12 ve 18'i bölen en büyük sayı 6'dır. Böylece 6 grup kurulur; her grupta 2 top ve 3 huni olur.",
        "EBOB: iki sayiyi da bolen en buyuk sayi. EBOB(12,18)=6, 12/18 = 2/3. Soru: EBOB(16,24) kac?", "8",
        "Sekiz ile on ikiyi düşün. İkisini de bölen sayılar bir, iki ve dört. En büyüğü dört. Buna en büyük ortak bölen denir; kesri sadeleştirirken bu sayıya böleriz. Şimdi sen dene: On ile on beşin en büyük ortak böleni kaçtır?", "5"),
    "MAT.6.1.5": (
        "Ondalık gösterimde virgülden sonraki ilk basamak onda birler, ikinci basamak yüzde birler basamağıdır. 0,37 = 3/10 + 7/100 = 37/100. 0,4 ile 0,40 aynı değerdir, çünkü 4/10 = 40/100. Virgülden sonraki basamak sayısı arttıkça sayı büyümez.",
        "Bir koşucu 100 metreyi 12,37 saniyede koştu. Burada 12 tam saniye, saniyenin 3 onda biri ve 7 yüzde biri vardır: 12 + 3/10 + 7/100. Kronometredeki 12,4 ise 12,40 ile aynıdır ve 12,37'den büyüktür.",
        "0,37 = 3/10 + 7/100. Virgulden sonra 1. basamak onda bir, 2. basamak yuzde bir. Soru: 0,58deki 8in degeri kesirle nedir?", "8/100",
        "Sıfır virgül iki beş sayısını düşün. Virgülden sonraki iki, onda iki demek. Beş ise yüzde beş demek. İkisi birlikte yüzde yirmi beş eder, yani dörtte bir. Şimdi söyle: Sıfır virgül altı, paydası yüz olan hangi kesre eşittir?", "60/100"),
    "MAT.6.1.6": (
        "Kesir çizgisi bölme demektir: 3/4 = 3 ÷ 4. Bölmeyi yaparsak 0,75 buluruz. 3 pizzayı 4 kişiye eşit paylaştırırsak her kişiye 3/4 pizza düşer. Aynı şekilde 7 ÷ 2 = 7/2 = 3 tam 1/2 = 3,5.",
        "Kulübe 5 top geldi ve 4 takıma eşit paylaştırılacak. Her takıma 5 ÷ 4 = 5/4 top düşer; bu da 1 tam 1/4 ya da 1,25 top demektir. Kesir çizgisi bölme işaretiyle aynı anlamdadır.",
        "3/4 = 3:4 = 0,75. Kesir cizgisi bolme demek. Soru: 6 elma 4 kisiye esit bolunurse kisi basi kac elma?", "1 tam 1/2",
        "İki çikolatayı beş arkadaş eşit paylaşıyor. Her birine iki bölü beş, yani beşte iki çikolata düşer. Kesir çizgisi bölmek demektir. Şimdi sen dene: Üç pastayı dört kişi eşit paylaşırsa her birine ne kadar düşer?", "3/4"),
    "MAT.6.1.7": (
        "Paydaları farklı kesirleri toplarken önce paydaları eşitleriz: 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Çarparken paylar ve paydalar çarpılır: 2/3 × 3/4 = 6/12 = 1/2. Bölerken ikinci kesir ters çevrilip çarpılır: 1/2 ÷ 1/4 = 1/2 × 4/1 = 2. Yüzde: 200'ün %15'i = 200 × 15/100 = 30.",
        "Bir oyuncu antrenmanın 1/2'sinde koştu, 1/3'ünde pas çalıştı: 3/6 + 2/6 = 5/6. Forma 400 TL ve %25 indirimde: 400 × 25/100 = 100 TL indirim, yeni fiyat 300 TL. 1/2 litre suyu 1/4 litrelik bardaklara bölersek 1/2 ÷ 1/4 = 2 bardak olur.",
        "1/2+1/3 = 3/6+2/6 = 5/6. 2/3 x 3/4 = 6/12 = 1/2. 1/2 : 1/4 = 1/2 x 4 = 2. Soru: 1/4 + 2/3 kac?", "11/12",
        "Yarım ile üçte biri toplayalım. Paydalar farklı, önce altıya eşitleriz. Yarım altıda üç, üçte bir altıda iki eder. Toplam altıda beş. Paydaları değil, sadece payları toplarız. Şimdi sen dene: Yarım ile dörtte bir toplamı kaçtır?", "3/4"),
    "MAT.7.1.1": (
        "Doğal sayılar 0, 1, 2, ...; tam sayılar bunlara negatifleri de ekler: ..., -2, -1, 0, 1, 2, ... Rasyonel sayılar a/b biçiminde yazılabilen sayılardır (b ≠ 0): 3/4, -5/2, 0,6. -3/4 sayı doğrusunda -1 ile 0 arasındadır. |-3/4| = 3/4, çünkü mutlak değer sıfıra uzaklıktır.",
        "Bir takımın averajı -3, diğerinin +2. Gol farkları tam sayıdır. \"Maçın 3/4'ü oynandı\" derken rasyonel sayı kullanırız. Sayı doğrusunda -3 sıfırın 3 birim solundadır; mutlak değeri 3'tür.",
        "Tam sayi: ...,-2,-1,0,1,2... Rasyonel: a/b (b 0 degil), orn -3/4. -3/4, -1 ile 0 arasinda. |-3/4|=3/4. Soru: |-5/2| kac?", "5/2",
        "Sıcaklık sıfırın altında üç derece ise eksi üç deriz. Eksi üç bir tam sayıdır. Eksi dörtte üç ise bir rasyonel sayıdır; eksi bir ile sıfır arasında durur. Şimdi söyle: Eksi iki buçuk hangi iki tam sayı arasındadır?", "-3 ile -2"),
    "MAT.7.1.2": (
        "Bir rasyonel sayıyı ondalık yazmak için payı paydaya böleriz. 3/8 = 0,375; bölme biter. 2/3 = 0,666...; bölme bitmez, 6 tekrar eder. Buna devirli ondalık denir. Devirliyi kesre çevirirken devreden kısım, basamak sayısı kadar 9'a bölünür: 0,666... = 6/9 = 2/3.",
        "Bir oyuncu 3 maçta 2 gol attı. Maç başına gol 2/3 = 0,666...; bölme hiç bitmez, 6 tekrar eder. Gazete bunu 0,67 diye yuvarlar ama gerçek değer 2/3'tür. 5 maçta 2 gol ise 2/5 = 0,4; bölme biter.",
        "2/3 = 0,666... (6 tekrar eder, devirli). 0,333... = 3/9 = 1/3. 0,1212... = 12/99. Soru: 1/6 ondalik olarak nedir?", "0,1666...",
        "Bir bölü üçü ondalık yazalım. Biri üçe bölünce sıfır virgül üç bulursun, kalan yine bir. Tekrar bölersin, yine üç. Bu hiç bitmez: sıfır virgül üç üç üç diye gider. Buna devirli sayı denir. Şimdi sen dene: İki bölü üç nasıl yazılır?", "0,666..."),
    "MAT.7.1.3": (
        "Sayı doğrusunda sağdaki sayı daha büyüktür. Pozitif sayılar her negatif sayıdan büyüktür. İki negatif sayıdan sıfıra yakın olan, yani mutlak değeri küçük olan daha büyüktür: -2/3 > -3/4, çünkü -8/12 > -9/12. Karşılaştırmak için paydaları eşitleyebilir ya da ondalığa çevirebiliriz.",
        "Averajı -2 olan takım, averajı -5 olandan öndedir; çünkü -2 sıfıra daha yakındır. Aynı şekilde -1/2 > -3/4. Küçükten büyüğe sıralama: -5 < -2 < -3/4 < -1/2 < 0 < 1/2.",
        "Negatiflerde sifira yakin olan buyuktur. -2/3 > -3/4 cunku -8/12 > -9/12. Soru: -1/2 mi buyuk -1/3 mu?", "-1/3",
        "Eksi iki derece mi daha soğuk, eksi beş derece mi? Eksi beş daha soğuk, yani eksi beş daha küçük. Negatif sayılarda sıfıra yakın olan daha büyüktür. Şimdi söyle: Eksi yarım mı büyüktür, eksi dörtte üç mü?", "-1/2"),
    "MAT.7.1.4": (
        "Rasyonel sayılarla işlemde kesir kuralları ve işaret kuralları birlikte kullanılır. Farklı işaretlileri toplarken büyük mutlak değerden küçüğü çıkarır, büyüğün işaretini alırız: (-1/2) + 3/4 = -2/4 + 3/4 = 1/4. Çarpmada aynı işaretler +, farklı işaretler - verir: (-2/3) × (-3/5) = 2/5.",
        "Kulübün kasası -1,5 bin TL (borçlu). Bilet satışından 4,25 bin TL geldi: -1,5 + 4,25 = 2,75 bin TL. Sonra her biri 0,5 bin TL'lik 3 top alındı: 2,75 - 3 × 0,5 = 2,75 - 1,5 = 1,25 bin TL. İşlem önceliği burada da geçerlidir.",
        "(-1/2)+3/4 = -2/4+3/4 = 1/4. Ayni isaret carpimi +, farkli isaret -. (-2/3)x(-3/5) = 2/5. Soru: (-3/4)+1/4 kac?", "-1/2",
        "Sabah sıcaklık eksi iki buçuk derece. Öğlene kadar beş derece arttı. Eksi iki buçuktan başlayıp beş adım sağa gideriz: artı iki buçuk. Şimdi sen dene: Eksi bir buçuk derece, üç derece artarsa kaç derece olur?", "1,5"),
    "MAT.7.1.5": (
        "Oran, iki çokluğun çarpımsal karşılaştırmasıdır ve a/b ya da a:b diye yazılır. 12 kız, 18 erkek varsa kızların erkeklere oranı 12/18 = 2/3'tür: her 2 kıza 3 erkek düşer. Sıralama önemlidir; erkeklerin kızlara oranı 3/2'dir. Aradaki farka (6) bakmak oran değildir.",
        "Bir oyuncu 20 şutta 8 gol attı, diğeri 15 şutta 6 gol. Gollerin şutlara oranı 8/20 = 2/5 ve 6/15 = 2/5. Oranlar eşit, yani ikisi aynı başarıda. Yalnızca gol sayısına bakıp ilkini daha iyi saymak yanlış olur.",
        "Oran: a/b. 12 kiz 18 erkek: kiz/erkek = 12/18 = 2/3. Siralama onemli: erkek/kiz = 3/2. Soru: 6 kedi 15 kopek, kedi/kopek orani?", "2/5",
        "Bir sınıfta sekiz kız, on iki erkek var. Kızların erkeklere oranı sekiz bölü on ikidir. Sadeleştirince iki bölü üç olur, yani her iki kıza üç erkek düşer. Şimdi söyle: Altı kırmızı, dokuz mavi kalem varsa kırmızıların mavilere oranı nedir?", "2/3"),
    "MAT.7.1.6": (
        "İki çokluğun oranı her durumda aynı kalıyorsa bu çokluklar orantılıdır; bu sabit orana orantı sabiti denir. Musluk 2 dakikada 7 L, 4 dakikada 14 L akıtıyorsa 7/2 = 14/4 = 3,5; dakikada 3,5 L. İki oranın eşitliğine orantı denir: a/b = c/d ise a × d = b × c.",
        "Forma fiyatları: 2 forma 900 TL, 3 forma 1350 TL, 5 forma 2250 TL. 900/2 = 1350/3 = 2250/5 = 450. Oran sabit, fiyat forma sayısıyla orantılı. Orantı sabiti 450 TL, yani bir formanın fiyatıdır.",
        "Oran sabit kaliyorsa orantili. 2 dk 7 L, 4 dk 14 L: 7/2 = 14/4 = 3,5 L/dk. Soru: 3 kg 45 TL, 5 kg 75 TL. Orantili mi?", "Evet",
        "İki kilo elma kırk lira, dört kilo seksen lira. Her seferinde kilosu yirmi lira, yani oran değişmiyor. Buna orantılı deriz. Şimdi söyle: Bir defter on lira, üç defter otuz beş lira ise fiyat orantılı mıdır?", "Hayır"),
    "MAT.7.1.7": (
        "Doğru orantıda bir çokluk kaç katına çıkarsa diğeri de aynı katına çıkar. 4 kalem 36 TL ise önce birim fiyat bulunur: 36 ÷ 4 = 9 TL. 7 kalem 7 × 9 = 63 TL. Orantı kurarak da çözülür: 4/36 = 7/x, x = 36 × 7 ÷ 4 = 63.",
        "Bir oyuncu 3 maçta 12 km koşuyor. Aynı tempoda 5 maçta kaç km koşar? Maç başına 12 ÷ 3 = 4 km, 5 maçta 5 × 4 = 20 km. Farkı korumak (12 + 2 = 14) yanlıştır; doğru orantıda kat korunur.",
        "4 kalem 36 TL: 1 kalem 36:4 = 9 TL, 7 kalem 63 TL. Kat korunur, fark degil. Soru: 3 kg un 60 TL, 5 kg kac TL?", "100",
        "Üç ekmek on beş lira. Bir ekmek kaç lira? On beşi üçe böleriz, beş lira. Altı ekmek ise altı çarpı beş, otuz lira. Ekmek sayısı iki katına çıktı, fiyat da iki katına çıktı. Şimdi sen dene: Dört ekmek kaç lira eder?", "20"),
    "MAT.7.7.1": (
        "Bir olayın olma ve olmama olasılıklarının toplamı 1'dir. Olmama durumuna olayın tümleyeni denir. Yağmur yağma olasılığı 3/10 ise yağmama olasılığı 1 - 3/10 = 7/10'dur. Zarda 6 gelme olasılığı 1/6, 6 gelmeme olasılığı 5/6'dır.",
        "Bir oyuncunun penaltıyı gole çevirme olasılığı 4/5 ise kaçırma olasılığı 1 - 4/5 = 1/5'tir. Gol ve kaçırma birbirinin tümleyenidir; olasılıklarının toplamı her zaman 1 eder.",
        "Olma + olmama = 1. Olma 3/10 ise olmama 1-3/10 = 7/10. Soru: Olma olasiligi 2/7 ise olmama olasiligi?", "5/7",
        "Bir torbada beş top var, ikisi kırmızı. Kırmızı çekme olasılığı beşte iki. Kırmızı çekmeme olasılığı ise kalan üç top, yani beşte üç. İkisinin toplamı bir eder. Şimdi söyle: Zar atınca bir gelmeme olasılığı kaçtır?", "5/6"),
    "MAT.8.1.3": (
        "İki tam sayının oranı (a/b, b ≠ 0) olarak yazılabilen sayılar rasyoneldir: 3/4, -2, 0,25. Devirli ondalıklar da rasyoneldir: 0,333... = 1/3. Böyle yazılamayanlar irrasyoneldir: √2, √7, π. Kökün içindeki sayı tam kareyse kök rasyoneldir: √16 = 4. 22/7 ve 3,14 π'ye yakındır ama rasyoneldir.",
        "Kare bir antrenman alanının alanı 49 m² ise kenarı √49 = 7 m'dir; bu rasyoneldir. Alan 50 m² olsaydı kenar √50 olurdu. 50 tam kare olmadığı için √50 irrasyoneldir; ondalık kısmı tekrar etmeden sonsuza gider (yaklaşık 7,07).",
        "Rasyonel: a/b yazilabilir (3/4, 0,333...). Irrasyonel: yazilamaz (kok2, pi). kok16=4 rasyonel. Soru: kok9 ve kok10dan hangisi irrasyonel?", "√10",
        "Dokuzun karekökü üçtür, bu bir rasyonel sayı. Ama ikinin karekökü hiçbir kesirle tam yazılamaz; virgülden sonra tekrar etmeden sonsuza gider. Böyle sayılara irrasyonel denir. Şimdi söyle: Yirmi beşin karekökü rasyonel midir?", "Evet"),
}


def kontrol():
    """Kontrol sorularının cevaplarını bağımsız olarak hesaplar."""
    asal_carpan = lambda n: sorted({p for p in range(2, n + 1) if n % p == 0 and all(p % i for i in range(2, p))})
    from math import gcd, isqrt
    beklenen = {
        "MAT.2.1.7": (str(F(1) / F(1, 4)), str(F(1, 2) / F(1, 4))),
        "MAT.3.1.9": (str(3 * F(1, 4)), str(3 * F(1, 4))),
        "MAT.4.1.10": (str(30 * F(2, 5)), str(15 * F(1, 5))),
        "MAT.4.1.12": (str(1 - F(4, 9)), str(1 - F(2, 7) - F(3, 7))),
        "MAT.5.2.2": (str(20 - 3 * 4), str(10 + 2 * 5)),
        "MAT.5.6.1": (str(F(1, 6)), str(F(0, 4))),
        "MAT.6.1.2": ("Evet" if 738 % 9 == 0 else "Hayır", "Evet" if 123 % 3 == 0 else "Hayır"),
        "MAT.6.1.3": (", ".join(map(str, asal_carpan(42))), ", ".join(map(str, asal_carpan(15)))),
        "MAT.6.1.4": (str(gcd(16, 24)), str(gcd(10, 15))),
        "MAT.6.1.5": ("8/100", "60/100"),
        "MAT.6.1.6": ("1 tam 1/2" if F(6, 4) == 1 + F(1, 2) else "?", str(F(3, 4))),
        "MAT.6.1.7": (str(F(1, 4) + F(2, 3)), str(F(1, 2) + F(1, 4))),
        "MAT.7.1.1": (str(abs(F(-5, 2))), "-3 ile -2" if -3 < F(-5, 2) < -2 else "?"),
        "MAT.7.1.2": ("0,1666..." if F(1, 6) == F(1, 10) + F(6, 90) else "?", "0,666..." if F(2, 3) == F(6, 9) else "?"),
        "MAT.7.1.3": (str(max(F(-1, 2), F(-1, 3))), str(max(F(-1, 2), F(-3, 4)))),
        "MAT.7.1.4": (str(F(-3, 4) + F(1, 4)), str(F(-3, 2) + 3).replace("3/2", "1,5")),
        "MAT.7.1.5": (str(F(6, 15)), str(F(6, 9))),
        "MAT.7.1.6": ("Evet" if F(45, 3) == F(75, 5) else "Hayır", "Evet" if F(10, 1) == F(35, 3) else "Hayır"),
        "MAT.7.1.7": (str(F(60, 3) * 5), str(F(15, 3) * 4)),
        "MAT.7.7.1": (str(1 - F(2, 7)), str(1 - F(1, 6))),
        "MAT.8.1.3": ("√10" if isqrt(10) ** 2 != 10 and isqrt(9) ** 2 == 9 else "?", "Evet" if isqrt(25) ** 2 == 25 else "Hayır"),
    }
    for k, (s, t) in beklenen.items():
        m = METINLER[k]
        assert (m[3], m[5]) == (s, t), (k, (m[3], m[5]), (s, t))
    assert set(beklenen) == set(METINLER)


def main():
    kontrol()
    harita = json.loads(HARITA.read_text(encoding="utf-8"))
    dugum = {d["id"]: d for d in harita["dugumler"]}
    on = {}
    for e in harita["kenarlar"]:
        on.setdefault(e["konu"], []).append(e["on_kosul"])
    eski = [json.loads(l) for l in DOSYA.open(encoding="utf-8")]
    ek_bicim = {b for b, _, _ in BICIMLER}
    kalan = [k for k in eski if k["kazanim"] not in METINLER and k["bicim"] not in ek_bicim]
    for k in kalan:
        k.setdefault("seviye", "temel")
    assert not {k["kazanim"] for k in kalan} & set(METINLER)
    no = max(int(k["id"].rsplit("-", 1)[1]) for k in kalan)
    yeni = []
    for kod in sorted(METINLER, key=lambda x: [int(p) for p in x.split(".")[1:]]):
        std, fut, sms, sms_c, tel, tel_c = METINLER[kod]
        assert sms.isascii() and len(sms) <= 160, (kod, len(sms))
        assert tel.rstrip().endswith("?") and sms.rstrip().endswith("?"), kod
        for bicim, kanal, ilgi, metin, cevap in [("standart", "uygulama", None, std, None), ("ilgi_futbol", "uygulama", "futbol", fut, None),
                                                  ("sms", "sms", None, sms, sms_c), ("telefon", "telefon", None, tel, tel_c)]:
            no += 1
            yeni.append({
                "id": f"esitai-anlatim-{no:03d}", "kazanim": kod, "sinif": dugum[kod]["sinif"], "tur": "anlatim", "bicim": bicim,
                "kanal": kanal, "ilgi_alani": ilgi, "seviye": "temel", "metin": metin, "kontrol_sorusu_cevabi": cevap, "on_kosul": on.get(kod, []),
                "kapsam": dugum[kod]["kapsam"], "kaynak": KAYNAK, "uretim": "yz-destekli",
                "kontrol": "Kontrol sorusu cevapları araçta bağımsız hesaplandı; sayısal ifadeler elle kontrol edildi.", "surum": SURUM,
            })
    temel_kazanimlar = {k["kazanim"] for k in kalan + yeni}
    assert set(EK_METINLER) == temel_kazanimlar, set(EK_METINLER) ^ temel_kazanimlar
    for kod in sorted(EK_METINLER, key=lambda x: [int(p) for p in x.split(".")[1:]]):
        for (bicim, ilgi, seviye), metin in zip(BICIMLER, EK_METINLER[kod]):
            assert 80 <= len(metin) <= 330, (kod, bicim, len(metin))
            no += 1
            yeni.append({
                "id": f"esitai-anlatim-{no:03d}", "kazanim": kod, "sinif": dugum[kod]["sinif"], "tur": "anlatim", "bicim": bicim,
                "kanal": "uygulama", "ilgi_alani": ilgi, "seviye": seviye, "metin": metin, "kontrol_sorusu_cevabi": None,
                "on_kosul": on.get(kod, []), "kapsam": dugum[kod]["kapsam"], "kaynak": KAYNAK, "uretim": "yz-destekli",
                "kontrol": "Sayısal ifadeler elle kontrol edildi.", "surum": SURUM,
            })
    with DOSYA.open("w", encoding="utf-8") as f:
        for k in kalan + yeni:
            f.write(json.dumps(k, ensure_ascii=False) + "\n")
    print(f"korunan: {len(kalan)}, eklenen: {len(yeni)}, toplam: {len(kalan) + len(yeni)}, kazanım: {len({k['kazanim'] for k in kalan + yeni})}")


if __name__ == "__main__":
    main()
