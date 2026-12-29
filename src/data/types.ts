export type Category = "pilav" | "makarna" | "icecek";

export type Product = {
  id: string; name: string; price: number; description: string; category: Category;
  imageUrl: string; isActive: boolean; sort: number; heat: number; color: string;
};

export type Settings = {
  isOrderingOpen: boolean;
  workingHours: { open: number; close: number };
  announcement: string;
  dineInPrice: number;
  minOrder: number;
};

export const DEFAULT_SETTINGS: Settings = { isOrderingOpen: true, workingHours: { open: 11, close: 3 }, announcement: "", dineInPrice: 230, minOrder: 250 };

export function isOpenNow({ open, close }: Settings["workingHours"]) {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Europe/Istanbul" }).format(new Date()));
  return close > open ? hour >= open && hour < close : hour >= open || hour < close;
}
