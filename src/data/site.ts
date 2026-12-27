export const SITE = {
  name: "İldem Pilavliyo",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phoneText: "0554 541 82 05",
  phoneHref: "tel:+905545418205",
  phoneIntl: "+905545418205",
  address:
    "Şehit Jandarma Onbaşı, Yeşilyurt, Şht. Teğ. Onbaşı Hakan Türk Cd. No:69 D:B, 38113 Melikgazi / Kayseri (İldem)",
  orderUrl: "https://tgoyemek.com/restoranlar/510424",
};

const q = encodeURIComponent(SITE.address);

export const MAPS = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  embed: `https://www.google.com/maps?q=${q}&z=16&hl=tr&output=embed`,
  // Google İşletme Profili > "Yorum iste" bağlantınızı buraya yapıştırın.
  review: `https://www.google.com/maps/search/?api=1&query=${q}`,
};

/** Yalnızca gerçek, izinli müşteri yorumlarını ekleyin. Liste boşken kartlar gizlenir. */
export const REVIEWS: { name: string; text: string; stars: 1 | 2 | 3 | 4 | 5 }[] = [];
