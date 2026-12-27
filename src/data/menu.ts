export type Base = "pilav" | "makarna";

export const BASES: Record<Base, { label: string; suffix: string; icon: string; phrase: string }> = {
  pilav: { label: "Tereyağlı Pirinç Pilavı", suffix: "Pilav", icon: "🍚", phrase: "tereyağlı pirinç pilavı" },
  makarna: { label: "Sıcak Makarna", suffix: "Makarna", icon: "🍝", phrase: "taze makarna" },
};

export type Sauce = {
  id: string;
  name: string;
  /** Makarna fotoğrafı eklediğinizde yalnızca "makarna" satırını değiştirin. */
  image: Record<Base, string>;
  glow: string;
  heat: 0 | 1 | 2 | 3;
  taste: string;
  sauce: string;
  description: string;
};

const img = (file: string): Record<Base, string> => ({
  pilav: `/images/${file}.png`,
  makarna: `/images/${file}.png`,
});

export const SAUCES: Sauce[] = [
  { id: "barbekuluyo", name: "Barbekülüyo", image: img("soya-barbeku"), glow: "#E0401A", heat: 1,
    taste: "İsli · Tatlı-ekşi", sauce: "isli, tatlı-ekşi barbekü sos",
    description: "İsli ve tatlı-ekşi barbekü sosla parlayan, lokum gibi tavuk parçaları." },
  { id: "koriliyo", name: "Köriliyo", image: img("koriliyo"), glow: "#FFB800", heat: 1,
    taste: "Kremamsı · Baharatlı", sauce: "kremamsı özel baharatlı köri sos",
    description: "Özel baharat karışımlı, kıvamı yerinde köri sosla altın sarısı tavuk." },
  { id: "mangalliyo", name: "Mangallıyo", image: img("mangalliyo"), glow: "#FF5A1F", heat: 1,
    taste: "Tütsülü · Mangal aroması", sauce: "tütsü mangal sos",
    description: "Mangal keyfini kâseye taşıyan tütsü aromalı sosla yumuşacık tavuk." },
  { id: "gravliyo", name: "Gravliyo", image: img("gravliyo"), glow: "#E8C99B", heat: 0,
    taste: "Kremamsı · Yumuşak", sauce: "Fransız usulü kremamsı gravy sos",
    description: "Fransız usulü kremamsı gravy sos ve otlarla dengeli, acısız bir lezzet." },
  { id: "soyaliyo", name: "Soyalıyo", image: img("soya-barbeku"), glow: "#C97A10", heat: 0,
    taste: "Karamelize · Umami", sauce: "karamelize soya sos",
    description: "Uzak Doğu esintili karamelize soya sos ve taze yeşil soğan." },
  { id: "meksikaliyo", name: "Meksikaliyo", image: img("meksikaliyo"), glow: "#FF2A2A", heat: 3,
    taste: "Acı · Ateşli", sauce: "ateşli Meksika acı sos",
    description: "Acı sevenlere: kıpkırmızı, ateşli Meksika sosuyla kaplı tavuk." },
];

export const HEAT_LABELS = ["Acısız", "Hafif", "Orta", "Çok acı"] as const;
export const DRINKS = ["Ayran", "Coca Cola", "Fanta", "Sprite"];
export const productName = (s: Sauce, base: Base) => `${s.name} ${BASES[base].suffix}`;
/** Makarna için ayrı fotoğraf henüz yoksa true. */
export const isRicePhoto = (s: Sauce, base: Base) => base === "makarna" && s.image.makarna === s.image.pilav;
export const productAlt = (s: Sauce, base: Base) =>
  `${s.name}: siyah kâsede ${BASES[isRicePhoto(s, base) ? "pilav" : base].phrase} üzerinde ${s.sauce}lu tavuk`;
