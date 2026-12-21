import "react/jsx-runtime";
import * as React from "react";
import PublicSiteRouting from "../i18n/PublicSiteRouting.jsx";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.jsx";
let i = (0, React.createContext)(null),
  useSiteLocale = () => React.useContext(i);
function SiteLocationProvider({ children, value }) {
  return <i.Provider value={value || null}>{children}</i.Provider>;
}
const buildLocalizedUrl = (e, t) => {
  let { origin, pathname, search, hash } = new URL(
    e,
    PublicSiteRouting.FIRST_PARTY_URL,
  );
  return (
    origin +
    (0, SiteLocaleAndPathUtilities.getLocalizedPath)(pathname, t) +
    search +
    hash
  );
};
const useLocalizedPath = () => {
  let e = useSiteLocale();
  return React.useCallback(
    (t) => (e ? (0, SiteLocaleAndPathUtilities.getLocalizedPath)(t, e) : t),
    [e],
  );
};
export {
  SiteLocationProvider,
  useLocalizedPath,
  useSiteLocale,
  buildLocalizedUrl,
};
