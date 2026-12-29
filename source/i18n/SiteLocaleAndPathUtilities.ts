import SupportedLocaleCatalog, { SupportedLocaleCatalogApi } from "./SupportedLocaleCatalog.ts";

const siteLanguages = (SupportedLocaleCatalog ?? SupportedLocaleCatalogApi).filter(
  (item) => !item.hidden,
);

const siteLocales = siteLanguages.map((item) => item.locale);
const prefixedLocales = siteLocales.filter((item) => item !== "en");
const items = ["/apikey", "/apps", "/buy", "/contact", "/faqs", "/self-host-guide"];

const LOCALIZED_SECTION_PATHS = ["/blog", "/guide", "/mcp", "/self-hosted-ai", "/skills"];

const text = "/home";
const isLocalizedMarketingPath = (pathname: string) => {
  if (!pathname) return false;
  const matches = pathname === text;
  const isListedPath = items.includes(pathname);
  const isInLocalizedSection = LOCALIZED_SECTION_PATHS.some(
    (item) => pathname === item || pathname.startsWith(`${item}/`),
  );
  return matches || isListedPath || isInLocalizedSection;
};

const isSiteLocale = (locale: string) => siteLocales.includes(locale);
const splitPathAndSuffix = (pathWithSuffix: string) => {
  const suffixIndex = pathWithSuffix.search(/[?#]/);
  return suffixIndex === -1
    ? [pathWithSuffix, ""]
    : [pathWithSuffix.slice(0, suffixIndex), pathWithSuffix.slice(suffixIndex)];
};

const getSiteLocaleFromPath = (pathWithSuffix: string) => {
  const [pathname] = splitPathAndSuffix(pathWithSuffix || "");
  const [, firstSegment] = pathname.split("/");
  return prefixedLocales.includes(firstSegment) ? firstSegment : "en";
};

const removeSiteLocaleFromPath = (pathWithSuffix: string) => {
  const [pathname, suffix] = splitPathAndSuffix(pathWithSuffix || "/");
  const siteLocaleFromPath = getSiteLocaleFromPath(pathname);
  return siteLocaleFromPath === "en"
    ? pathname + suffix
    : (pathname.slice(siteLocaleFromPath.length + 1) || text) + suffix;
};

const SITE_LOCALE_QUERY_PARAM = "siteLocale";
const SiteLocaleAndPathUtilities = {
  SITE_LOCALE_QUERY_PARAM,
  getPathWithQuery: ({ pathname, query }: { pathname: string; query: string }) => {
    const searchParams = new URLSearchParams();
    Object.entries<any>(query || {})
      .filter(([key]) => key !== SITE_LOCALE_QUERY_PARAM)
      .forEach(([queryKey, queryValue]) => {
        ([] as any[]).concat(queryValue).forEach((item) => searchParams.append(queryKey, item));
      });
    const queryString = searchParams.toString();
    return queryString ? `${pathname}?${queryString}` : pathname;
  },
  DEFAULT_SITE_LOCALE: "en",
  INDEXABLE_LOCALES: siteLocales,
  LOCALE_HOME_PAGE: text,
  LOCALIZED_MARKETING_PAGES: items,
  LOCALIZED_MARKETING_SECTIONS: LOCALIZED_SECTION_PATHS,
  PREFIXED_SITE_LOCALES: prefixedLocales,
  SITE_LANGUAGES: siteLanguages,
  SITE_LOCALES: siteLocales,
  SITE_LOCALE_COOKIE: "locale",
  SITE_LOCALE_COOKIE_DAYS: 30,
  getLocalizedPath: (pathWithSuffix: string, targetLocale: string) => {
    const [pathname, suffix] = splitPathAndSuffix(removeSiteLocaleFromPath(pathWithSuffix));
    return targetLocale !== "en" && isSiteLocale(targetLocale) && isLocalizedMarketingPath(pathname)
      ? (pathname === text ? `/${targetLocale}` : `/${targetLocale}${pathname}`) + suffix
      : pathname + suffix;
  },
  getSiteLocaleFromPath,
  isLocalizedMarketingPath,
  isSiteLocale,
  removeSiteLocaleFromPath,
};

export const SiteLocaleAndPathUtilitiesApi = {
  ...SiteLocaleAndPathUtilities,
  default: SiteLocaleAndPathUtilities,
};

export default SiteLocaleAndPathUtilities;
