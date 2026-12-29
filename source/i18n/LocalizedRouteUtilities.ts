import SiteLocaleAndPathUtilities, {
  SiteLocaleAndPathUtilitiesApi,
} from "./SiteLocaleAndPathUtilities.ts";
import SharedLocaleCookieUtilities, {
  SharedLocaleCookieUtilitiesApi,
} from "./SharedLocaleCookieUtilities.ts";

const { DEFAULT_SITE_LOCALE } = SiteLocaleAndPathUtilities ?? SiteLocaleAndPathUtilitiesApi;

const { toSharedLocale } = SharedLocaleCookieUtilities ?? SharedLocaleCookieUtilitiesApi;

const items = ["api", "manage", "signup"];
const TYPINGMIND_HOSTS = ["feedback.typingmind.com", "typingmind.com", "www.typingmind.com"];

const CHANGELOG_PATHS = ["/changelog", "/changelog/"];
function getURL(text: string) {
  if (typeof text != "string" || !/^https?:\/\//i.test(text)) return null;
  try {
    return new URL(text);
  } catch {
    return null;
  }
}

function localizeChangelogURL({ url, locale }: { url: URL; locale: string }) {
  if (!(TYPINGMIND_HOSTS.includes(url.hostname) && CHANGELOG_PATHS.includes(url.pathname)))
    return null;
  const text = url.pathname.endsWith("/") ? "/" : "";
  return `https://feedback.typingmind.com/changelog/${locale}${text}${url.search}${url.hash}`;
}

function localizeCustomSiteURL({ url, locale }: { url: URL; locale: string }) {
  const [, firstSegment] = url.pathname.split("/");
  if (items.includes(firstSegment) || toSharedLocale(firstSegment)) return null;
  const text = url.pathname === "/" ? `/${locale}` : `/${locale}${url.pathname}`;
  return `${url.origin}${text}${url.search}${url.hash}`;
}

const LocalizedRouteUtilities = {
  localizeCrossSiteURL: (crossSiteURL: string, targetLocale: string) => {
    const sharedLocale = toSharedLocale(targetLocale);
    const uRL = getURL(crossSiteURL);
    return (
      (sharedLocale &&
        sharedLocale !== DEFAULT_SITE_LOCALE &&
        uRL &&
        (uRL.hostname === "custom.typingmind.com"
          ? localizeCustomSiteURL({
              url: uRL,
              locale: sharedLocale,
            })
          : localizeChangelogURL({
              url: uRL,
              locale: sharedLocale,
            }))) ||
      crossSiteURL
    );
  },
};

export default LocalizedRouteUtilities;
