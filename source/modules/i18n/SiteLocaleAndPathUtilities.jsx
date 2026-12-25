import { SupportedLocaleCatalogApi as SupportedLocaleCatalogApiImport } from "../data/SupportedLocaleCatalog.jsx";
import SupportedLocaleCatalog from "../data/SupportedLocaleCatalog.jsx";
const filtered = (
  SupportedLocaleCatalog ?? SupportedLocaleCatalogApiImport
).filter((item) => !item.hidden);
const mapped = filtered.map((item) => item.locale);
const filtered2 = mapped.filter((item) => item !== "en");
const items = [
  "/apikey",
  "/apps",
  "/buy",
  "/contact",
  "/faqs",
  "/self-host-guide",
];
const LOCALIZED_SECTION_PATHS = [
  "/blog",
  "/guide",
  "/mcp",
  "/self-hosted-ai",
  "/skills",
];
const text = "/home";
const isLocalizedMarketingPath = (pathname) => {
  if (!pathname) return false;
  const matches = pathname === text;
  const isListedPath = items.includes(pathname);
  const isInLocalizedSection = LOCALIZED_SECTION_PATHS.some(
    (item) => pathname === item || pathname.startsWith(`${item}/`),
  );
  return matches || isListedPath || isInLocalizedSection;
};
const isSiteLocale = (locale) => mapped.includes(locale);
const splitPathAndSuffix = (pathWithSuffix) => {
  const suffixIndex = pathWithSuffix.search(/[?#]/);
  return suffixIndex === -1
    ? [pathWithSuffix, ""]
    : [pathWithSuffix.slice(0, suffixIndex), pathWithSuffix.slice(suffixIndex)];
};
const getSiteLocaleFromPath = (pathWithSuffix) => {
  const [pathname] = splitPathAndSuffix(pathWithSuffix || "");
  const [, firstSegment] = pathname.split("/");
  return filtered2.includes(firstSegment) ? firstSegment : "en";
};
const removeSiteLocaleFromPath = (pathWithSuffix) => {
  const [pathname, suffix] = splitPathAndSuffix(pathWithSuffix || "/");
  const siteLocaleFromPath = getSiteLocaleFromPath(pathname);
  return siteLocaleFromPath === "en"
    ? pathname + suffix
    : (pathname.slice(siteLocaleFromPath.length + 1) || text) + suffix;
};
const _ = "siteLocale";
const SiteLocaleAndPathUtilities = {
  SITE_LOCALE_QUERY_PARAM: _,
  getPathWithQuery: ({ pathname, query }) => {
    const uRLSearchParams = new URLSearchParams();
    Object.entries(query || {})
      .filter(([key]) => key !== _)
      .forEach(([queryKey, queryValue]) => {
        []
          .concat(queryValue)
          .forEach((item) => uRLSearchParams.append(queryKey, item));
      });
    const uRLSearchParams2 = uRLSearchParams.toString();
    return uRLSearchParams2 ? `${pathname}?${uRLSearchParams2}` : pathname;
  },
  DEFAULT_SITE_LOCALE: "en",
  INDEXABLE_LOCALES: mapped,
  LOCALE_HOME_PAGE: text,
  LOCALIZED_MARKETING_PAGES: items,
  LOCALIZED_MARKETING_SECTIONS: LOCALIZED_SECTION_PATHS,
  PREFIXED_SITE_LOCALES: filtered2,
  SITE_LANGUAGES: filtered,
  SITE_LOCALES: mapped,
  SITE_LOCALE_COOKIE: "locale",
  SITE_LOCALE_COOKIE_DAYS: 30,
  getLocalizedPath: (pathWithSuffix, targetLocale) => {
    const [pathname, suffix] = splitPathAndSuffix(
      removeSiteLocaleFromPath(pathWithSuffix),
    );
    return targetLocale !== "en" &&
      isSiteLocale(targetLocale) &&
      isLocalizedMarketingPath(pathname)
      ? (pathname === text
          ? `/${targetLocale}`
          : `/${targetLocale}${pathname}`) + suffix
      : pathname + suffix;
  },
  getSiteLocaleFromPath,
  isLocalizedMarketingPath,
  isSiteLocale,
  removeSiteLocaleFromPath,
};
const SiteLocaleAndPathUtilitiesApi = {
  ...SiteLocaleAndPathUtilities,
  default: SiteLocaleAndPathUtilities,
};
export { SiteLocaleAndPathUtilitiesApi };
export { SiteLocaleAndPathUtilities as default };
