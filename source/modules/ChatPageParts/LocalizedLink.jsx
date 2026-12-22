import * as React from "react";
import "../ChatPage.jsx";
import PublicSiteRouting from "../i18n/PublicSiteRouting.jsx";
import { SiteLocaleHook } from "../i18n/SiteLocaleHook.jsx";
import { useLocalizedPath } from "../state/SiteLocationContext.jsx";
export function createLocalizedLink() {
  return React.forwardRef(function ({ href, onClick, children, ...rest }, ref) {
    let localizedPath = useLocalizedPath(),
      { localizeHref, rememberPageLocale } = SiteLocaleHook(),
      matches =
        typeof href == "string" &&
        href.startsWith("/") &&
        !href.startsWith("//"),
      matches2 =
        typeof href == "string" &&
        ((url) => {
          if (!(url.startsWith("/") || /^https?:\/\//.test(url))) return false;
          try {
            let { protocol, hostname, pathname } = new URL(
                url,
                PublicSiteRouting.FIRST_PARTY_URL,
              ),
              uRL = new URL(PublicSiteRouting.FIRST_PARTY_URL);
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
        ref={ref}
        href={matches ? localizedPath(href) : localizeHref(href)}
        onClick={(event) => {
          matches2 && rememberPageLocale();
          onClick?.(event);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  });
}
