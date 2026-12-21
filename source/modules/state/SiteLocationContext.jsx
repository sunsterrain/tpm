import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { PublicSiteRoutingApi as PublicSiteRoutingApiImport } from "../i18n/PublicSiteRouting.jsx";
import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "../i18n/SiteLocaleAndPathUtilities.jsx";
let SiteLocationContextApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  React = ReactImport,
  PublicSiteRoutingApi = PublicSiteRoutingApiImport,
  SiteLocaleAndPathUtilitiesApi = SiteLocaleAndPathUtilitiesApiImport;
let i = (0, React.createContext)(null),
  n = () => (0, React.useContext)(i);
SiteLocationContextApi = {
  U: function ({
    children,
    value
  }) {
    return <i.Provider value={value || null}>{children}</i.Provider>;
  },
  G: (e, t) => {
    let {
      origin,
      pathname,
      search,
      hash
    } = new URL(e, PublicSiteRoutingApi.FIRST_PARTY_URL);
    return origin + (0, SiteLocaleAndPathUtilitiesApi.getLocalizedPath)(pathname, t) + search + hash;
  },
  D: () => {
    let e = n();
    return (0, React.useCallback)(t => e ? (0, SiteLocaleAndPathUtilitiesApi.getLocalizedPath)(t, e) : t, [e]);
  },
  e: n
};
export { SiteLocationContextApi };
