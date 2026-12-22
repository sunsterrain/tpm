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
const isLocalizedMarketingPath = (text2) => {
  if (!text2) return false;
  const matches = text2 === text;
  const value = items.includes(text2);
  const value2 = LOCALIZED_SECTION_PATHS.some(
    (item) => text2 === item || text2.startsWith(`${item}/`),
  );
  return matches || value || value2;
};
const isSiteLocale = (value) => mapped.includes(value);
const splitPathAndSuffix = (value) => {
  const value2 = value.search(/[?#]/);
  return value2 === -1
    ? [value, ""]
    : [value.slice(0, value2), value.slice(value2)];
};
const getSiteLocaleFromPath = (value) => {
  const [text2] = splitPathAndSuffix(value || "");
  const [, value2] = text2.split("/");
  return filtered2.includes(value2) ? value2 : "en";
};
const removeSiteLocaleFromPath = (value) => {
  const [value2, value3] = splitPathAndSuffix(value || "/");
  const list = getSiteLocaleFromPath(value2);
  return list === "en"
    ? value2 + value3
    : (value2.slice(list.length + 1) || text) + value3;
};
const _ = "siteLocale";
const SiteLocaleAndPathUtilities = {
  SITE_LOCALE_QUERY_PARAM: _,
  getPathWithQuery: ({ pathname, query }) => {
    const uRLSearchParams = new URLSearchParams();
    Object.entries(query || {})
      .filter(([key]) => key !== _)
      .forEach(([value, value2]) => {
        []
          .concat(value2)
          .forEach((item) => uRLSearchParams.append(value, item));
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
  getLocalizedPath: (value, value2) => {
    const [text2, value3] = splitPathAndSuffix(removeSiteLocaleFromPath(value));
    return value2 !== "en" &&
      isSiteLocale(value2) &&
      isLocalizedMarketingPath(text2)
      ? (text2 === text ? `/${value2}` : `/${value2}${text2}`) + value3
      : text2 + value3;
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
