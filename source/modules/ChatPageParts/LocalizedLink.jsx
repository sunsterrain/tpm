import { forwardRef } from "react";
import "../ChatPage.jsx";
import PublicSiteRouting from "../i18n/PublicSiteRouting.jsx";
import { useSiteLocale } from "../i18n/SiteLocaleHook.jsx";
import { useLocalizedPath } from "../state/SiteLocationContext.jsx";
export function createLocalizedLink() {
  return forwardRef(function ({ href, onClick, children, ...rest }, linkRef) {
    const localizedPath = useLocalizedPath();
    const { localizeHref, rememberPageLocale } = useSiteLocale();
    const matches =
      typeof href == "string" && href.startsWith("/") && !href.startsWith("//");
    const matches2 =
      typeof href == "string" &&
      ((url) => {
        if (!(url.startsWith("/") || /^https?:\/\//.test(url))) return false;
        try {
          const { protocol, hostname, pathname } = new URL(
            url,
            PublicSiteRouting.FIRST_PARTY_URL,
          );
          const uRL = new URL(PublicSiteRouting.FIRST_PARTY_URL);
          return (
            protocol === uRL.protocol &&
            hostname.replace(/^www\./, "") ===
              uRL.hostname.replace(/^www\./, "") &&
            pathname === "/"
          );
        } catch {
          return false;
        }
      })(href);
    return (
      <a
        ref={linkRef}
        href={matches ? localizedPath(href) : localizeHref(href)}
        onClick={(event) => {
          if (matches2) {
            rememberPageLocale();
          }
          onClick?.(event);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  });
}
