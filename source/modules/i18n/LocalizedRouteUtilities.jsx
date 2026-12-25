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
  localizeCrossSiteURL: (crossSiteURL, targetLocale) => {
    const sharedLocale = toSharedLocale(targetLocale);
    const uRL = ((text) => {
      if (typeof text != "string" || !/^https?:\/\//i.test(text)) return null;
      try {
        return new URL(text);
      } catch {
        return null;
      }
    })(crossSiteURL);
    return (
      (sharedLocale &&
        sharedLocale !== DEFAULT_SITE_LOCALE &&
        uRL &&
        (uRL.hostname === "custom.typingmind.com"
          ? (({ url, locale }) => {
              const [, firstSegment] = url.pathname.split("/");
              if (items.includes(firstSegment) || toSharedLocale(firstSegment))
                return null;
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
      crossSiteURL
    );
  },
};
export { LocalizedRouteUtilities as default };
