import { createContext, useCallback, useContext } from "react";
import PublicSiteRouting from "../i18n/PublicSiteRouting.js";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.js";

const SiteLocationContext = createContext(null);
export const useSiteLocale = () => useContext(SiteLocationContext);
export function SiteLocationProvider({ children, siteLocale }) {
  return (
    <SiteLocationContext.Provider value={siteLocale || null}>
      {children}
    </SiteLocationContext.Provider>
  );
}

export const buildLocalizedUrl = (url, siteLocale) => {
  const { origin, pathname, search, hash } = new URL(
    url,
    PublicSiteRouting.FIRST_PARTY_URL,
  );
  return (
    origin +
    SiteLocaleAndPathUtilities.getLocalizedPath(pathname, siteLocale) +
    search +
    hash
  );
};

export const useLocalizedPath = () => {
  const siteLocale = useSiteLocale();
  return useCallback(
    (path) =>
      siteLocale
        ? SiteLocaleAndPathUtilities.getLocalizedPath(path, siteLocale)
        : path,
    [siteLocale],
  );
};
