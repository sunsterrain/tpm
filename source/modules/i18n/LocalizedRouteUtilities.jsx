import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "./SiteLocaleAndPathUtilities.jsx";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.jsx";
import { SharedLocaleCookieUtilitiesApi as SharedLocaleCookieUtilitiesApiImport } from "./SharedLocaleCookieUtilities.jsx";
import SharedLocaleCookieUtilities from "./SharedLocaleCookieUtilities.jsx";
let { DEFAULT_SITE_LOCALE } =
    SiteLocaleAndPathUtilities ?? SiteLocaleAndPathUtilitiesApiImport,
  { toSharedLocale } =
    SharedLocaleCookieUtilities ?? SharedLocaleCookieUtilitiesApiImport,
  items = ["api", "manage", "signup"],
  items2 = ["feedback.typingmind.com", "typingmind.com", "www.typingmind.com"],
  items3 = ["/changelog", "/changelog/"];
const LocalizedRouteUtilities = {
  localizeCrossSiteURL: (value, value2) => {
    let sharedLocale = toSharedLocale(value2),
      value3 = ((text) => {
        if (typeof text != "string" || !/^https?:\/\//i.test(text)) return null;
        try {
          return new URL(text);
        } catch {
          return null;
        }
      })(value);
    return (
      (sharedLocale &&
        sharedLocale !== DEFAULT_SITE_LOCALE &&
        value3 &&
        (value3.hostname === "custom.typingmind.com"
          ? (({ url, locale }) => {
              let [, value4] = url.pathname.split("/");
              if (items.includes(value4) || toSharedLocale(value4)) return null;
              let text =
                url.pathname === "/"
                  ? `/${locale}`
                  : `/${locale}${url.pathname}`;
              return `${url.origin}${text}${url.search}${url.hash}`;
            })({
              url: value3,
              locale: sharedLocale,
            })
          : (({ url, locale }) => {
              if (
                !(
                  items2.includes(url.hostname) && items3.includes(url.pathname)
                )
              )
                return null;
              let text = url.pathname.endsWith("/") ? "/" : "";
              return `https://feedback.typingmind.com/changelog/${locale}${text}${url.search}${url.hash}`;
            })({
              url: value3,
              locale: sharedLocale,
            }))) ||
      value
    );
  },
};
export { LocalizedRouteUtilities as default };
