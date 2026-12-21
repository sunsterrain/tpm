import { SupportedLocaleCatalogApi as SupportedLocaleCatalogApiImport } from "../data/SupportedLocaleCatalog.jsx";
import SupportedLocaleCatalog from "../data/SupportedLocaleCatalog.jsx";
const options = {
    exports: {},
  },
  exports = options.exports;
let filtered = (
    SupportedLocaleCatalog ?? SupportedLocaleCatalogApiImport
  ).filter((item) => !item.hidden),
  mapped = filtered.map((item) => item.locale),
  filtered2 = mapped.filter((item) => "en" !== item),
  items = ["/apikey", "/apps", "/buy", "/contact", "/faqs", "/self-host-guide"],
  items2 = ["/blog", "/guide", "/mcp", "/self-hosted-ai", "/skills"],
  text = "/home",
  callback = (text2) => {
    if (!text2) return false;
    let matches = text2 === text,
      value = items.includes(text2),
      value2 = items2.some(
        (item) => text2 === item || text2.startsWith(`${item}/`),
      );
    return matches || value || value2;
  },
  callback2 = (value) => mapped.includes(value),
  callback3 = (value) => {
    let value2 = value.search(/[?#]/);
    return -1 === value2
      ? [value, ""]
      : [value.slice(0, value2), value.slice(value2)];
  },
  callback4 = (value) => {
    let [text2] = callback3(value || ""),
      [, value2] = text2.split("/");
    return filtered2.includes(value2) ? value2 : "en";
  },
  callback5 = (value) => {
    let [value2, value3] = callback3(value || "/"),
      list = callback4(value2);
    return "en" === list
      ? value2 + value3
      : (value2.slice(list.length + 1) || text) + value3;
  },
  _ = "siteLocale";
options.exports = {
  SITE_LOCALE_QUERY_PARAM: _,
  getPathWithQuery: ({ pathname, query }) => {
    let uRLSearchParams = new URLSearchParams();
    Object.entries(query || {})
      .filter(([value]) => value !== _)
      .forEach(([value, value2]) => {
        []
          .concat(value2)
          .forEach((item) => uRLSearchParams.append(value, item));
      });
    let value3 = uRLSearchParams.toString();
    return value3 ? `${pathname}?${value3}` : pathname;
  },
  DEFAULT_SITE_LOCALE: "en",
  INDEXABLE_LOCALES: mapped,
  LOCALE_HOME_PAGE: text,
  LOCALIZED_MARKETING_PAGES: items,
  LOCALIZED_MARKETING_SECTIONS: items2,
  PREFIXED_SITE_LOCALES: filtered2,
  SITE_LANGUAGES: filtered,
  SITE_LOCALES: mapped,
  SITE_LOCALE_COOKIE: "locale",
  SITE_LOCALE_COOKIE_DAYS: 30,
  getLocalizedPath: (value, value2) => {
    let [text2, value3] = callback3(callback5(value));
    return "en" !== value2 && callback2(value2) && callback(text2)
      ? (text2 === text ? `/${value2}` : `/${value2}${text2}`) + value3
      : text2 + value3;
  },
  getSiteLocaleFromPath: callback4,
  isLocalizedMarketingPath: callback,
  isSiteLocale: callback2,
  removeSiteLocaleFromPath: callback5,
};
const SiteLocaleAndPathUtilities = options.exports;
const SiteLocaleAndPathUtilitiesApi = {
  ...options.exports,
  default: SiteLocaleAndPathUtilities,
};
export { SiteLocaleAndPathUtilitiesApi };
export { SiteLocaleAndPathUtilities as default };
