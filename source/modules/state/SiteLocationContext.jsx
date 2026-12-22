import { createContext, useCallback, useContext } from "react";
import PublicSiteRouting from "../i18n/PublicSiteRouting.jsx";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.jsx";
const SiteLocationContext = createContext(null);
const useSiteLocale = () => useContext(SiteLocationContext);
function SiteLocationProvider({ children, siteLocale }) {
  return (
    <SiteLocationContext.Provider value={siteLocale || null}>
      {children}
    </SiteLocationContext.Provider>
  );
}
const buildLocalizedUrl = (url, siteLocale) => {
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
const useLocalizedPath = () => {
  const siteLocale = useSiteLocale();
  return useCallback(
    (value) =>
      siteLocale
        ? SiteLocaleAndPathUtilities.getLocalizedPath(value, siteLocale)
        : value,
    [siteLocale],
  );
};
export {
  SiteLocationProvider,
  useLocalizedPath,
  useSiteLocale,
  buildLocalizedUrl,
};
