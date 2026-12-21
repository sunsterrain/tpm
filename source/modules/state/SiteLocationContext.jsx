import "react/jsx-runtime";
import * as React from "react";
import PublicSiteRouting from "../i18n/PublicSiteRouting.jsx";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.jsx";
let i = (0, React.createContext)(null),
  n = () => React.useContext(i);
function SiteLocationContext_U({
  children,
  value
}) {
  return <i.Provider value={value || null}>{children}</i.Provider>;
}
const SiteLocationContext_G = (e, t) => {
  let {
    origin,
    pathname,
    search,
    hash
  } = new URL(e, PublicSiteRouting.FIRST_PARTY_URL);
  return origin + (0, SiteLocaleAndPathUtilities.getLocalizedPath)(pathname, t) + search + hash;
};
const SiteLocationContext_D = () => {
  let e = n();
  return React.useCallback(t => e ? (0, SiteLocaleAndPathUtilities.getLocalizedPath)(t, e) : t, [e]);
};
export { SiteLocationContext_U, SiteLocationContext_D, n as e, SiteLocationContext_G };
