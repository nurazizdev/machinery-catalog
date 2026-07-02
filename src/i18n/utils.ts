import { ui, defaultLang, languages } from "./ui";

export type Lang = keyof typeof ui;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Prefixes a path with the locale, except for the default locale which lives at "/". */
export function useTranslatedPath(lang: Lang) {
  return function translatePath(path: string, targetLang: Lang = lang): string {
    return targetLang === defaultLang ? path : `/${targetLang}${path}`;
  };
}

/** Swaps the locale segment of the current path, e.g. "/ru/products" -> "/products" for uz. */
export function getLocalizedPath(pathname: string, targetLang: Lang): string {
  const segments = pathname.split("/");
  const maybeLang = segments[1];
  const withoutLang = maybeLang in ui ? "/" + segments.slice(2).join("/") : pathname;
  const cleanPath = withoutLang === "/" ? "" : withoutLang.replace(/\/$/, "");
  return targetLang === defaultLang ? cleanPath || "/" : `/${targetLang}${cleanPath}`;
}

export { languages, defaultLang };
