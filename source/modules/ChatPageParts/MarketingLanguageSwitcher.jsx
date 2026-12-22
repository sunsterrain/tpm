import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import {
  languageSwitcherToneClasses,
  getLocaleFlag,
  LocaleView,
  dropdownAnchorClasses,
} from "../ChatPage.jsx";
import { setLocaleCookies } from "../LocaleCookie.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.jsx";
import { useSiteLocale } from "../i18n/SiteLocaleHook.jsx";
import { useLingui } from "@lingui/react";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { useRouter } from "next/router";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
export function MarketingLanguageSwitcher({
  tone = "light",
  anchor = "bottom end",
  className,
}) {
  const { _ } = useLingui();
  const router = useRouter();
  const { pageLocale, isMarketingPage } = useSiteLocale();
  const found =
    SiteLocaleAndPathUtilities.SITE_LANGUAGES.find(
      (item) => item.locale === pageLocale,
    ) || SiteLocaleAndPathUtilities.SITE_LANGUAGES[0];
  if (isMarketingPage) {
    return (
      <Popover
        data-element-id="marketing-language-switcher"
        data-element-key={tone}
        className={joinClassNames("relative", className)}
      >
        <PopoverButton
          data-element-id="marketing-language-switcher-button"
          aria-label={_({
            id: "yIvxGy" /* Language: {0} */,
            values: {
              0: found.nativeName,
            },
          })}
          className={joinClassNames(
            "flex items-center gap-1.5 rounded-md px-2 py-2 text-sm transition-colors focus:outline-none focus-visible:outline-2",
            languageSwitcherToneClasses[tone],
          )}
        >
          {getLocaleFlag(found.locale) ? (
            <LocaleView locale={found.locale} size="small" />
          ) : (
            <GlobeIcon className="h-4 w-4 shrink-0" />
          )}
          <span>{found.nativeName}</span>
          <ChevronDownIcon className="h-3 w-3 shrink-0 opacity-70" />
        </PopoverButton>
        <PopoverPanel
          data-element-id="marketing-language-switcher-panel"
          unmount={false}
          className={joinClassNames(
            "absolute w-[min(360px,calc(100vw-2rem))] text-sm p-2 ring-1 ring-slate-200 rounded-xl bg-white shadow-lg focus:outline-none z-[70]",
            dropdownAnchorClasses[anchor],
          )}
        >
          <ResponsiveGrid
            as="ul"
            aria-label={_({
              id: "vXIe7J" /* Language */,
            })}
            columns={2}
            gap={1}
          >
            {SiteLocaleAndPathUtilities.SITE_LANGUAGES.map((item) => {
              const matches = item.locale === pageLocale;
              return (
                <li key={item.locale}>
                  <a
                    data-element-id="marketing-language-switcher-link"
                    data-element-key={item.locale}
                    href={SiteLocaleAndPathUtilities.getLocalizedPath(
                      router.asPath,
                      item.locale,
                    )}
                    hrefLang={item.locale}
                    lang={item.locale}
                    aria-current={matches ? "page" : undefined}
                    className={joinClassNames(
                      "w-full rounded-lg px-2 py-2 flex items-center gap-2 text-sm text-slate-900 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-2 focus-visible:outline-slate-500",
                      matches ? "font-medium" : null,
                    )}
                    onClick={() => setLocaleCookies(item.locale)}
                  >
                    <InlineRow
                      aria-hidden="true"
                      noShrink
                      position="relative"
                      className="h-5 w-5 justify-center"
                    >
                      <LocaleView locale={item.locale} size="small" />
                      {matches ? (
                        <CheckCircleFilledIcon className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600" />
                      ) : null}
                    </InlineRow>
                    <Text truncate>{item.nativeName}</Text>
                  </a>
                </li>
              );
            })}
          </ResponsiveGrid>
        </PopoverPanel>
      </Popover>
    );
  }
  return null;
}
