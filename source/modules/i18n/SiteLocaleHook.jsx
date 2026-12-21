import { useLingui } from "@lingui/react";
import * as NextRouter from "next/router";
import * as React from "react";
import LocalizedRouteUtilities from "./LocalizedRouteUtilities.jsx";
import { resolveStoredLocale, syncSiteLocaleCookie } from "../LocaleCookie.jsx";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.jsx";
import "react/jsx-runtime";
import SpriteSheetManifest from "../data/SpriteSheetManifest.jsx";
function SiteLocaleHook() {
  let e = (0, NextRouter.useRouter)(),
    l = (0, SiteLocaleAndPathUtilities.getSiteLocaleFromPath)(e.asPath),
    [o] = (0, SiteLocaleAndPathUtilities.removeSiteLocaleFromPath)(
      e.asPath,
    ).split(/[?#]/),
    d = (0, SiteLocaleAndPathUtilities.isLocalizedMarketingPath)(o),
    { i18n } = useLingui(),
    locale = i18n.locale,
    g = React.useCallback(
      (e) =>
        "string" == typeof e && e.startsWith("/") && !e.startsWith("//")
          ? (0, SiteLocaleAndPathUtilities.getLocalizedPath)(e, l)
          : (0, LocalizedRouteUtilities.localizeCrossSiteURL)(e, locale),
      [l, locale],
    ),
    p = React.useCallback(() => {
      let e = l !== SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE;
      d && (e || !resolveStoredLocale()) && syncSiteLocaleCookie(l);
    }, [d, l]);
  return {
    pageLocale: l,
    isMarketingPage: d,
    localizeHref: g,
    rememberPageLocale: p,
  };
}
function SpriteImage({ src, alt = "", className }) {
  let n = SpriteSheetManifest.images[src];
  if (!n)
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        decoding="async"
      />
    );
  let [r, i, a] = n,
    { url, width, height, imageWidth, imageHeight } =
      SpriteSheetManifest.sheets[r];
  return (
    <span
      role={alt ? "img" : void 0}
      aria-label={alt || void 0}
      aria-hidden={!alt || void 0}
      className={className}
      style={{
        backgroundImage: `url(${url})`,
        aspectRatio: `${imageWidth} / ${imageHeight}`,
        backgroundSize: `${(width / imageWidth) * 100}% ${(height / imageHeight) * 100}%`,
        backgroundPosition: `${(i / (width - imageWidth)) * 100}% ${(a / (height - imageHeight)) * 100}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
export { SiteLocaleHook };
export { SpriteImage };
