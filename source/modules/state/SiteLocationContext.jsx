import "react/jsx-runtime";
import * as React from "react";
import { createContext } from "react";
import PublicSiteRouting from "../i18n/PublicSiteRouting.jsx";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.jsx";
let value2 = createContext(null),
  useSiteLocale = () => React.useContext(value2);
function SiteLocationProvider({ children, value }) {
  return <value2.Provider value={value || null}>{children}</value2.Provider>;
}
const buildLocalizedUrl = (url, value) => {
  let { origin, pathname, search, hash } = new URL(
    url,
    PublicSiteRouting.FIRST_PARTY_URL,
  );
  return (
    origin +
    (0, SiteLocaleAndPathUtilities.getLocalizedPath)(pathname, value) +
    search +
    hash
  );
};
const useLocalizedPath = () => {
  let siteLocale = useSiteLocale();
  return React.useCallback(
    (value) =>
      siteLocale
        ? (0, SiteLocaleAndPathUtilities.getLocalizedPath)(value, siteLocale)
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
