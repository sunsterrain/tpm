import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "./SiteLocaleAndPathUtilities.jsx";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.jsx";
import { SharedLocaleCookieUtilitiesApi as SharedLocaleCookieUtilitiesApiImport } from "./SharedLocaleCookieUtilities.jsx";
import SharedLocaleCookieUtilities from "./SharedLocaleCookieUtilities.jsx";
const { DEFAULT_SITE_LOCALE } =
  SiteLocaleAndPathUtilities ?? SiteLocaleAndPathUtilitiesApiImport;
const { toSharedLocale } =
  SharedLocaleCookieUtilities ?? SharedLocaleCookieUtilitiesApiImport;
const items = ["api", "manage", "signup"];
const TYPINGMIND_HOSTS = [
  "feedback.typingmind.com",
  "typingmind.com",
  "www.typingmind.com",
];
const CHANGELOG_PATHS = ["/changelog", "/changelog/"];
const LocalizedRouteUtilities = {
  localizeCrossSiteURL: (value, value2) => {
    const sharedLocale = toSharedLocale(value2);
    const uRL = ((text) => {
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
        uRL &&
        (uRL.hostname === "custom.typingmind.com"
          ? (({ url, locale }) => {
              const [, value4] = url.pathname.split("/");
              if (items.includes(value4) || toSharedLocale(value4)) return null;
              const text =
                url.pathname === "/"
                  ? `/${locale}`
                  : `/${locale}${url.pathname}`;
              return `${url.origin}${text}${url.search}${url.hash}`;
            })({
              url: uRL,
              locale: sharedLocale,
            })
          : (({ url, locale }) => {
              if (
                !(
                  TYPINGMIND_HOSTS.includes(url.hostname) &&
                  CHANGELOG_PATHS.includes(url.pathname)
                )
              )
                return null;
              const text = url.pathname.endsWith("/") ? "/" : "";
              return `https://feedback.typingmind.com/changelog/${locale}${text}${url.search}${url.hash}`;
            })({
              url: uRL,
              locale: sharedLocale,
            }))) ||
      value
    );
  },
};
export { LocalizedRouteUtilities as default };
