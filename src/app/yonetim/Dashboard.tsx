"use client";

import { useEffect, useRef, useState } from "react";
import { FirebaseError } from "firebase/app";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { collection, limit, onSnapshot, orderBy, query, type Timestamp } from "firebase/firestore";
import { addManualOrder, auth, db, removePhoto, removeProduct, saveProduct, saveSettings, seedDatabase, setOrderStatus, updateProduct, uploadPhoto } from "@/lib/admin";
import { ADMIN_EMAILS, ADMIN_UIDS } from "@/lib/firebase-config";
import { DEFAULT_SETTINGS, type Category, type Product, type Settings } from "@/data/types";
import { businessDay } from "@/lib/rest";

const input = "min-h-11 w-full rounded-xl border border-white/15 bg-ink px-3";
const card = "rounded-3xl border border-white/10 bg-coal p-5";
const chip = "min-h-10 cursor-pointer rounded-full bg-white/10 px-3 text-xs font-bold disabled:bg-fire disabled:text-ink";
const STATUSES = ["yeni", "hazırlanıyor", "tamamlandı", "iptal"];
const CATEGORIES: [Category, string][] = [["pilav", "Pilav"], ["makarna", "Makarna"], ["icecek", "İçecek"]];

type Order = { id: string; customerName: string; phone: string; address: string; note: string; items: { id: string; name: string; qty: number; price: number }[]; totalPrice: number; status: string; source: string; createdAt: Timestamp | null };

function isAdmin(user: User) {
  return ADMIN_UIDS.some((uid) => uid === user.uid);
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => onAuthStateChanged(auth, setUser), []);
  if (user === undefined) return <p className="p-8">Yükleniyor…</p>;
  if (!user) return <Login />;
  if (!isAdmin(user)) return <Verify />;
  return <Manage />;
}

function Login() {
  const [message, setMessage] = useState("");
  return (
    <main className="mx-auto max-w-sm px-4 py-24">
      <h1 className="text-3xl">Yönetim paneli</h1>
      <form className="mt-6 space-y-3" onSubmit={async (e) => {
        e.preventDefault();
        const password = String(new FormData(e.currentTarget).get("password"));
        setMessage("");
        try {
          for (const email of ADMIN_EMAILS) {
            try {
              await signInWithEmailAndPassword(auth, email, password);
              return;
            } catch (error) {
              if (error instanceof FirebaseError && ["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found"].includes(error.code)) continue;
              throw error;
            }
          }
          setMessage("Şifre yanlış veya yönetici hesabı bulunamadı.");
        } catch (error) {
          setMessage(error instanceof Error ? error.message : "Giriş başarısız.");
        }
      }}>
        <label className="block text-sm">Yönetici şifresi<input className={input} type="password" name="password" autoComplete="current-password" required /></label>
        <button className="btn btn-fire w-full cursor-pointer">Giriş</button>
        <p role="alert" className="text-sm text-amber">{message}</p>
      </form>
    </main>
  );
}

function Verify() {
  return (
    <main className="mx-auto max-w-sm space-y-3 px-4 py-24 text-center">
      <h1 className="text-2xl">Bu hesap yönetici değil</h1>
      <p className="text-white/70">Yönetici yetkisi tanımlı değil.</p>
      <button type="button" className="underline" onClick={() => signOut(auth)}>Çıkış</button>
    </main>
  );
}

function Manage() {
  const [tab, setTab] = useState("Siparişler");
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [stats, setStats] = useState<Record<string, number>>({});
  const [error, setError] = useState("");
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const known = useRef<Set<string> | null>(null);

  const run = (job: Promise<unknown>) => job.then(() => setError(""), (e: Error) => setError(e.message));

  const beep = () => {
    const ctx = audio.current;
    if (!ctx) return;
    [0, 0.25, 0.5].forEach((at) => { const o = ctx.createOscillator(); o.frequency.value = 880; o.connect(ctx.destination); o.start(ctx.currentTime + at); o.stop(ctx.currentTime + at + 0.15); });
  };

  useEffect(() => {
    const fail = (e: Error) => setError(e.message);
    const stops = [
      onSnapshot(query(collection(db, "orders"), orderBy("createdAt", "desc"), limit(200)), (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Order);
        if (known.current && list.some((o) => !known.current!.has(o.id))) { beep(); document.title = "🔔 Yeni sipariş"; }
        known.current = new Set(list.map((o) => o.id));
        setOrders(list);
        // KVKK: 90 günden eski siparişlerde kişisel bilgiler silinir.
        const cutoff = Date.now() - 90 * 86_400_000;
        list.filter((o) => o.phone && o.createdAt && o.createdAt.toMillis() < cutoff).forEach((o) => import("firebase/firestore").then(({ doc, updateDoc }) => updateDoc(doc(db, "orders", o.id), { customerName: "", phone: "", address: "", note: "" })));
      }, fail),
      onSnapshot(collection(db, "products"), (snap) => setProducts(snap.docs.map((d) => ({ ...(d.data() as Product), id: d.id })).sort((a, b) => a.category.localeCompare(b.category) || a.sort - b.sort)), fail),
      onSnapshot(collection(db, "settings"), (snap) => snap.docs.forEach((d) => d.id === "shop" && setSettings({ ...DEFAULT_SETTINGS, ...(d.data() as Settings) })), fail),
      onSnapshot(collection(db, "stats"), (snap) => setStats((snap.docs.find((d) => d.id === businessDay())?.data() ?? {}) as Record<string, number>), fail),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);

  const today = orders.filter((o) => o.status !== "iptal" && o.createdAt && businessDay(o.createdAt.toDate()) === businessDay());

  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-6">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl">İldem Pilavliyo · Yönetim</h1>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn glass cursor-pointer text-sm" onClick={() => { audio.current ??= new AudioContext(); setSound(true); beep(); }}>{sound ? "🔔 Ses açık" : "🔕 Sesli uyarı"}</button>
          <button type="button" className={`btn cursor-pointer text-sm ${settings.isOrderingOpen ? "glass" : "btn-fire"}`} onClick={() => run(saveSettings({ ...settings, isOrderingOpen: !settings.isOrderingOpen }))}>{settings.isOrderingOpen ? "Sipariş açık · Durdur" : "Sipariş KAPALI · Aç"}</button>
          <button type="button" className="btn cursor-pointer text-sm" onClick={() => signOut(auth)}>Çıkış</button>
        </div>
      </header>
      {error && <p role="alert" className="rounded-xl bg-fire/20 p-3 text-sm">Hata: {error}</p>}
      <nav className="flex flex-wrap gap-2">{["Siparişler", "Ürünler", "Ayarlar", "Özet"].map((t) => <button key={t} type="button" disabled={tab === t} className={`${chip} !text-sm`} onClick={() => setTab(t)}>{t}</button>)}</nav>
      {tab === "Siparişler" && <Orders orders={orders} products={products} run={run} />}
      {tab === "Ürünler" && <Products products={products} run={run} />}
      {tab === "Ayarlar" && <SettingsForm key={JSON.stringify(settings)} settings={settings} run={run} />}
      {tab === "Özet" && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[["Bugünkü sipariş", today.length], ["Bugünkü tutar", `${today.reduce((n, o) => n + o.totalPrice, 0)} TL`], ["Sayfa görüntüleme", stats.view ?? 0], ["WhatsApp tıklama", stats.whatsapp ?? 0], ["Arama tıklama", stats.call ?? 0], ["Yol tarifi", stats.directions ?? 0], ["Yemeksepeti", stats.yemeksepeti ?? 0], ["Trendyol Go", stats.trendyol ?? 0]].map(([label, value]) => (
            <div key={label} className={card}><p className="text-xs text-white/60">{label}</p><p className="mt-1 text-2xl font-extrabold">{value}</p></div>
          ))}
        </div>
      )}
    </main>
  );
}

type Run = (job: Promise<unknown>) => void;

function Orders({ orders, products, run }: { orders: Order[]; products: Product[]; run: Run }) {
  return (
    <div className="space-y-3">
      <details className={card}>
        <summary className="cursor-pointer font-bold">+ Telefon / WhatsApp siparişi ekle</summary>
        <form className="mt-3 grid gap-2 sm:grid-cols-3" onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget;
          const d = Object.fromEntries(new FormData(f)) as Record<string, string>;
          const p = products.find((x) => x.id === d.product);
          if (!p) return;
          const qty = Math.max(1, Math.trunc(Number(d.qty)) || 1);
          run(addManualOrder({ source: d.source, customerName: d.name, phone: d.phone, address: d.address, items: [{ id: p.id, name: p.name, qty, price: p.price }], totalPrice: qty * p.price }));
          f.reset();
        }}>
          <select name="source" aria-label="Kanal" className={input}><option value="telefon">Telefon</option><option value="whatsapp">WhatsApp</option></select>
          <select name="product" aria-label="Ürün" className={input}>{products.filter((p) => p.isActive).map((p) => <option key={p.id} value={p.id}>{p.name} ({p.price} TL)</option>)}</select>
          <input name="qty" aria-label="Adet" type="number" min={1} defaultValue={1} className={input} />
          <input name="name" aria-label="Ad" placeholder="Ad" className={input} />
          <input name="phone" aria-label="Telefon" placeholder="Telefon" className={input} />
          <input name="address" aria-label="Adres" placeholder="Adres" className={input} />
          <button className="btn btn-fire cursor-pointer sm:col-span-3">Kaydet</button>
        </form>
      </details>
      {orders.length === 0 && <p className="text-white/60">Henüz sipariş yok.</p>}
      {orders.slice(0, 60).map((o) => {
        // Ziyaretçi tutarı değiştirmiş olabilir: güncel fiyatlarla karşılaştır.
        const expected = o.items.reduce((n, i) => n + i.qty * (products.find((p) => p.id === i.id)?.price ?? i.price), 0);
        return (
          <article key={o.id} className={`${card} ${o.status === "yeni" ? "!border-fire" : ""}`}>
            <p className="flex flex-wrap justify-between gap-2 font-bold"><span>#{o.id.slice(0, 5).toUpperCase()} · {o.createdAt?.toDate().toLocaleString("tr-TR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })} · {o.source}</span><span>{o.totalPrice} TL</span></p>
            {expected !== o.totalPrice && <p className="text-sm text-amber">⚠ Güncel fiyatla tutar {expected} TL. Kontrol et.</p>}
            <p className="mt-2">{o.items.map((i) => `${i.qty} x ${i.name}`).join(", ")}</p>
            <p className="mt-1 text-sm text-white/70">{[o.customerName, o.address].filter(Boolean).join(" · ")}</p>
            {o.phone && <a className="text-sm font-semibold text-amber underline" href={`tel:${o.phone.replace(/[^\d+]/g, "")}`}>{o.phone}</a>}
            {o.note && <p className="text-sm text-white/70">Not: {o.note}</p>}
            <div className="mt-3 flex flex-wrap gap-2">{STATUSES.map((s) => <button key={s} type="button" className={chip} disabled={o.status === s} onClick={() => run(setOrderStatus(o.id, s))}>{s}</button>)}</div>
          </article>
        );
      })}
    </div>
  );
}

function Products({ products, run }: { products: Product[]; run: Run }) {
  const [editing, setEditing] = useState<Product | "new" | null>(null);
  const [busy, setBusy] = useState(false);
  const current = editing === "new" ? null : editing;

  if (products.length === 0 && !editing)
    return (
      <div className={`${card} space-y-3`}>
        <p>Veritabanında ürün yok.</p>
        <button type="button" className="btn btn-fire cursor-pointer" onClick={() => run(seedDatabase())}>Başlangıç menüsünü yükle</button>
      </div>
    );

  if (editing)
    return (
      <form key={current?.id ?? "new"} className={`${card} grid gap-3`} onSubmit={async (e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const file = d.get("photo") as File;
        setBusy(true);
        run((async () => {
          const imageUrl = file.size ? await uploadPhoto(file) : (current?.imageUrl ?? "");
          await saveProduct({
            name: String(d.get("name")).trim(), price: Math.round(Number(d.get("price"))), description: String(d.get("description")).trim(),
            category: d.get("category") as Category, imageUrl, isActive: d.get("isActive") === "on", sort: Number(d.get("sort")) || 0,
            heat: Number(d.get("heat")), color: String(d.get("color")),
          }, current?.id);
          if (file.size && current) await removePhoto(current.imageUrl);
          setEditing(null);
        })().finally(() => setBusy(false)));
      }}>
        <h2 className="text-xl">{current ? "Ürünü düzenle" : "Yeni ürün"}</h2>
        <label className="text-sm">Ürün adı<input name="name" className={input} defaultValue={current?.name} required maxLength={60} /></label>
        <label className="text-sm">Paket fiyatı (TL)<input name="price" type="number" min={1} className={input} defaultValue={current?.price ?? 250} required /></label>
        <label className="text-sm">Açıklama<textarea name="description" className={`${input} py-2`} rows={3} defaultValue={current?.description} maxLength={300} /></label>
        <label className="text-sm">Kategori<select name="category" className={input} defaultValue={current?.category ?? "pilav"}>{CATEGORIES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label className="text-sm">Fotoğraf {current?.imageUrl && "(boş bırakırsan mevcut kalır)"}<input name="photo" type="file" accept="image/*" className={`${input} py-2`} /></label>
        <label className="text-sm">Acılık<select name="heat" className={input} defaultValue={current?.heat ?? 0}>{["Acısız", "Hafif", "Orta", "Çok acı"].map((l, i) => <option key={l} value={i}>{l}</option>)}</select></label>
        <label className="text-sm">Işık rengi<input name="color" type="color" className={input} defaultValue={current?.color ?? "#ff5a1f"} /></label>
        <label className="text-sm">Sıra<input name="sort" type="number" className={input} defaultValue={current?.sort ?? 99} /></label>
        <label className="flex items-center gap-2"><input name="isActive" type="checkbox" className="size-5" defaultChecked={current?.isActive ?? true} /> Sitede görünsün</label>
        <div className="flex gap-2">
          <button className="btn btn-fire cursor-pointer" disabled={busy}>{busy ? "Kaydediliyor…" : "Kaydet"}</button>
          <button type="button" className="btn glass cursor-pointer" onClick={() => setEditing(null)}>Vazgeç</button>
        </div>
      </form>
    );

  return (
    <div className="space-y-2">
      <button type="button" className="btn btn-fire cursor-pointer" onClick={() => setEditing("new")}>+ Yeni ürün</button>
      {products.map((p) => (
        <div key={p.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-coal p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {p.imageUrl ? <img src={p.imageUrl} alt="" className="size-12 object-contain" /> : <span className="grid size-12 place-items-center text-2xl">🍽️</span>}
          <span className="min-w-40 flex-1 font-semibold">{p.name}<span className="block text-xs text-white/60">{p.category}</span></span>
          <label className="flex items-center gap-1 text-sm">
            <input key={p.price} aria-label={`${p.name} fiyatı`} type="number" min={1} defaultValue={p.price} className={`${input} !w-24`} onBlur={(e) => { const price = Math.round(Number(e.target.value)); if (price > 0 && price !== p.price) run(updateProduct(p.id, { price })); }} /> TL
          </label>
          <button type="button" className={`${chip} ${p.isActive ? "!bg-emerald-600" : ""}`} onClick={() => run(updateProduct(p.id, { isActive: !p.isActive }))}>{p.isActive ? "Satışta" : "Kapalı"}</button>
          <button type="button" className={chip} onClick={() => setEditing(p)}>Düzenle</button>
          <button type="button" className={chip} onClick={() => confirm(`${p.name} silinsin mi?`) && run(removeProduct(p.id).then(() => removePhoto(p.imageUrl)))}>Sil</button>
        </div>
      ))}
    </div>
  );
}

function SettingsForm({ settings, run }: { settings: Settings; run: Run }) {
  return (
    <form className={`${card} grid gap-3`} onSubmit={(e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      run(saveSettings({
        ...settings, announcement: String(d.get("announcement")).trim(), workingHours: { open: Number(d.get("open")), close: Number(d.get("close")) },
        dineInPrice: Number(d.get("dineIn")), minOrder: Number(d.get("minOrder")),
      }));
    }}>
      <label className="text-sm">Duyuru (boşsa görünmez)<input name="announcement" className={input} defaultValue={settings.announcement} maxLength={140} /></label>
      <label className="text-sm">Sipariş açılış saati<input name="open" type="number" min={0} max={23} className={input} defaultValue={settings.workingHours.open} /></label>
      <label className="text-sm">Sipariş kapanış saati<input name="close" type="number" min={0} max={23} className={input} defaultValue={settings.workingHours.close} /></label>
      <label className="text-sm">Dükkânda porsiyon fiyatı (TL)<input name="dineIn" type="number" min={1} className={input} defaultValue={settings.dineInPrice} /></label>
      <label className="text-sm">Minimum paket tutarı (TL)<input name="minOrder" type="number" min={0} className={input} defaultValue={settings.minOrder} /></label>
      <p className="text-xs text-white/60">Sayfalardaki “11:00 - 03:00” yazıları sabittir; kalıcı saat değişikliğinde onları da güncellemek gerekir.</p>
      <button className="btn btn-fire cursor-pointer">Kaydet</button>
    </form>
  );
}
