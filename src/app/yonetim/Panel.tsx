"use client";

import dynamic from "next/dynamic";

export const Panel = dynamic(() => import("./Dashboard"), { ssr: false, loading: () => <p className="p-8">Yükleniyor…</p> });
