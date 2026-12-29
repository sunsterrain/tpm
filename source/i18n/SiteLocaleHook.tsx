import { useLingui } from "@lingui/react";
import { useRouter } from "next/router";
import { useCallback } from "react";
import LocalizedRouteUtilities from "./LocalizedRouteUtilities.ts";
import { resolveStoredLocale, syncSiteLocaleCookie } from "./LocaleCookie.ts";
import SiteLocaleAndPathUtilities from "./SiteLocaleAndPathUtilities.ts";
import SpriteSheetManifest from "../shared/icons/SpriteSheetManifest.ts";

export function useSiteLocale() {
  const router = useRouter();
  const pageLocale = SiteLocaleAndPathUtilities.getSiteLocaleFromPath(router.asPath);
  const [pathname] = SiteLocaleAndPathUtilities.removeSiteLocaleFromPath(router.asPath).split(
    /[?#]/,
  );
  const isMarketingPage = SiteLocaleAndPathUtilities.isLocalizedMarketingPath(pathname);
  const { i18n } = useLingui();
  const locale = i18n.locale;
  const localizeHref = useCallback(
    (text: string) =>
      typeof text == "string" && text.startsWith("/") && !text.startsWith("//")
        ? SiteLocaleAndPathUtilities.getLocalizedPath(text, pageLocale)
        : LocalizedRouteUtilities.localizeCrossSiteURL(text, locale),
    [pageLocale, locale],
  );
  const rememberPageLocale = useCallback(() => {
    const matches = pageLocale !== SiteLocaleAndPathUtilities.DEFAULT_SITE_LOCALE;
    if (isMarketingPage && (matches || !resolveStoredLocale())) {
      syncSiteLocaleCookie(pageLocale);
    }
  }, [isMarketingPage, pageLocale]);
  return {
    pageLocale,
    isMarketingPage,
    localizeHref,
    rememberPageLocale,
  };
}

interface SpriteImageProps {
  src?: string | null | undefined;
  alt?: string;
  className: string | undefined;
  width?: number | string;
  height?: number | string;
}

export function SpriteImage({ src, alt = "", className }: SpriteImageProps) {
  const image = (SpriteSheetManifest.images as any)[src!];
  if (!image)
    return <img src={src!} alt={alt} className={className} loading="lazy" decoding="async" />;
  const [sheetIndex, spriteX, spriteY] = image;
  const { url, width, height, imageWidth, imageHeight } = (SpriteSheetManifest.sheets as any)[
    sheetIndex
  ];
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={!alt || undefined}
      className={className}
      style={{
        backgroundImage: `url(${url})`,
        aspectRatio: `${imageWidth} / ${imageHeight}`,
        backgroundSize: `${(width / imageWidth) * 100}% ${(height / imageHeight) * 100}%`,
        backgroundPosition: `${(spriteX / (width - imageWidth)) * 100}% ${(spriteY / (height - imageHeight)) * 100}%`,
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
