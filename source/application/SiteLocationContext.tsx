import { createContext, useCallback, useContext } from "react";
import PublicSiteRouting from "../i18n/PublicSiteRouting.ts";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.ts";
import type { ReactNode } from "react";

const SiteLocationContext = createContext<any>(null);
export const useSiteLocale = () => useContext(SiteLocationContext);
export function SiteLocationProvider({
  children,
  siteLocale,
}: {
  children: ReactNode;
  siteLocale: boolean;
}) {
  return (
    <SiteLocationContext.Provider value={siteLocale || null}>
      {children}
    </SiteLocationContext.Provider>
  );
}

export const buildLocalizedUrl = (url: string, siteLocale: string) => {
  const { origin, pathname, search, hash } = new URL(url, PublicSiteRouting.FIRST_PARTY_URL);
  return origin + SiteLocaleAndPathUtilities.getLocalizedPath(pathname, siteLocale) + search + hash;
};

export const useLocalizedPath = () => {
  const siteLocale = useSiteLocale();
  return useCallback(
    (path: string) =>
      siteLocale ? SiteLocaleAndPathUtilities.getLocalizedPath(path, siteLocale) : path,
    [siteLocale],
  );
};
