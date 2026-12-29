/** Yönetim paneli: Firebase SDK ile giriş ve temel CRUD işlemleri. */
import { getApps, initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { addDoc, collection, connectFirestoreEmulator, deleteDoc, doc, getFirestore, serverTimestamp, setDoc, updateDoc, writeBatch } from "firebase/firestore";
import { EMULATOR, firebaseConfig } from "./firebase-config";
import { SEED } from "@/data/seed";
import { DEFAULT_SETTINGS, type Product, type Settings } from "@/data/types";

const fresh = getApps().length === 0;
const app = fresh ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const db = getFirestore(app);
if (EMULATOR && fresh) {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
}

export async function saveProduct(product: Omit<Product, "id">, id?: string) {
  if (id) await setDoc(doc(db, "products", id), product);
  else await addDoc(collection(db, "products"), product);
}
export const updateProduct = (id: string, patch: Partial<Product>) => updateDoc(doc(db, "products", id), patch);
export const removeProduct = (id: string) => deleteDoc(doc(db, "products", id));
export const saveSettings = (settings: Settings) => setDoc(doc(db, "settings", "shop"), settings);
export const setOrderStatus = (id: string, status: string) => updateDoc(doc(db, "orders", id), { status });
export const addManualOrder = (order: object) => addDoc(collection(db, "orders"), { userId: "", note: "", status: "yeni", ...order, createdAt: serverTimestamp() });

export async function seedDatabase() {
  const batch = writeBatch(db);
  SEED.forEach(({ id, ...product }) => batch.set(doc(db, "products", id), product));
  batch.set(doc(db, "settings", "shop"), DEFAULT_SETTINGS);
  await batch.commit();
}

/** Fotoğrafı küçültüp WebP olarak veritabanına yazar (ücretli Storage planı gerekmez). */
export async function uploadPhoto(file: File) {
  const bitmap = await createImageBitmap(file);
  let size = 900;
  let url = "";
  do {
    const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    url = canvas.toDataURL("image/webp", 0.82);
    size -= 150;
  } while (url.length > 350_000 && size >= 300);
  if (!url.startsWith("data:image/webp")) throw new Error("Bu tarayıcı WebP üretemiyor. Chrome kullanın.");
  const ref = await addDoc(collection(db, "images"), { data: url.split(",")[1] });
  return `/foto/${ref.id}`;
}
export const removePhoto = (url: string) => (url.startsWith("/foto/") ? deleteDoc(doc(db, "images", url.slice(6))) : Promise.resolve());
