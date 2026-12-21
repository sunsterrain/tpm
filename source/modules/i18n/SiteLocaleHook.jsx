import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as NextRouterPackage from "next/router";
const NextRouterImport = NextRouterPackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalizedRouteUtilitiesApi as LocalizedRouteUtilitiesApiImport } from "./LocalizedRouteUtilities.jsx";
import { LocaleCookieApi as LocaleCookieApiImport } from "../LocaleCookie.jsx";
import { SiteLocaleAndPathUtilitiesApi as SiteLocaleAndPathUtilitiesApiImport } from "./SiteLocaleAndPathUtilities.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { SpriteSheetManifestApi as SpriteSheetManifestApiImport } from "../data/SpriteSheetManifest.jsx";
let SiteLocaleHookApi;
let SiteLocaleHookSection1;
var LinguiReact = LinguiReactImport,
  NextRouter = NextRouterImport,
  React = ReactImport,
  LocalizedRouteUtilitiesApi = LocalizedRouteUtilitiesApiImport,
  LocaleCookieApi = LocaleCookieApiImport,
  SiteLocaleAndPathUtilitiesApi = SiteLocaleAndPathUtilitiesApiImport;
SiteLocaleHookApi = {
  f: function () {
    let e = (0, NextRouter.useRouter)(),
      l = (0, SiteLocaleAndPathUtilitiesApi.getSiteLocaleFromPath)(e.asPath),
      [o] = (0, SiteLocaleAndPathUtilitiesApi.removeSiteLocaleFromPath)(e.asPath).split(/[?#]/),
      d = (0, SiteLocaleAndPathUtilitiesApi.isLocalizedMarketingPath)(o),
      {
        i18n
      } = (0, LinguiReact.z)(),
      locale = i18n.locale,
      g = (0, React.useCallback)(e => "string" == typeof e && e.startsWith("/") && !e.startsWith("//") ? (0, SiteLocaleAndPathUtilitiesApi.getLocalizedPath)(e, l) : (0, LocalizedRouteUtilitiesApi.localizeCrossSiteURL)(e, locale), [l, locale]),
      p = (0, React.useCallback)(() => {
        let e = l !== SiteLocaleAndPathUtilitiesApi.DEFAULT_SITE_LOCALE;
        d && (e || !(0, LocaleCookieApi.D)()) && (0, LocaleCookieApi.V)(l);
      }, [d, l]);
    return {
      pageLocale: l,
      isMarketingPage: d,
      localizeHref: g,
      rememberPageLocale: p
    };
  }
};
var ReactJsxRuntime = ReactJsxRuntimeImport,
  SpriteSheetManifestApi = SpriteSheetManifestApiImport;
SiteLocaleHookSection1 = {
  f: function ({
    src,
    alt = "",
    className
  }) {
    let n = SpriteSheetManifestApi.default.images[src];
    if (!n) return <img src={src} alt={alt} className={className} loading={"lazy"} decoding={"async"} />;
    let [r, i, a] = n,
      {
        url,
        width,
        height,
        imageWidth,
        imageHeight
      } = SpriteSheetManifestApi.default.sheets[r];
    return <span role={alt ? "img" : void 0} aria-label={alt || void 0} aria-hidden={!alt || void 0} className={className} style={{
      backgroundImage: `url(${url})`,
      aspectRatio: `${imageWidth} / ${imageHeight}`,
      backgroundSize: `${width / imageWidth * 100}% ${height / imageHeight * 100}%`,
      backgroundPosition: `${i / (width - imageWidth) * 100}% ${a / (height - imageHeight) * 100}%`,
      backgroundRepeat: "no-repeat"
    }} />;
  }
};
export { SiteLocaleHookSection1, SiteLocaleHookApi };
