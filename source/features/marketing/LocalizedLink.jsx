import { forwardRef } from "react";
import PublicSiteRouting from "../../i18n/PublicSiteRouting.js";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.jsx";
import { useLocalizedPath } from "../../application/SiteLocationContext.jsx";

function isFirstPartyHomeURL(url) {
  if (!(url.startsWith("/") || /^https?:\/\//.test(url))) return false;
  try {
    const { protocol, hostname, pathname } = new URL(
      url,
      PublicSiteRouting.FIRST_PARTY_URL,
    );
    const uRL = new URL(PublicSiteRouting.FIRST_PARTY_URL);
    return (
      protocol === uRL.protocol &&
      hostname.replace(/^www\./, "") === uRL.hostname.replace(/^www\./, "") &&
      pathname === "/"
    );
  } catch {
    return false;
  }
}

export const LocalizedLink = forwardRef(function LocalizedLink(
  { href, onClick, children, ...rest },
  linkRef,
) {
  const localizedPath = useLocalizedPath();
  const { localizeHref, rememberPageLocale } = useSiteLocale();
  const isInternalPath =
    typeof href == "string" && href.startsWith("/") && !href.startsWith("//");
  const isHomeLink = typeof href == "string" && isFirstPartyHomeURL(href);
  return (
    <a
      ref={linkRef}
      href={isInternalPath ? localizedPath(href) : localizeHref(href)}
      onClick={(event) => {
        if (isHomeLink) {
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
