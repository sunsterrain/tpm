import * as React from "react";
import { SiteLocationContextApi, SiteLocaleHookApi, PublicSiteRoutingApi } from "../ChatPage.jsx";
export function createChatPageView2() {
  return (0, React.forwardRef)(function ({
    href,
    onClick,
    children,
    ...a
  }, n) {
    let i = (0, SiteLocationContextApi.D)(),
      {
        localizeHref,
        rememberPageLocale
      } = (0, SiteLocaleHookApi.f)(),
      o = "string" == typeof href && href.startsWith("/") && !href.startsWith("//"),
      d = "string" == typeof href && (e => {
        if (!(e.startsWith("/") || /^https?:\/\//.test(e))) return false;
        try {
          let {
              protocol,
              hostname,
              pathname
            } = new URL(e, PublicSiteRoutingApi.FIRST_PARTY_URL),
            uRL = new URL(PublicSiteRoutingApi.FIRST_PARTY_URL);
          return protocol === uRL.protocol && hostname.replace(/^www\./, "") === uRL.hostname.replace(/^www\./, "") && "/" === pathname;
        } catch {
          return false;
        }
      })(href);
    return <a ref={n} href={o ? i(href) : localizeHref(href)} onClick={e => {
      d && rememberPageLocale(), onClick?.(e);
    }} {...a}>
      {children}
    </a>;
  });
}
