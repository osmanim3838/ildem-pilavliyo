import { firebaseConfig } from "@/lib/firebase-config";
import { docsUrl, fromFields } from "@/lib/rest";

/** Panelden yüklenen fotoğrafı veritabanından resim olarak sunar. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[A-Za-z0-9]{10,40}$/.test(id)) return new Response(null, { status: 404 });
  const response = await fetch(`${docsUrl}/images/${id}?key=${firebaseConfig.apiKey}`, { cache: "no-store" });
  if (!response.ok) return new Response(null, { status: 404 });
  const { data } = fromFields((await response.json()).fields) as { data: string };
  return new Response(Buffer.from(data, "base64"), { headers: { "content-type": "image/webp", "cache-control": "public, max-age=31536000, immutable" } });
}
