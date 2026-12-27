"use client";

import { useEffect, useState } from "react";
import { MAPS, SITE } from "@/data/site";

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2" aria-label="İldem Pilavliyo ana sayfa">
      <svg viewBox="0 0 32 32" className="size-8 shrink-0 text-fire" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
        <path d="M4 17h24c0 6.500-5.500 11-12 11S4 23.500 4 17Z" />
        <path d="M11 12c-2-2.500 2-4.500 0-8M18 12c-2-2.500 2-4.500 0-8" />
      </svg>
      <span className="font-display text-sm font-extrabold leading-none tracking-tight sm:text-base">
        İLDEM <span className="text-fire">PİLAVLIYO</span>
      </span>
    </a>
  );
}

/** Saat, ziyaretçinin cihaz saat diliminden bağımsız olarak Türkiye saatine göre okunur. */
function StatusBadge() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const check = () => {
      const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Europe/Istanbul" }).format(new Date()));
      setOpen(hour >= 11 || hour < 3);
    };
    check();
    const id = setInterval(check, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="glass flex min-h-8 min-w-36 items-center justify-center gap-2 rounded-full px-3 text-xs font-semibold" aria-live="polite">
      {open !== null && (
        <>
          <span className="relative flex size-2">
            {open && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400" />}
            <span className={`relative size-2 rounded-full ${open ? "bg-emerald-400" : "bg-amber"}`} />
          </span>
          <span className={open ? "text-emerald-300" : "text-amber"}>
            {open ? <>Şu an Açık<span className="hidden sm:inline"> • 03:00&apos;e kadar</span></> : "11:00'de Açılıyor"}
          </span>
        </>
      )}
    </p>
  );
}

export function Navbar() {
  const links = [["#secici", "Sos Seçici"], ["#lezzetler", "Lezzetler"], ["#nasil", "Nasıl Çalışır?"], ["#iletisim", "İletişim"]];
  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-x-0 border-t-0">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
        <Logo />
        <nav aria-label="Ana menü" className="hidden gap-7 text-sm text-white/70 lg:flex">
          {links.map(([href, label]) => <a key={href} href={href} className="transition hover:text-amber">{label}</a>)}
        </nav>
        <StatusBadge />
      </div>
    </header>
  );
}

export function ActionBar() {
  return (
    <nav aria-label="Hızlı işlemler" className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
      <div className="glass mx-auto grid max-w-md grid-cols-[1.4fr_1fr_1fr] gap-1 rounded-full p-1.5 text-center text-sm font-bold">
        <a className="btn btn-fire !px-2 !shadow-none" href={SITE.orderUrl} target="_blank" rel="noopener">Sipariş Ver</a>
        <a className="btn !px-2" href={MAPS.directions} target="_blank" rel="noopener">Yol Tarifi</a>
        <a className="btn !px-2 text-amber" href={SITE.phoneHref}>Hemen Ara</a>
      </div>
    </nav>
  );
}
