"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const ADS = process.env.NEXT_PUBLIC_ADS_ID; // AW-XXXXXXXXXX
const GA = process.env.NEXT_PUBLIC_GA_ID; // G-XXXXXXXXXX
const LABELS = {
  call: process.env.NEXT_PUBLIC_ADS_LABEL_CALL,
  order: process.env.NEXT_PUBLIC_ADS_LABEL_ORDER,
  whatsapp: process.env.NEXT_PUBLIC_ADS_LABEL_WHATSAPP,
  directions: process.env.NEXT_PUBLIC_ADS_LABEL_DIRECTIONS,
};

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

function load() {
  const id = ADS || GA;
  if (!id || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", { ad_storage: "granted", analytics_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
  window.gtag("js", new Date());
  if (ADS) window.gtag("config", ADS);
  if (GA) window.gtag("config", GA);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
}

function kind(href: string): keyof typeof LABELS | null {
  if (href.startsWith("tel:")) return "call";
  if (href.includes("wa.me/")) return "whatsapp";
  if (href.includes("tgoyemek.com")) return "order";
  if (href.includes("google.com/maps/dir")) return "directions";
  return null;
}

/** Ölçüm kimliği tanımlıysa onay sorar; onaydan önce hiçbir Google etiketi yüklenmez. */
export function Consent() {
  const [ask, setAsk] = useState(false);
  useEffect(() => {
    if (!ADS && !GA) return;
    let choice: string | null = null;
    try { choice = localStorage.getItem("consent"); } catch {}
    if (choice === "yes") load();
    else if (choice !== "no") setAsk(true);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      const k = a && kind(a.href);
      if (!k || !window.gtag) return;
      window.gtag("event", `click_${k}`);
      if (ADS && LABELS[k]) window.gtag("event", "conversion", { send_to: `${ADS}/${LABELS[k]}` });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const answer = (yes: boolean) => {
    try { localStorage.setItem("consent", yes ? "yes" : "no"); } catch {}
    if (yes) load();
    setAsk(false);
  };

  if (!ask) return null;
  return (
    <div role="region" aria-label="Çerez tercihi" className="glass fixed inset-x-3 bottom-24 z-[70] mx-auto max-w-md rounded-3xl p-4 text-sm">
      <p>Reklam ve ziyaret ölçümü için Google çerezleri kullanmak istiyoruz. <Link className="underline" href="/gizlilik">Ayrıntılar</Link></p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" className="btn glass cursor-pointer" onClick={() => answer(false)}>Reddet</button>
        <button type="button" className="btn btn-fire cursor-pointer" onClick={() => answer(true)}>Kabul et</button>
      </div>
    </div>
  );
}
