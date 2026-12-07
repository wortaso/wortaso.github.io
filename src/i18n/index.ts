import { en } from "./en";
import { de } from "./de";

export const languages = { en: "English", de: "Deutsch" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";
export const translations = { en, de } as const;

export function getLangFromUrl(url: URL): Lang {
    const [, first] = url.pathname.split("/");
    if (first in translations) return first as Lang;
    return defaultLang;
}

export function useTranslations(lang: Lang) {
    return translations[lang];
}

export function getLocalizedPath(path: string, lang: Lang): string {
    if (lang === defaultLang) return path;
    return `/de${path}`;
}

export function getAlternatePath(url: URL): string {
    const lang = getLangFromUrl(url);
    const base = url.pathname.replace(/^\/de/, "") || "/";
    if (lang === "de") return base;
    return `/de${url.pathname}`;
}

// Persian pages (/fa/) are a small standalone section: they have their own menu and
// footer labels, but no translation of the rest of the site.
export type PageLang = Lang | "fa";

export function getPageLang(url: URL): PageLang {
    return url.pathname === "/fa" || url.pathname.startsWith("/fa/") ? "fa" : getLangFromUrl(url);
}

export const fa = {
    nav: { home: "خانه", topics: "لغات موضوعی", a1: "لغات A1", a2: "لغات A2", b1: "لغات B1", articles: "آرتیکل‌ها", download: "دانلود" },
    footer: { app: "اپلیکیشن Wortaso", privacy: "حریم خصوصی", terms: "شرایط استفاده", impressum: "اطلاعات حقوقی", copyright: "تمامی حقوق محفوظ است." },
};
