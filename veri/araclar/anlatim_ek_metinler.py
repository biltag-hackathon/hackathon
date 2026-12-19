"""0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye.

kazanım: (ilgi_ciftlik, ilgi_muzik, ilgi_pazar, seviye_destek, seviye_ileri)

- ilgi_*: aynı konunun öğrencinin ilgi alanına göre uyarlanmış standart seviyede anlatımı.
  Çiftlik ve pazar, köyde yaşayan öğrencilerin günlük hayatından seçildi.
- seviye_destek: zorlanan öğrenci için daha somut, adım adım, ön koşulu hatırlatan anlatım.
- seviye_ileri: konuyu kavramış öğrenci için bir adım öteye götüren örnek.

Metinler yapay zekâ desteğiyle ekip tarafından yazıldı; sayısal ifadeler elle kontrol edildi.
"""

EK_METINLER = {
    "MAT.2.1.7": (
        "Çiftlikte bir balya saman ikiye bölündü; her parça yarım balyadır. Her yarımı da ikiye bölersek dört çeyrek balya olur. İki çeyrek bir yarım, dört çeyrek bir bütün balya eder.",
        "Bir şarkının nakaratı 4 eş bölümden oluşuyor. Her bölüm nakaratın çeyreğidir. İki bölüm söylenince nakaratın yarısı, dört bölüm söylenince tamamı söylenmiş olur.",
        "Pazarda bir karpuz ikiye kesilip yarım yarım satılıyor. Bir yarım da ikiye kesilince çeyrek karpuz olur. İki çeyrek karpuz alan, yarım karpuz almış olur.",
        "Bir kâğıdı ortadan katla: iki eş parça oldu, her biri yarım. Bir kez daha katla: dört eş parça oldu, her biri çeyrek. Açıp parçaları say: 2 yarım = 1 bütün, 4 çeyrek = 1 bütün.",
        "3 bütün ekmek kaç çeyrek eder? Her bütün 4 çeyrek olduğu için 3 × 4 = 12 çeyrek. Tersine, 10 çeyrek ekmek 2 bütün ve 2 çeyrek, yani 2 bütün ve 1 yarım eder."),
    "MAT.3.1.9": (
        "Bir tavuk kümesi 4 eş bölmeye ayrıldı. Bir bölme kümesin çeyreğidir ve 1/4 diye yazılır. İki bölme 2/4 eder; bu da kümesin yarısı, yani 1/2 kadardır.",
        "Bir ölçü 4 eş vuruştan oluşur. Bir vuruş ölçünün çeyreği, yani 1/4'üdür. İki vuruş ölçünün yarısıdır: 2/4 = 1/2. Dört vuruş bir bütün ölçüdür: 4/4.",
        "Pazarcı bir tekerlek peyniri 4 eş parçaya kesti. Bir parça çeyrek peynirdir: 1/4. Yarım peynir isteyen müşteriye 2 parça, yani 2/4 verilir.",
        "Bir elmayı 2 eş parçaya kes: bir parçası yarımdır, 1/2 yazılır. Aynı elmayı 4 eş parçaya kessen bir parçası çeyrektir, 1/4 yazılır. Alttaki sayı kaç eş parça olduğunu söyler.",
        "1/2 ile 2/4 aynı büyüklüktedir, çünkü yarım iki çeyrek eder. 3/4 ise yarımdan bir çeyrek fazladır: 1/2 + 1/4 = 3/4. Modelde göstermek için dört eş parçadan üçünü boya."),
    "MAT.3.1.10": (
        "Bir tarla 6 eş parsele bölündü ve her parsele farklı sebze ekildi. Bir parsel tarlanın 1/6'sıdır. Payı 1 olan bu kesre birim kesir denir. 6 tane 1/6 bütün tarlayı oluşturur.",
        "Bir şarkı 8 eş bölüme ayrılmış. Her bölüm şarkının 1/8'idir. 1/8 bir birim kesirdir; 8 tanesi birleşince şarkının tamamı, yani 8/8 = 1 olur.",
        "Pazarcı bir kasa domatesi 5 eş poşete paylaştırdı. Her poşet kasanın 1/5'idir. Poşetlerden biri bir birim kesirdir; 5 poşet bütün kasayı eder.",
        "Birim kesirde pay her zaman 1'dir. Bir şeyi kaç eş parçaya bölersen payda o sayıdır. 3 eş parça: her biri 1/3. 7 eş parça: her biri 1/7. Parçaların eş olması gerekir.",
        "Bir bütün 12 eş parçaya bölündüğünde bir parça 1/12'dir. 5 parça 5 tane 1/12, yani 5/12 eder. Bütün olması için 12 - 5 = 7 tane 1/12 daha eklenmelidir."),
    "MAT.3.1.11": (
        "Bir ağılda 9 eş bölme var, 4'ünde koyun var. Dolu bölmeler 4/9'dur: 9 bütünün kaç eş parçaya bölündüğünü, 4 kaç parçanın dolu olduğunu gösterir. Boş bölmeler 5/9'dur.",
        "Bir müzik dersi 8 eş bölüme ayrıldı; 3 bölümde şarkı söylendi. Şarkılı kısım 3/8'dir. Pay 3, alınan bölüm sayısı; payda 8, toplam eş bölüm sayısıdır.",
        "Bir yumurta kolisinde 10 göz var, 7'si dolu. Dolu gözler kolinin 7/10'u, boş gözler 3/10'udur. Payda, dolu ve boş gözlerin toplamı olan 10'dur.",
        "Kesir çizgisinin altına bütündeki eş parça sayısını, üstüne alınan parça sayısını yaz. 5 eş parçadan 2'si boyalıysa 2/5. Bir bütünde alınan parça sayısı eş parça sayısını geçemez.",
        "3/8 ile 5/8'i karşılaştır: paydalar aynı, yani parçalar eş büyüklükte. 5 parça 3 parçadan fazla olduğu için 5/8 büyüktür. Payda değişmeden pay büyürse kesir de büyür."),
    "MAT.4.1.6": (
        "Çiftçi 7 yarım çuval buğday topladı: 7/2 çuval. İki yarım bir bütün olduğu için bu 3 bütün çuval ve 1 yarım çuval eder: 3 tam 1/2. Pay paydadan büyük olduğu için 7/2 bileşik kesirdir.",
        "Bir şarkı 4 vuruşluk ölçülerden oluşuyor ve 9 vuruş sürüyor: 9/4 ölçü. 9 ÷ 4 = 2, kalan 1. Yani 2 tam 1/4 ölçü. Pay paydadan büyük olduğu için 9/4 bileşik kesirdir.",
        "Pazarcı 5 çeyrek kavun sattı: 5/4. Dört çeyrek bir bütün kavun eder, geriye 1 çeyrek kalır: 1 tam 1/4 kavun. 3/4 gibi payı paydadan küçük kesirlere basit kesir denir.",
        "Payı paydadan küçükse basit kesir (3/5), büyük ya da eşitse bileşik kesirdir (7/5). Bileşik kesri tam sayılı yazmak için payı paydaya böl: 7 ÷ 5 = 1, kalan 2; 7/5 = 1 tam 2/5.",
        "2 tam 3/4'ü bileşik kesre çevirelim: 2 bütün 8/4 eder. 8/4 + 3/4 = 11/4. Kısa yol: 2 × 4 + 3 = 11, payda aynı kalır. Kontrol: 11 ÷ 4 = 2, kalan 3."),
    "MAT.4.1.7": (
        "Bir tarlanın yarısına buğday ekildi: 1/2. Tarla 4 eş parsele bölünürse buğday 2 parselde olur: 2/4. 8 parsele bölünürse 4 parselde: 4/8. Hepsi aynı büyüklük: 1/2 = 2/4 = 4/8.",
        "Bir yarımlık nota iki dörtlük notaya, bir dörtlük nota da iki sekizlik notaya eşittir. Yani 1/2 = 2/4 = 4/8. Pay ve payda aynı sayıyla çarpıldığında aynı büyüklük elde edilir.",
        "Bir tepsi baklavanın 1/3'ü satıldı. Tepsi 6 dilime bölünmüşse 2 dilim, 9 dilime bölünmüşse 3 dilim satılmıştır: 1/3 = 2/6 = 3/9. Bunlar denk kesirlerdir.",
        "Denk kesir için pay ve paydayı aynı sayıyla çarp: 1/2 = (1 × 3)/(2 × 3) = 3/6. Yalnızca payı ya da yalnızca paydayı çarpma. İki sayıya da aynı sayıyı eklemek denk kesir vermez.",
        "2/3 = □/12 eşitliğinde 3'ten 12'ye 4 ile çarpılmış; pay da 4 ile çarpılır: 8/12. Tersine 10/15'i sadeleştirmek için pay ve paydayı 5'e böleriz: 2/3."),
    "MAT.4.1.8": (
        "Bir kalıp peynir 3 kişiye mi, 6 kişiye mi paylaştırılırsa kişi başına daha çok düşer? 3 kişiye: 1/3, 6 kişiye: 1/6. Paylaşan sayısı arttıkça pay küçülür: 1/3 > 1/6.",
        "Bir ölçü 2 eş vuruşa bölünürse her vuruş 1/2, 8 eş vuruşa bölünürse her vuruş 1/8 olur. Daha çok parçaya bölünce her parça kısalır: 1/2 > 1/8.",
        "Bir karpuzu 4 kişi paylaşırsa her biri 1/4, 10 kişi paylaşırsa 1/10 alır. Daha az kişiyle paylaşınca daha büyük dilim düşer: 1/4 > 1/10.",
        "Birim kesirlerde pay hep 1'dir. Payda büyüdükçe bütün daha çok parçaya bölünür ve her parça küçülür. Bu yüzden 1/3, 1/5'ten büyüktür. Paydası büyük diye kesri büyük sanma.",
        "1/7, 1/4 ve 1/12'yi küçükten büyüğe sırala: paydası en büyük olan en küçüktür, 1/12 < 1/7 < 1/4. 1/9 ile 1/6 arasında hangi birim kesirler var? 1/8 ve 1/7."),
    "MAT.4.1.9": (
        "Çiftlikteki 10 eş tarladan 3'üne mısır, 6'sına buğday ekildi. Mısır 3/10, buğday 6/10. Paydalar eşit, tarlalar eş büyüklükte; 6 > 3 olduğu için 6/10 > 3/10.",
        "Bir şarkının 8 eş bölümünden 5'i gitarla, 3'ü piyanoyla çalınıyor. Gitar 5/8, piyano 3/8. Paydalar eşit olduğu için payı büyük olan büyüktür: 5/8 > 3/8.",
        "12 yumurtalık bir kolinin 7/12'si satıldı, 5/12'si kaldı. Paydalar eşit, paylara bakarız: 7 > 5. Satılan kısım kalan kısımdan büyüktür.",
        "Paydalar eşitse parçalar eş büyüklüktedir. O zaman kaç parça alındığına, yani paya bakarız. 4/9 ile 7/9: 7 parça 4 parçadan fazla, 7/9 büyüktür.",
        "2/11, 9/11 ve 5/11'i büyükten küçüğe sırala: 9/11 > 5/11 > 2/11. 3/11 < A/11 < 8/11 ise A 4, 5, 6 ya da 7 olabilir; 4 farklı değer."),
    "MAT.4.1.10": (
        "Çiftlikte 36 tavuk var, 1/4'ü kahverengi. 36'yı 4 eş gruba böleriz: her grupta 9. Yani 9 tavuk kahverengi. 3/4'ü beyazsa 9 × 3 = 27 tavuk beyazdır.",
        "Koroda 30 öğrenci var, 2/5'i soprano. 30 ÷ 5 = 6, 6 × 2 = 12 soprano var. Geri kalan 3/5'i 6 × 3 = 18 öğrencidir.",
        "Pazarcının 40 kilo patatesi var, 3/8'ini sattı. 40 ÷ 8 = 5, 5 × 3 = 15 kilo satıldı. Geriye 40 - 15 = 25 kilo kaldı.",
        "Bir çokluğun 1/3'ünü bulmak için onu 3 eş gruba ayır ve bir grubu say. 12 bilyenin 1/3'ü: 12 ÷ 3 = 4. 2/3'ü için iki grup alırsın: 4 + 4 = 8.",
        "Bir sayının 3/7'si 21 ise 1/7'si 21 ÷ 3 = 7, tamamı 7 × 7 = 49'dur. Kontrol: 49 ÷ 7 = 7, 7 × 3 = 21."),
    "MAT.4.1.11": (
        "Çiftçi tarlanın 2/9'unu sabah, 4/9'unu öğleden sonra sürdü. Toplam 2/9 + 4/9 = 6/9. Paydalar eşit olduğu için yalnızca paylar toplanır; payda 9 kalır.",
        "Bir şarkının 3/8'i söylendi, sonra 2/8'i daha söylendi: 3/8 + 2/8 = 5/8. Şarkının bitmesine 8/8 - 5/8 = 3/8 kaldı.",
        "Bir şişe zeytinyağının 5/6'sı vardı, 2/6'sı kullanıldı. Kalan 5/6 - 2/6 = 3/6. Paydaları da çıkarıp 3/0 yazmak ya da toplayıp 3/12 yazmak yanlış olur.",
        "Paydalar eşitse parçalar eş büyüklüktedir. Yalnızca kaç parça olduğunu toplarız: 1/5 + 2/5 = 3/5. Payda değişmez, çünkü parçaların büyüklüğü değişmedi.",
        "4/12 + 5/12 - 2/12 = 7/12. a/10 + 3/10 = 9/10 ise a = 6. Bir kesre 4/11 eklenince 10/11 oluyorsa o kesir 6/11'dir."),
    "MAT.4.1.12": (
        "Ahırdaki yemin 3/10'u sabah, 4/10'u akşam verildi. Verilen yem 7/10, kalan 3/10. Akşam verilen yem sabah verilenden 4/10 - 3/10 = 1/10 fazladır.",
        "Bir konserin 2/7'si türkü, 3/7'si marş, kalanı şarkıydı. Şarkı 7/7 - 2/7 - 3/7 = 2/7. Türkü ile şarkı eşit sürdü.",
        "Annem pazar parasının 4/9'u ile meyve, 2/9'u ile sebze aldı. Harcanan 6/9, kalan 3/9. Meyveye sebzeden 2/9 fazla para verdi.",
        "Problemi çözmeden önce bütünün ne olduğunu bul ve bütünü kesirle yaz: 8/8 ya da 10/10 gibi. Sonra kesirleri topla ya da çıkar. Paydalar eşit kalır.",
        "Bir yolun 5/16'sı ilk gün, 7/16'sı ikinci gün yapıldı. Kalan 16/16 - 12/16 = 4/16. İkinci gün yapılan kısım kalan kısımdan 7/16 - 4/16 = 3/16 fazladır."),
    "MAT.5.1.3": (
        "Çiftlikteki 20 ineğin 13'ü süt veriyor: 13/20. Paydayı 100 yapmak için 5 ile genişletiriz: 65/100. Bu da 0,65 ya da %65 demektir.",
        "Bir müzik sınavında 25 sorunun 21'i doğru: 21/25. 4 ile genişletirsek 84/100 = 0,84 = %84 olur.",
        "Pazarda 50 TL'lik alışverişte 10 TL indirim yapıldı: 10/50. Sadeleştirince 1/5, 20 ile genişletince 20/100 olur. İndirim %20, yani 0,2.",
        "Yüzde, paydası 100 olan kesirdir. 1/2'yi 50 ile genişlet: 50/100 = %50. 1/4'ü 25 ile genişlet: 25/100 = %25 = 0,25. Önce paydayı 10 ya da 100 yapmaya çalış.",
        "3/8'i yüzdeye çevirmek için paydayı 1000 yapabiliriz: 3/8 = 375/1000 = 0,375 = %37,5. 7/20 ise 35/100 = %35. Aradaki fark 0,375 - 0,35 = 0,025."),
    "MAT.5.1.4": (
        "Bir çiftlikte buğdayın 3/5'i, arpanın %55'i, mısırın 0,7'si hasat edildi. Ondalığa çevirelim: 0,6; 0,55; 0,7. Sıralama: arpa < buğday < mısır.",
        "Üç öğrencinin şarkıyı ezberleme oranları 3/4, %70 ve 0,8. Hepsini ondalık yapalım: 0,75; 0,70; 0,80. En çok ezberleyen 0,8 olandır.",
        "Bir dükkân %25, ikincisi 1/5, üçüncüsü 0,3 oranında indirim yapıyor. Ondalık olarak 0,25; 0,2; 0,3. En büyük indirim 0,3 olan dükkânda.",
        "Farklı gösterimleri karşılaştırmak için hepsini aynı gösterime çevir. 0,4 ile 1/2: 1/2 = 0,5 ve 0,5 > 0,4. 0,30 ile 0,3 eşittir; sondaki sıfır değeri değiştirmez.",
        "0,45 ile 9/20 eşit midir? 9/20 = 45/100 = 0,45, evet. 0,6, 3/5 ve %60 da aynı sayıdır. 2/3 ile 0,6'yı karşılaştır: 2/3 = 0,666... > 0,6."),
    "MAT.5.2.2": (
        "Çiftçi 5 elma ve 12'şer elmalık 4 kasa topladı: 5 + 4 × 12. Önce çarpma: 4 × 12 = 48, sonra 5 + 48 = 53 elma. Soldan sağa gidip (5 + 4) × 12 = 108 bulmak yanlıştır.",
        "Bir konser bileti 30 TL. 3 bilet ve 10 TL'lik bir program alan kişi 3 × 30 + 10 = 90 + 10 = 100 TL öder. Parantez yoksa önce çarpma yapılır.",
        "Pazarda kilosu 15 TL'den 2 kilo domates ve 5 TL'lik bir demet maydanoz alındı: 2 × 15 + 5 = 35 TL. 50 TL veren kişiye 50 - (2 × 15 + 5) = 15 TL para üstü verilir.",
        "İşlem önceliği: 1) parantez, 2) çarpma ve bölme, 3) toplama ve çıkarma. Aynı öncelikteki işlemler soldan sağa yapılır: 20 - 8 + 2 = 14 ve 12 ÷ 3 × 2 = 8.",
        "(6 + 2) × 5 - 18 ÷ 3 = 8 × 5 - 6 = 40 - 6 = 34. 24 - 6 ÷ 2 ifadesinin sonucunun 9 olması için parantez nereye konur? (24 - 6) ÷ 2 = 9."),
    "MAT.5.6.1": (
        "Kümeste 6 tavuk ve 2 horoz var. Rastgele seçilen hayvanın tavuk olma olasılığı 6/8 = 3/4; kesine yakın ama kesin değil. Kümeste ördek olmadığı için ördek seçme olasılığı 0'dır.",
        "Bir çalma listesinde 5 türkü ve 5 pop şarkı var. Rastgele çalan şarkının türkü olma olasılığı 5/10 = 1/2, yani yarı yarıya. Listeye 5 türkü daha eklenirse olasılık 10/15 = 2/3 olur.",
        "Bir kasada 4 çürük, 16 sağlam elma var. Rastgele alınan elmanın çürük olma olasılığı 4/20 = 1/5 = 0,2 = %20. Olasılık 0'a yakın, yani pek beklenmez.",
        "Olasılık 0 ile 1 arasındadır. 0: hiç olmaz (imkânsız). 1: kesin olur. 1/2: yarı yarıya. Bir zarda 7 gelmesi imkânsızdır (0); 1 ile 6 arasında bir sayı gelmesi kesindir (1).",
        "Torbada 3 kırmızı, 2 mavi, 5 yeşil top var. Kırmızı: 3/10 = 0,3; mavi: 2/10 = 0,2; yeşil: 5/10 = 0,5. Üçünün toplamı 1'dir, çünkü çekilen top mutlaka bu renklerden biridir."),
    "MAT.6.1.2": (
        "Çiftçi 138 yumurtayı 6'lı kolilere koyacak. 138 çift sayı, 2'ye bölünür. Rakamları toplamı 1 + 3 + 8 = 12, 3'e bölünür. Hem 2'ye hem 3'e bölündüğü için 6'ya da bölünür; yumurta artmaz.",
        "Korodaki 135 öğrenci 9'arlı sıralara dizilecek. 1 + 3 + 5 = 9, 9'a bölünür; kimse açıkta kalmaz. Son basamak 5 olduğu için 5'erli sıralar da olur; 0 olmadığı için 10'arlı olmaz.",
        "Pazarcı 252 limonu 4'erli filelere koyacak. Son iki basamak 52 ve 52 = 4 × 13, yani limon artmaz. 2 + 5 + 2 = 9 olduğu için 9'arlı filelere de artmadan bölünebilir.",
        "Kısa kurallar: 2 → son basamak çift. 5 → son basamak 0 ya da 5. 10 → son basamak 0. 3 → rakamlar toplamı 3'ün katı. 9 → rakamlar toplamı 9'un katı. 4 → son iki basamak 4'ün katı. 6 → hem 2 hem 3.",
        "73A sayısı 6 ile bölünüyorsa A çift olmalı ve 7 + 3 + A = 10 + A, 3'ün katı olmalı: A = 2, 5 ya da 8. Bunlardan çift olanlar 2 ve 8; sayılar 732 ve 738."),
    "MAT.6.1.3": (
        "Çiftlikteki 84 fide eş sıralara dikilecek. 84 = 2 × 2 × 3 × 7, asal çarpanları 2, 3 ve 7. Fideler 2, 3, 4, 6, 7, 12, 14, 21, 28 ya da 42 sıraya artmadan dağıtılabilir.",
        "Bir müzik grubunda 30 kişi var. 30 = 2 × 3 × 5, asal çarpanları 2, 3 ve 5. 30 kişi 2'li, 3'lü, 5'li, 6'lı, 10'lu ya da 15'li gruplara artmadan ayrılabilir.",
        "Pazarda 29 karpuz var. 29 asal sayıdır: yalnızca 1'e ve 29'a bölünür. Karpuzlar 1'den büyük ve 29'dan küçük hiçbir sayıda eş gruba artmadan ayrılamaz.",
        "Bir sayının asal olup olmadığını anlamak için onu 2, 3, 5 ve 7'ye bölmeyi dene. 100'den küçük bir sayı bunların hiçbirine bölünmüyorsa asaldır. 1 asal değildir. 9 asal değildir: 9 = 3 × 3.",
        "120'yi asal çarpanlarına ayıralım: 120 = 2 × 2 × 2 × 3 × 5. Farklı asal çarpanların toplamı 2 + 3 + 5 = 10, çarpımı 2 × 3 × 5 = 30."),
    "MAT.6.1.4": (
        "Çiftçinin 24 elma ve 36 armut fidanı var. Her sırada aynı sayıda elma ve aynı sayıda armut olacak. En çok EBOB(24, 36) = 12 sıra kurulur; her sırada 2 elma, 3 armut fidanı olur.",
        "Bir davul 4 vuruşta bir, zil 6 vuruşta bir çalıyor. İkisi birlikte ilk kez 12. vuruşta çalar, çünkü EKOK(4, 6) = 12. Sonra 24. ve 36. vuruşlarda yine birlikte çalarlar.",
        "Pazarcı 18 elma ve 30 portakalı hiç artmadan eş paketlere koyacak. EBOB(18, 30) = 6, yani en çok 6 paket yapar. Her pakette 3 elma ve 5 portakal olur.",
        "Ortak bölen iki sayıyı da böler; ortak kat iki sayının da katıdır. Paylaştırma sorularında genellikle EBOB, 'ne zaman birlikte' sorularında EKOK aranır. EBOB(8, 12) = 4, EKOK(8, 12) = 24.",
        "18/24'ü tek adımda sadeleştirmek için EBOB(18, 24) = 6'ya böleriz: 3/4. 5/6 + 3/8 toplamında ortak payda EKOK(6, 8) = 24 seçilir: 20/24 + 9/24 = 29/24."),
    "MAT.6.1.5": (
        "Bir koyun 42,75 kg geldi. 4 onlar, 2 birler basamağında. 7 onda birler: 7/10 kg; 5 yüzde birler: 5/100 kg. Yani 42,75 = 40 + 2 + 7/10 + 5/100.",
        "Bir şarkı 3,25 dakika sürüyor: 3 tam dakika, 2/10 dakika ve 5/100 dakika. 3,25 ile 3,250 aynı süreyi gösterir; sondaki sıfır değeri değiştirmez.",
        "Pazarda 1,8 kg peynir tartıldı: 1,8 = 1 + 8/10. 1,75 kg ile karşılaştıralım: 1,80 > 1,75, çünkü onda birler basamağında 8 > 7.",
        "Virgülün solu tam kısım, sağı kesir kısmıdır. Virgülden sonra 1. basamak onda bir (1/10), 2. basamak yüzde bir (1/100), 3. basamak binde birdir (1/1000). 0,4 = 4/10 = 40/100.",
        "6,307 = 6 + 3/10 + 0/100 + 7/1000. 0,5 ile 0,45'i karşılaştır: 0,50 > 0,45. Virgülden sonra daha çok basamağı olan sayı daha büyük değildir."),
    "MAT.6.1.6": (
        "Çiftçi 3 balya samanı 4 ineğe eşit paylaştırıyor. Her ineğe 3 ÷ 4 = 3/4 balya, yani 0,75 balya düşer. Kesir çizgisi bölme işaretidir.",
        "Müzik öğretmeni 5 saatlik prova süresini 2 güne eşit böldü: 5 ÷ 2 = 5/2 = 2 tam 1/2 saat, yani 2,5 saat.",
        "Pazarda 7 kilo fındık 4 poşete eşit dağıtılacak. Her poşete 7 ÷ 4 = 7/4 = 1 tam 3/4 = 1,75 kilo konur.",
        "a/b kesri 'a'nın b'ye bölümü' demektir. 1 ÷ 2 = 1/2 = 0,5. 3 ÷ 5 = 3/5 = 0,6. Payı paydaya bölerek kesri ondalık gösterime çevirebilirsin.",
        "13 ÷ 4 = 13/4 = 3 tam 1/4 = 3,25. Bölmedeki kalan, tam sayılı kesrin payıdır: 13 = 4 × 3 + 1. Kalanı ondalık kısım gibi yazıp 3,1 demek yanlıştır."),
    "MAT.6.1.7": (
        "Çiftçi tarlanın 1/3'üne buğday, 1/4'üne arpa ekti: 4/12 + 3/12 = 7/12. Ekilmeyen kısım 5/12. Tarla 24 dönümse ekilmeyen kısım 24 × 5/12 = 10 dönüm.",
        "Bir şarkının 2/3'ü nakarat; nakaratın 1/2'sini koro söylüyor. Koro şarkının 2/3 × 1/2 = 2/6 = 1/3'ünü söylüyor. 3 dakikalık şarkıda bu 1 dakika eder.",
        "Kilosu 40 TL olan elmadan 1,5 kg aldım: 1,5 × 40 = 60 TL. 80 TL'lik alışverişe %15 indirim yapılırsa 80 × 15/100 = 12 TL indirim olur, 68 TL ödenir.",
        "Toplama ve çıkarma: önce paydaları eşitle (1/2 + 1/4 = 2/4 + 1/4 = 3/4). Çarpma: pay ile pay, payda ile payda çarpılır (1/2 × 1/3 = 1/6). Bölme: ikinci kesri ters çevirip çarp (1/2 ÷ 1/4 = 1/2 × 4 = 2).",
        "(2/3 + 1/6) × 3/5 = (4/6 + 1/6) × 3/5 = 5/6 × 3/5 = 15/30 = 1/2. 3/4 ÷ 3/8 = 3/4 × 8/3 = 2; yani 3/4'ün içinde 2 tane 3/8 vardır."),
    "MAT.7.1.1": (
        "Kışın ahırın içi 5 °C, dışarısı -7 °C. Bunlar tam sayıdır. Su deposundaki seviye normalin 3/4 m altındaysa -3/4 m yazılır; bu bir rasyonel sayıdır.",
        "Bir ses kaydında ses seviyesi 0'dan 2,5 birim aşağı inince -2,5 yazılır. -2,5 = -5/2 bir rasyonel sayıdır ve sayı doğrusunda -3 ile -2 arasındadır.",
        "Pazarcının kasası günün sonunda 150 TL eksik kapandı: -150. Ertesi gün 75,5 TL fazla kapandı: +75,5. İkisi de rasyonel sayıdır; -150 aynı zamanda bir tam sayıdır.",
        "Doğal sayılar: 0, 1, 2, 3, ... Tam sayılar: ..., -2, -1, 0, 1, 2, ... Rasyonel sayılar a/b biçiminde yazılabilenlerdir (b ≠ 0): 1/2, -3/4, 0,6, 5. Her tam sayı rasyoneldir: 5 = 5/1.",
        "-7/3 hangi iki tam sayı arasındadır? -7/3 = -(2 tam 1/3), yani -3 ile -2 arasında. |-7/3| = 7/3. -7/3 ile 7/3 sıfıra eşit uzaklıktadır; biri diğerinin ters işaretlisidir."),
    "MAT.7.1.2": (
        "Çiftçi 2 kilo yemi 3 bölmeye eşit paylaştırdı: 2/3 = 0,666... kilo. Bölme bitmiyor, 6 sürekli tekrar ediyor. Aynı yemi 4 bölmeye paylaştırsaydı 2/4 = 0,5 kilo olurdu ve bölme biterdi.",
        "Bir ritim 1/3 saniyelik vuruşlardan oluşuyor. 1/3 = 0,333... saniye. Kronometre bunu 0,33 gösterir ama gerçek değer devirlidir: 0,3̅.",
        "10 TL'yi 3 kişi eşit paylaşırsa kişi başı 10/3 = 3,333... TL düşer. Para kuruşa yuvarlanır (3,33 TL), ama tam değer devirli bir ondalıktır.",
        "Payı paydaya böl. Kalan 0 olursa ondalık biter: 3/4 = 0,75. Aynı kalan tekrar gelirse aynı basamaklar da tekrar eder: 1/3 = 0,333... Devreden kısmın üstüne çizgi çekilir: 0,3̅.",
        "0,2777... sayısını kesre çevirelim: sabit kısım 2, devreden kısım 7. (27 - 2)/90 = 25/90 = 5/18. Kontrol: 5 ÷ 18 = 0,2777... Paydasında 2 ve 5'ten başka asal çarpan olan kesirler devirli ondalık verir."),
    "MAT.7.1.3": (
        "Üç gecenin sıcaklıkları -3 °C, -1,5 °C ve -4,5 °C. En soğuk -4,5, en ılık -1,5. Sıralama: -4,5 < -3 < -1,5. Negatiflerde sıfıra yakın olan daha büyüktür.",
        "Bir ses kaydında üç noktanın seviyesi -1/2, -3/4 ve 1/4. Sayı doğrusuna yerleştirelim: -3/4 < -1/2 < 1/4. Pozitif sayı her negatif sayıdan büyüktür.",
        "Üç esnafın günlük kâr-zararı -20 TL, -12,5 TL ve 8 TL. Durumu en kötü olan 20 TL zarar edendir. Sıralama: -20 < -12,5 < 8.",
        "Sayı doğrusunda sağa gittikçe sayılar büyür; sıfırın solundakiler negatiftir. -2 ile -5'te -2 daha sağda olduğu için -2 > -5. Negatif sayılarda mutlak değeri büyük olan daha küçüktür.",
        "-5/6 ile -7/9'u karşılaştıralım: ortak payda 18, yani -15/18 ile -14/18. -14/18 sıfıra daha yakın, bu yüzden -7/9 > -5/6. -29/36 sayısı ikisinin arasındadır."),
    "MAT.7.1.4": (
        "Bir su deposundaki seviye sabah normalin 1,5 m altındaydı: -1,5. Yağmurla 2,25 m yükseldi, sonra 0,5 m kullanıldı: -1,5 + 2,25 - 0,5 = 0,25. Seviye normalin 0,25 m üstünde.",
        "Bir ses kaydının seviyesi -3/4'ten başlıyor ve 3 adımda her adımda 1/2 artıyor: -3/4 + 3 × 1/2 = -3/4 + 6/4 = 3/4. Önce çarpma, sonra toplama yapılır.",
        "Pazarcı sabah 120 TL borçluydu: -120. Gün içinde 85,5 TL kazandı ve 40,25 TL harcadı: -120 + 85,5 - 40,25 = -74,75 TL. Hâlâ borçlu.",
        "İşaret kuralları: aynı işaretlileri toplarken işaret korunur: -2 + (-3) = -5. Farklı işaretlilerde büyükten küçüğü çıkar, büyüğün işaretini al: -5 + 3 = -2. Çarpmada aynı işaretler +, farklı işaretler - verir.",
        "(-2/3) × 9/4 + 1/2 = -18/12 + 1/2 = -3/2 + 1/2 = -1. (-1/2) ÷ (-1/4) = (-1/2) × (-4) = 2. Bölmede de işaret kuralı çarpmadaki gibidir."),
    "MAT.7.1.5": (
        "Çiftlikte 15 inek ve 25 koyun var. İneklerin koyunlara oranı 15/25 = 3/5: her 3 ineğe 5 koyun düşer. Koyunların bütün hayvanlara oranı 25/40 = 5/8.",
        "Bir orkestrada 12 keman ve 4 viyolonsel var. Kemanların viyolonsellere oranı 12/4 = 3: her viyolonsele 3 keman düşer, kemanlar viyolonsellerin 3 katıdır.",
        "1,5 kg elma 60 TL, 2 kg elma 76 TL. Birim fiyatlar: 60 ÷ 1,5 = 40 TL ve 76 ÷ 2 = 38 TL. 2 kiloluk paket daha ucuz. Oranları karşılaştırmak için birim fiyat kullanılır.",
        "Oran iki niceliği bölme ile karşılaştırır. 6 kırmızı ve 9 mavi kalemde kırmızı/mavi = 6/9 = 2/3. Sırayı değiştirirsen oran da değişir: mavi/kırmızı = 3/2. 9 - 6 = 3 bir farktır, oran değildir.",
        "Bir karışımda şekerin una oranı 2/5. 600 g un için şeker 600 × 2/5 = 240 g. Karışımın 2/7'si şekerdir, çünkü 2 + 5 = 7 parçanın 2'si şeker: 840 g karışımda 240 g şeker."),
    "MAT.7.1.6": (
        "Bir inek günde 12 litre süt veriyor: 2 günde 24, 5 günde 60 litre. 24/2 = 60/5 = 12. Oran sabit, süt miktarı gün sayısıyla orantılı. Orantı sabiti günde 12 litredir.",
        "Bir şarkıda 3 ölçü 12 vuruş, 5 ölçü 20 vuruş. 12/3 = 20/5 = 4; vuruş sayısı ölçü sayısıyla orantılı. 7 ölçü 7 × 4 = 28 vuruş eder.",
        "Domates 2 kilo 50 TL, 3 kilo 75 TL, 4 kilo 90 TL. 50/2 = 25, 75/3 = 25 ama 90/4 = 22,5. Son fiyat orana uymuyor; bu durumda fiyat miktarla orantılı değildir.",
        "Orantılı mı diye bakmak için her durumda iki niceliği birbirine böl. Bölüm hep aynıysa orantılıdır. 2 → 6, 3 → 9, 5 → 15: 6/2 = 9/3 = 15/5 = 3, orantılı.",
        "a/b = c/d orantısında içler çarpımı dışlar çarpımına eşittir: a × d = b × c. 4/6 = x/15 ise 4 × 15 = 6 × x, x = 10. Kontrol: 4/6 = 10/15 = 2/3."),
    "MAT.7.1.7": (
        "3 inek günde 36 litre süt veriyor. Aynı verimle 7 inek: 1 inek 36 ÷ 3 = 12 litre, 7 inek 7 × 12 = 84 litre. İnek sayısı arttıkça süt de aynı oranda artar.",
        "Bir müzisyen 4 şarkıyı 18 dakikada çalıyor. Aynı tempoda 10 şarkı: 1 şarkı 18 ÷ 4 = 4,5 dakika, 10 şarkı 10 × 4,5 = 45 dakika.",
        "2,5 kilo peynir 450 TL. 4 kilo kaç TL? 1 kilo 450 ÷ 2,5 = 180 TL, 4 kilo 4 × 180 = 720 TL. Orantı ile: 2,5/450 = 4/x, x = 450 × 4 ÷ 2,5 = 720.",
        "Doğru orantı sorusunda iki yol var. 1) Birim değeri bul: 1 tanesi kaç? Sonra istenen sayıyla çarp. 2) Katı bul: miktar kaç katına çıktı? Diğeri de o kadar katına çıkar. 5 kalem 20 TL ise 10 kalem 40 TL.",
        "Bir haritada 2 cm, gerçekte 15 km. 7 cm'lik yol gerçekte 7 × 15 ÷ 2 = 52,5 km. Gerçekte 60 km olan yol haritada 60 × 2 ÷ 15 = 8 cm çizilir."),
    "MAT.7.7.1": (
        "Kümesteki 20 yumurtanın 3'ü çatlak. Rastgele alınan yumurtanın çatlak olma olasılığı 3/20, çatlak olmama olasılığı 1 - 3/20 = 17/20. İkisinin toplamı 1'dir.",
        "Bir çalma listesindeki şarkının türkü olma olasılığı 0,35 ise türkü olmama olasılığı 1 - 0,35 = 0,65. Yüzde olarak %35 ve %65; toplamları %100.",
        "Bir kasadaki portakalın tatlı çıkma olasılığı 7/9. Ekşi çıkma olasılığı 1 - 7/9 = 2/9. Tatlı çıkma olasılığı ekşi çıkmaktan daha yüksektir.",
        "Bir olay ya olur ya olmaz. Bu ikisinin olasılıklarının toplamı 1'dir. Olma olasılığı p ise olmama olasılığı 1 - p. Yazı gelme olasılığı 1/2 ise yazı gelmeme olasılığı da 1/2'dir.",
        "Bir zarda asal sayı gelme olasılığı: asallar 2, 3, 5, yani 3/6 = 1/2; gelmeme olasılığı da 1/2. '5'ten küçük gelme' olasılığı 4/6 = 2/3, tümleyeni '5 ya da 6 gelme' 2/6 = 1/3."),
    "MAT.8.1.3": (
        "Kare biçimli bir bahçenin alanı 64 m² ise kenarı √64 = 8 m'dir, rasyoneldir. Alan 32 m² olsaydı kenar √32 olurdu. 32 tam kare olmadığı için √32 irrasyoneldir (yaklaşık 5,66).",
        "Bir telin uzunluğu 5/4 m ise rasyoneldir. Uzunluğu √2 m olan bir tel ise kesirle tam yazılamaz: √2 = 1,41421... ve ondalık kısmı tekrar etmeden sonsuza gider. Bu sayı irrasyoneldir.",
        "Pazardaki fiyatlar her zaman rasyoneldir: 12,5 TL = 25/2 TL. Yuvarlak bir tezgâhın çevresi π ile hesaplanır ve π irrasyoneldir. 3,14 ve 22/7, π'ye yakın rasyonel sayılardır.",
        "Kesir olarak yazılabiliyorsa rasyoneldir: 0,5 = 1/2, -3 = -3/1, 0,333... = 1/3. Yazılamıyorsa irrasyoneldir: √2, √5, π. Kökün içindeki sayı tam kare mi (1, 4, 9, 16, 25, 36 ...)? Öyleyse kök rasyoneldir.",
        "√12 + √27 rasyonel midir? √12 = 2√3, √27 = 3√3, toplam 5√3; irrasyonel. Ama √12 × √3 = √36 = 6 rasyoneldir. Yani iki irrasyonel sayının çarpımı rasyonel olabilir."),
}

BICIMLER = [("ilgi_ciftlik", "ciftlik", "temel"), ("ilgi_muzik", "muzik", "temel"), ("ilgi_pazar", "pazar", "temel"),
            ("seviye_destek", None, "destek"), ("seviye_ileri", None, "ileri")]
