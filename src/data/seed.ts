import { SAUCES } from "./menu";
import type { Category, Product } from "./types";

/** Panelde "Başlangıç menüsünü yükle" bunu veritabanına yazar. */
const EXTRA: [string, string, number, string][] = [
  ["Klasikliyo", "Haşlanmış, didiklenmiş tavuk.", 0, "#E8C99B"],
  ["Nohutluyo", "Haşlanmış nohut.", 0, "#C9A227"],
  ["Lezzetliyo", "Şefin özel karışım soslu tavuk.", 1, "#FF5A1F"],
  ["Porçiniliyo", "Porçini mantarlı soslu tavuk.", 0, "#A9805B"],
  ["Tatlı Ekşiliyo", "Tatlı chili soslu tavuk.", 1, "#E0401A"],
  ["Çedarlıyo", "Çedar peynirli soslu tavuk.", 0, "#FFB800"],
  ["Periliyo", "Peri peri soslu tavuk.", 2, "#FF2A2A"],
  ["Dağ Kekikliyo", "Dağ kekikli soslu tavuk.", 0, "#8FA84B"],
  ["Köri Mantarlıyo", "Mantarlı köri soslu tavuk.", 1, "#D9A400"],
  ["Cafe de Paris'liyo", "Cafe de Paris soslu tavuk.", 0, "#C8B458"],
  ["Pestolu", "Pesto soslu.", 0, "#6FA343"],
];

const DRINKS: [string, number][] = [["Kutu içecek (Coca Cola, Fanta, Sprite)", 70], ["Büyük ayran", 40], ["Küçük ayran", 30], ["Sade soda", 20], ["Limonlu soda", 30], ["Şalgam (acılı / acısız)", 45], ["Su", 20]];

const slug = (s: string) => s.toLocaleLowerCase("tr").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const bowls = (category: Exclude<Category, "icecek">, suffix: string): Product[] => [
  ...SAUCES.map((s, i) => ({ id: `${s.id}-${category}`, name: `${s.name} ${suffix}`, price: 250, description: s.description, category, imageUrl: s.image.pilav, isActive: true, sort: i, heat: s.heat, color: s.glow })),
  ...EXTRA.map(([name, description, heat, color], i) => ({ id: `${slug(name)}-${category}`, name: `${name} ${suffix}`, price: 250, description, category, imageUrl: "", isActive: false, sort: 10 + i, heat, color })),
];

export const SEED: Product[] = [
  ...bowls("pilav", "Pilav"),
  ...bowls("makarna", "Makarna"),
  ...DRINKS.map(([name, price], i) => ({ id: slug(name), name, price, description: "", category: "icecek" as const, imageUrl: "", isActive: true, sort: i, heat: 0, color: "#FF5A1F" })),
];
