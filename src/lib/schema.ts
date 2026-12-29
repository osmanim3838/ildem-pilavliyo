import { BASES, SAUCES, isRicePhoto, productName, type Base } from "@/data/menu";
import { DISTRICTS, DRINK_PRICES, MAPS, PRICE, PRIORITY_AREAS, SITE } from "@/data/site";

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Restaurant", "LocalBusiness"],
  "@id": `${SITE.url}/#restaurant`,
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phoneIntl,
  image: SAUCES.map((s) => `${SITE.url}${s.image.pilav}`).filter((v, i, a) => a.indexOf(v) === i),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Şehit Jandarma Onbaşı, Yeşilyurt, Şht. Teğ. Onbaşı Hakan Türk Cd. No:69 D:B",
    addressLocality: "Melikgazi",
    addressRegion: "Kayseri",
    postalCode: "38113",
    addressCountry: "TR",
  },
  openingHours: "Mo-Su 11:00-03:00",
  servesCuisine: ["Turkish", "Tavuk Pilav", "Makarna"],
  priceRange: "₺₺",
  currenciesAccepted: "TRY",
  areaServed: [...PRIORITY_AREAS, ...DISTRICTS].map((name) => ({ "@type": "Place", name: `${name}, Kayseri` })),
  hasMap: MAPS.directions,
  potentialAction: { "@type": "OrderAction", target: SITE.orderUrl },
  hasMenu: {
    "@type": "Menu",
    name: `${SITE.name} Menü`,
    inLanguage: "tr",
    hasMenuSection: [...(Object.keys(BASES) as Base[]).map((base) => ({
      "@type": "MenuSection",
      name: `Soslu Tavuk ${BASES[base].suffix}`,
      hasMenuItem: SAUCES.map((s) => ({
        "@type": "MenuItem",
        name: productName(s, base),
        offers: { "@type": "Offer", price: PRICE.dineIn, priceCurrency: "TRY" },
        description: `${BASES[base].label} üzerinde ${s.sauce}lu tavuk. ${s.description}`,
        ...(isRicePhoto(s, base) ? {} : { image: `${SITE.url}${s.image[base]}` }),
      })),
    })), {
      "@type": "MenuSection",
      name: "İçecekler",
      hasMenuItem: DRINK_PRICES.map(([name, price]) => ({ "@type": "MenuItem", name, offers: { "@type": "Offer", price, priceCurrency: "TRY" } })),
    }],
  },
};
