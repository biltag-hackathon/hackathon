// EşitAI mobil ortak tema: renkler, yazı boyutları, köşe yuvarlaklığı ve boşluklar.
// Ekranlar renkleri burada tanımlı adlarla kullanır; tek yerden değiştirilir.

export const renk = {
  pine: "#07644e", // ana yeşil (düğmeler, vurgular)
  pineKoyu: "#075644",
  teal: "#006d60", // alt menü ve ana sayfa vurgusu
  ink: "#162f2c", // ana yazı rengi
  inkMavi: "#142e3b",
  soluk: "#516475", // pasif simge / ikincil yazı
  cizgi: "#e1e5de", // kenarlık ve ayraç
  zemin: "#f7f8f4",
  beyaz: "#ffffff",
  sari: "#ffcb5a", // uyarı / öne çıkarma
  aktifZemin: "#d5f7ef",
  hata: "#963311",
};

// Yazı boyutları (pt). En küçük okunur boyut 14.
export const boyut = {
  kucuk: 14,
  govde: 16,
  baslik: 20,
  buyukBaslik: 26,
} as const;

export const kose = { kucuk: 8, orta: 14, buyuk: 22, tam: 999 } as const;
export const bosluk = { xs: 4, s: 8, m: 12, l: 16, xl: 24 } as const;

// Büyük yazı ayarı açıksa boyutu 1,2 kat büyütür.
export const olcek = (size: number, large: boolean) => size * (large ? 1.2 : 1);

// Dokunma hedefi: geniş hedef ayarı açıksa 62, değilse 48 (en az 48 önerilir).
export const hedef = (genis: boolean) => (genis ? 62 : 48);
