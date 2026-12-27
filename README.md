# İldem Pilavliyo web sitesi

Next.js 16, React 19, Tailwind CSS v4, GSAP, Lenis, Motion.

## Çalıştırma
Node 20.9 veya üstü gerekir.

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Yayına almadan önce
1. **Alan adı:** `NEXT_PUBLIC_SITE_URL` değişkenini ayarlayın (`.env.example`). Canonical, Open Graph, sitemap ve JSON-LD bunu kullanır.
2. **Google yorum bağlantısı:** `src/data/site.ts` > `MAPS.review`. İşletme Profilinizdeki "Yorum iste" bağlantısını yapıştırın.
3. **Yorumlar:** `REVIEWS` listesine yalnızca gerçek ve izinli yorumları ekleyin.
4. **Kontrol:** sos açıklamaları, acı dereceleri, Köriliyo / Mangallıyo fotoğraf eşleşmesi, teslimat bölgesi.

## Fotoğraf değiştirme
Dosyayı `public/images/` içine koyun, `src/data/menu.ts` içindeki `img(...)` adını değiştirin.
Makarna fotoğrafı için ilgili sosta `image: { pilav: "/images/koriliyo.png", makarna: "/images/koriliyo-makarna.png" }` yazın.

## Yerel SEO (site dışı)
- Google İşletme Profili: ad, adres, telefon ve saatler sitedekiyle birebir aynı olsun; site adresini ekleyin.
- Google Search Console'a `sitemap.xml` gönderin.
