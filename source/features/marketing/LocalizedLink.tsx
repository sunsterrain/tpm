import { forwardRef } from "react";
import PublicSiteRouting from "../../i18n/PublicSiteRouting.ts";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.tsx";
import { useLocalizedPath } from "../../application/SiteLocationContext.tsx";
import type { ComponentProps, MouseEvent, ReactNode, RefObject, Ref } from "react";

function isFirstPartyHomeURL(url: string) {
  if (!(url.startsWith("/") || /^https?:\/\//.test(url))) return false;
  try {
    const { protocol, hostname, pathname } = new URL(url, PublicSiteRouting.FIRST_PARTY_URL);
    const parsedURL = new URL(PublicSiteRouting.FIRST_PARTY_URL);
    return (
      protocol === parsedURL.protocol &&
      hostname.replace(/^www\./, "") === parsedURL.hostname.replace(/^www\./, "") &&
      pathname === "/"
    );
  } catch {
    return false;
  }
}

type LocalizedLinkProps = Omit<ComponentProps<"a">, "href" | "onClick" | "children"> & {
  href: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
};

export const LocalizedLink = forwardRef(function LocalizedLink(
  { href, onClick, children, ...rest }: LocalizedLinkProps,
  linkRef: Ref<any>,
) {
  const localizedPath = useLocalizedPath();
  const { localizeHref, rememberPageLocale } = useSiteLocale();
  const isInternalPath = typeof href == "string" && href.startsWith("/") && !href.startsWith("//");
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
