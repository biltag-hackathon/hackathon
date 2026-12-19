export type Question = [
  prompt: string,
  options: string[],
  correct: number,
  explanation: string,
];
export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  intro: string;
  example: string;
  parts: number;
  filled: number;
  caption: string;
  questions: Question[];
};

export const lessons: Lesson[] = [
  {
    id: "parts",
    title: "Pay ve payda",
    minutes: 4,
    parts: 8,
    filled: 3,
    caption: "3/8",
    intro:
      "Bir bütünü eşit parçalara böldüğünde, toplam parça sayısını aşağıya (payda), seçtiğin parça sayısını yukarıya (pay) yazarsın.",
    example:
      "Sekiz eşit parçanın üçü boyalı. Pay 3, payda 8. Bu kesri sekizde üç diye okuruz.",
    questions: [
      [
        "5/9 kesrinin paydası kaçtır?",
        ["5", "9", "4"],
        1,
        "Payda, çizginin altındaki sayıdır. Burada bütün 9 eşit parçaya ayrılmış.",
      ],
      [
        "Bir elmayı 4 eşit dilime bölüp 1 dilimini yedin. Elmanın ne kadarını yedin?",
        ["1/4", "3/4", "4/1"],
        0,
        "Yediğin dilim sayısı 1, toplam dilim sayısı 4.",
      ],
      [
        "12 şutun 3’ü gol oldu. Gol olan şutların tüm şutlara oranı hangisi?",
        ["12/3", "9/12", "3/12"],
        2,
        "Pay gol sayısını, payda tüm şutları gösterir. 3/12 aynı zamanda 1/4 eder.",
      ],
    ],
  },
  {
    id: "equal",
    title: "Denk kesirler",
    minutes: 5,
    parts: 6,
    filled: 3,
    caption: "3/6 = 1/2",
    intro:
      "Aynı miktarı farklı sayılarla ifade eden kesirlere denk kesirler denir. Payı ve paydayı aynı pozitif tam sayıyla çarpmak kesrin değerini değiştirmez.",
    example:
      "Altı eşit parçanın üçü boyalı. Boyalı ve boyasız kısımlar aynı büyüklükte. Yani bütünün yarısı boyalı.",
    questions: [
      [
        "1/2 kesrine hangisi denktir?",
        ["1/4", "2/4", "2/3"],
        1,
        "Payı ve paydayı 2 ile çarparsak 2/4 elde ederiz.",
      ],
      [
        "2/3 kesrinin paydası 9 olursa aynı değeri korumak için pay kaç olmalı?",
        ["6", "3", "8"],
        0,
        "3’ü 9 yapmak için 3 ile çarparız. Pay da 2 × 3 = 6 olur.",
      ],
      [
        "4/8 kesrini en sade biçimde nasıl yazarsın?",
        ["2/4", "1/4", "1/2"],
        2,
        "Pay ve paydayı 4’e böldüğümüzde 1/2 kalır. 2/4 denktir ama daha da sadeleşir.",
      ],
    ],
  },
  {
    id: "compare",
    title: "Kesirleri karşılaştırma",
    minutes: 6,
    parts: 5,
    filled: 4,
    caption: "4/5 > 2/5",
    intro:
      "Paydalar eşitse parçalar aynı büyüklüktedir. Payı daha büyük olan kesir daha büyüktür. Paydalar farklıysa önce denk kesirlerden yararlanabilirsin.",
    example:
      "Aynı büyüklükte iki çikolata düşün. Beş eşit parçadan dördünü almak, ikisini almaktan daha fazladır.",
    questions: [
      [
        "Hangisi 3/7’den büyüktür?",
        ["1/7", "2/7", "5/7"],
        2,
        "Her parça yedide bir. Beş parça üç parçadan fazladır.",
      ],
      [
        "Hangisi daha büyük?",
        ["1/2", "1/4", "Eşitler"],
        0,
        "1/2, 2/4 ile aynıdır. İki çeyrek bir çeyrekten büyüktür.",
      ],
      [
        "2/3 ile 5/6 arasındaki ilişki hangisi?",
        ["2/3 > 5/6", "2/3 < 5/6", "2/3 = 5/6"],
        1,
        "2/3 yerine 4/6 yazabiliriz. 4/6, 5/6’dan küçüktür.",
      ],
    ],
  },
];
