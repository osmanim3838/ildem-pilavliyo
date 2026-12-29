/** Ziyaretçi tarafı Firestore REST kullanır: Firebase SDK'sı indirilmez, sayfa hızlı kalır. */
import { firebaseConfig, EMULATOR } from "./firebase-config";
import { SEED } from "@/data/seed";
import { DEFAULT_SETTINGS, type Product, type Settings } from "@/data/types";

const host = EMULATOR ? "http://127.0.0.1:8080" : "https://firestore.googleapis.com";
const root = `projects/${firebaseConfig.projectId}/databases/(default)/documents`;
export const docsUrl = `${host}/v1/${root}`;
const key = `key=${firebaseConfig.apiKey}`;

type Value = { stringValue?: string; integerValue?: string; doubleValue?: number; booleanValue?: boolean; mapValue?: { fields?: Fields }; arrayValue?: { values?: Value[] } };
type Fields = Record<string, Value>;

const decode = (v: Value): unknown =>
  v.stringValue ?? (v.integerValue !== undefined ? Number(v.integerValue) : undefined) ?? v.doubleValue ?? v.booleanValue ??
  (v.mapValue ? fromFields(v.mapValue.fields ?? {}) : v.arrayValue ? (v.arrayValue.values ?? []).map(decode) : null);
export const fromFields = (fields: Fields) => Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decode(v)]));

function encode(value: unknown): Value {
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "number") return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encode) } };
  return { mapValue: { fields: toFields(value as object) } };
}
const toFields = (o: object): Fields => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, encode(v)]));

/** Veritabanı boş ya da erişilemezse sitedeki başlangıç menüsü gösterilir. */
export async function loadShop(init?: RequestInit): Promise<{ products: Product[]; settings: Settings }> {
  let products = SEED;
  let settings = DEFAULT_SETTINGS;
  try {
    const signal = AbortSignal.timeout(5000);
    const [p, s] = await Promise.all([fetch(`${docsUrl}/products?pageSize=300&${key}`, { ...init, signal }), fetch(`${docsUrl}/settings/shop?${key}`, { ...init, signal })]);
    if (p.ok) {
      const { documents } = (await p.json()) as { documents?: { name: string; fields: Fields }[] };
      if (documents?.length) products = documents.map((d) => ({ ...(fromFields(d.fields) as Product), id: d.name.split("/").pop()! }));
    }
    if (s.ok) settings = { ...DEFAULT_SETTINGS, ...(fromFields(((await s.json()) as { fields: Fields }).fields) as Partial<Settings>) };
  } catch {}
  return { products: [...products].sort((a, b) => a.sort - b.sort || a.name.localeCompare(b.name, "tr")), settings };
}

const commit = (writes: unknown[]) => fetch(`${docsUrl}:commit?${key}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ writes }), keepalive: true });

export type NewOrder = { customerName: string; phone: string; address: string; note: string; items: { id: string; name: string; qty: number; price: number }[]; totalPrice: number };

export async function createOrder(order: NewOrder) {
  const id = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
  const response = await commit([{
    update: { name: `${root}/orders/${id}`, fields: toFields({ ...order, userId: "", source: "site", status: "yeni" }) },
    currentDocument: { exists: false },
    updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
  }]);
  if (!response.ok) throw new Error(String(response.status));
  return id.slice(0, 5).toUpperCase();
}

/** İş günü gece 03:00'te biter; Türkiye UTC+3 olduğu için UTC tarihi iş gününe denk gelir. */
export const businessDay = (date = new Date()) => date.toISOString().slice(0, 10);

export function countEvent(type: string) {
  commit([{ update: { name: `${root}/stats/${businessDay()}`, fields: {} }, updateMask: { fieldPaths: [] }, updateTransforms: [{ fieldPath: type, increment: { integerValue: "1" } }] }]).catch(() => {});
}
