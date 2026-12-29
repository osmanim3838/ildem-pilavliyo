# İldem Pilavliyo web sitesi

    npm install
    npm run dev                    # http://localhost:3000
    npm run build && npm start     # Node 20.9+

Sayfalar: `/` (ana sayfa), `/menu`, `/paket-servis` (reklam açılış sayfası), `/gizlilik`.

## Nereden ne değişir
- Fiyat, mahalle, SSS, WhatsApp numarası: `src/data/site.ts`
- Soslar ve fotoğraflar: `src/data/menu.ts`
- Alan adı ve Google kimlikleri: `.env.example` dosyasını `.env.local` olarak kopyalayın, doldurun, yeniden derleyin.
- Google yorum bağlantısı: `MAPS.review`. Yorum listesi: `REVIEWS` (yalnızca gerçek yorumlar).

## Yayın
1. Alan adı alın, Vercel gibi bir Next.js barındırmasına yükleyin, `NEXT_PUBLIC_SITE_URL` değerini ayarlayın.
2. Google Search Console'da doğrulayıp `/sitemap.xml` gönderin.
3. İşletme Profiline site adresini, menü bağlantısını (`/menu`) ve aynı saatleri, telefonu girin.

## Google Ads
- Dönüşüm eylemleri: arama, sipariş tıklaması, WhatsApp, yol tarifi. Etiketlerini `.env.local` içine yazın.
- Açılış sayfası: `/paket-servis`. Konum: İldem, Beyazşehir, TOKİ, Serkent. Saat: 11:00-03:00.
- Anahtar kelime örnekleri: "ildem tavuk pilav", "ildem paket servis", "beyazşehir tavuk pilav", "kayseri soslu tavuk makarna", "gece açık yemek melikgazi".
- Negatif kelimeler: tarif, nasıl yapılır, iş ilanı, bayilik.

Tepsi yalnızca hatırlatma listesidir; sipariş telefonla veya platformlardan verilir.
Yayın öncesi `/gizlilik` metnini işletmenin resmi unvanıyla bir uzmana kontrol ettirin.
