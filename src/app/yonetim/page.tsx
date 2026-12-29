import type { Metadata } from "next";
import { Panel } from "./Panel";

export const metadata: Metadata = { title: "Yönetim | İldem Pilavliyo", robots: { index: false, follow: false } };

export default function Page() {
  return <Panel />;
}
