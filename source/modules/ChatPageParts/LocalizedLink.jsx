import * as React from "react";
import "../ChatPage.jsx";
import PublicSiteRouting from "../i18n/PublicSiteRouting.jsx";
import { SiteLocaleHook } from "../i18n/SiteLocaleHook.jsx";
import { useLocalizedPath } from "../state/SiteLocationContext.jsx";
export function createLocalizedLink() {
  return React.forwardRef(function ({ href, onClick, children, ...a }, n) {
    let i = useLocalizedPath(),
      { localizeHref, rememberPageLocale } = SiteLocaleHook(),
      o =
        "string" == typeof href &&
        href.startsWith("/") &&
        !href.startsWith("//"),
      d =
        "string" == typeof href &&
        ((e) => {
          if (!(e.startsWith("/") || /^https?:\/\//.test(e))) return false;
          try {
            let { protocol, hostname, pathname } = new URL(
                e,
                PublicSiteRouting.FIRST_PARTY_URL,
              ),
              uRL = new URL(PublicSiteRouting.FIRST_PARTY_URL);
            return (
              protocol === uRL.protocol &&
              hostname.replace(/^www\./, "") ===
                uRL.hostname.replace(/^www\./, "") &&
              "/" === pathname
            );
          } catch {
            return false;
          }
        })(href);
    return (
      <a
        ref={n}
        href={o ? i(href) : localizeHref(href)}
        onClick={(e) => {
          d && rememberPageLocale();
          onClick?.(e);
        }}
        {...a}
      >
        {children}
      </a>
    );
  });
}
