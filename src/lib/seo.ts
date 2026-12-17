import { SITE_URL, absoluteUrl } from "@/lib/site";

export type SiteLanguage = "fr" | "en" | "es";
export function resolveLanguage(value: unknown): SiteLanguage {
  return value === "en" || value === "es" ? value : "fr";
}

type PageCopy = { title: string; description: string; h1: string };
const pages: Record<string, Record<SiteLanguage, PageCopy>> = {
  home: {
    fr: {
      title: "LE H | MC, Host & Showman à Paris | Festivals, Concerts & Clubs",
      description:
        "LE H, MC et showman basé à Paris et en Île-de-France : festivals, concerts, clubs et événements de marque. Animation FR/EN/ES, booking en France et à l'international.",
      h1: "LE H · MC, Host & Showman à Paris",
    },
    en: {
      title: "LE H | Festival, Concert & Club MC in Paris, France",
      description:
        "Book LE H, MC and live show host based in Paris and Île-de-France, for festivals, concerts and clubs across France and worldwide. Crowd energy in English, French and Spanish.",
      h1: "LE H · MC, Event Host & Live Showman in Paris",
    },
    es: {
      title: "LE H | MC de Festivales, Conciertos y Clubs en París, Francia",
      description:
        "Contrata a LE H, MC y presentador de espectáculos en París e Île-de-France, para festivales, conciertos y clubs en Francia y en todo el mundo. Animación en español, francés e inglés.",
      h1: "LE H · MC y Presentador de Espectáculos en París",
    },
  },
};

export function getPageCopy(page: string, lang: SiteLanguage): PageCopy {
  return (pages[page] ?? pages.home)[lang];
}

export function localizedHead(page: string, path: string, lang: SiteLanguage) {
  const copy = getPageCopy(page, lang);
  const base = `${SITE_URL}${path}`;
  const url = `${base}?lang=${lang}`;
  return {
    meta: [
      { title: copy.title },
      { name: "description", content: copy.description },
      { property: "og:title", content: copy.title },
      { property: "og:description", content: copy.description },
      { property: "og:type", content: page === "home" ? "website" : "article" },
      { property: "og:url", content: url },
      { property: "og:locale", content: { fr: "fr_FR", en: "en_GB", es: "es_ES" }[lang] },
      { name: "twitter:title", content: copy.title },
      { name: "twitter:description", content: copy.description },
      { name: "twitter:card", content: "summary_large_image" },
      // 1200x630 share card (public/og-image.jpg)
      { property: "og:image", content: absoluteUrl("/og-image.jpg") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "LE H · MC, Host & Showman · Paris" },
      { name: "twitter:image", content: absoluteUrl("/og-image.jpg") },
      { name: "geo.region", content: "FR-IDF" },
      { name: "geo.placename", content: "Paris" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(["fr", "en", "es"] as const).map((language) => ({
        rel: "alternate",
        hrefLang: language,
        href: `${base}?lang=${language}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${base}?lang=fr` },
    ],
  };
}
