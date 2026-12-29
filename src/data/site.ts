export const SITE = {
  name: "İldem Pilavliyo",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phoneText: "(0352) 233 62 33",
  phoneHref: "tel:+903522336233",
  phoneIntl: "+903522336233",
  address:
    "Şehit Jandarma Onbaşı, Yeşilyurt, Şht. Teğ. Onbaşı Hakan Türk Cd. No:69 D:B, 38113 Melikgazi / Kayseri (İldem)",
  orderUrl: "https://tgoyemek.com/restoranlar/510424",
};

const q = encodeURIComponent(
  "İldem Pilavliyo, Şht. Teğ. Onbaşı Hakan Türk Cd. No:69, Melikgazi, Kayseri",
);

export const MAPS = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  embed: `https://www.google.com/maps?q=${q}&z=16&hl=tr&output=embed`,
  // Google İşletme Profili > "Yorum iste" bağlantınızı buraya yapıştırın.
  review: `https://www.google.com/maps/search/?api=1&query=${q}`,
};

/** Yalnızca gerçek, izinli müşteri yorumlarını ekleyin. Liste boşken kartlar gizlenir. */
export const REVIEWS: { name: string; text: string; stars: 1 | 2 | 3 | 4 | 5 }[] = [];

/** WhatsApp sipariş numarası, 90 ile başlayan 12 hane (örn. 905XXXXXXXXX). Boşken WhatsApp butonları gizlenir. */
export const WHATSAPP: string = "";
export const hasWhatsApp = /^905\d{9}$/.test(WHATSAPP);
export const waLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const PRICE = { dineIn: 230, delivery: 250, minOrder: 250, minutes: 20 };

export const DRINK_PRICES: [string, number][] = [
  ["Kutu içecek (Coca Cola, Fanta, Sprite)", 70],
  ["Büyük ayran", 40],
  ["Küçük ayran", 30],
  ["Sade soda", 20],
  ["Limonlu soda", 30],
  ["Şalgam (acılı / acısız)", 45],
  ["Su", 20],
  ["Sınırsız içecek", 50],
];

export const PRIORITY_AREAS = ["İldem", "Beyazşehir", "TOKİ", "Serkent"];
export const DISTRICTS = ["Melikgazi", "Kocasinan"];
export const PLATFORMS = ["Trendyol Go", "Yemeksepeti", "Getir", "Migros Yemek", "Uber Eats"];

export const FAQ: [string, string][] = [
  ["İldem Pilavliyo gece kaça kadar açık?", "Her gün 11:00'den gece 03:00'e kadar açığız."],
  ["Soslu tavuk pilav ve makarna fiyatı ne kadar?", `Dükkânda ${PRICE.dineIn} TL, paket serviste ${PRICE.delivery} TL. Pilav ve makarna, tüm soslar aynı fiyat.`],
  ["Hangi mahallelere paket servis var?", "Melikgazi ve Kocasinan'ın bütün mahallelerine; önceliğimiz İldem, Beyazşehir, TOKİ ve Serkent."],
  ["Paket servis ne kadar sürede gelir, minimum tutar var mı?", `Süre yaklaşık ${PRICE.minutes} dakikadır; uzak mahallelerde ve yoğun saatlerde uzayabilir. Minimum sipariş tutarı ${PRICE.minOrder} TL'dir.`],
  ["Dükkânda oturup yiyebilir miyim, gel-al var mı?", "Evet. Oturma yerimiz, gel-al ve paket servisimiz var."],
  ["Nasıl sipariş verebilirim?", `${"(0352) 233 62 33"} numarasını arayarak ya da ${PLATFORMS.join(", ")} üzerinden.`],
  ["Acısız seçenek var mı?", "Gravliyo ve Soyalıyo acısızdır; Meksikaliyo en acı olanıdır."],
];
