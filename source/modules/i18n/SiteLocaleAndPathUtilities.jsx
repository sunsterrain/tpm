import { SupportedLocaleCatalogApi as SupportedLocaleCatalogApiImport } from "../data/SupportedLocaleCatalog.jsx";
import SupportedLocaleCatalog from "../data/SupportedLocaleCatalog.jsx";
const t = {
    exports: {},
  },
  exports = t.exports;
let n = (SupportedLocaleCatalog ?? SupportedLocaleCatalogApiImport).filter(
    (e) => !e.hidden,
  ),
  o = n.map((e) => e.locale),
  i = o.filter((e) => "en" !== e),
  a = ["/apikey", "/apps", "/buy", "/contact", "/faqs", "/self-host-guide"],
  u = ["/blog", "/guide", "/mcp", "/self-hosted-ai", "/skills"],
  s = "/home",
  l = (e) => {
    if (!e) return false;
    let t = e === s,
      r = a.includes(e),
      n = u.some((t) => e === t || e.startsWith(`${t}/`));
    return t || r || n;
  },
  c = (e) => o.includes(e),
  f = (e) => {
    let t = e.search(/[?#]/);
    return -1 === t ? [e, ""] : [e.slice(0, t), e.slice(t)];
  },
  p = (e) => {
    let [t] = f(e || ""),
      [, r] = t.split("/");
    return i.includes(r) ? r : "en";
  },
  y = (e) => {
    let [t, r] = f(e || "/"),
      n = p(t);
    return "en" === n ? t + r : (t.slice(n.length + 1) || s) + r;
  },
  _ = "siteLocale";
t.exports = {
  SITE_LOCALE_QUERY_PARAM: _,
  getPathWithQuery: ({ pathname, query }) => {
    let uRLSearchParams = new URLSearchParams();
    Object.entries(query || {})
      .filter(([e]) => e !== _)
      .forEach(([e, t]) => {
        [].concat(t).forEach((t) => uRLSearchParams.append(e, t));
      });
    let n = uRLSearchParams.toString();
    return n ? `${pathname}?${n}` : pathname;
  },
  DEFAULT_SITE_LOCALE: "en",
  INDEXABLE_LOCALES: o,
  LOCALE_HOME_PAGE: s,
  LOCALIZED_MARKETING_PAGES: a,
  LOCALIZED_MARKETING_SECTIONS: u,
  PREFIXED_SITE_LOCALES: i,
  SITE_LANGUAGES: n,
  SITE_LOCALES: o,
  SITE_LOCALE_COOKIE: "locale",
  SITE_LOCALE_COOKIE_DAYS: 30,
  getLocalizedPath: (e, t) => {
    let [r, n] = f(y(e));
    return "en" !== t && c(t) && l(r)
      ? (r === s ? `/${t}` : `/${t}${r}`) + n
      : r + n;
  },
  getSiteLocaleFromPath: p,
  isLocalizedMarketingPath: l,
  isSiteLocale: c,
  removeSiteLocaleFromPath: y,
};
const SiteLocaleAndPathUtilities = t.exports;
const SiteLocaleAndPathUtilitiesApi = {
  ...t.exports,
  default: SiteLocaleAndPathUtilities,
};
export { SiteLocaleAndPathUtilitiesApi };
export { SiteLocaleAndPathUtilities as default };
