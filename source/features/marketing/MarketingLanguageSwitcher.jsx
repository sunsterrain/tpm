import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { languageSwitcherToneClasses } from "./languageSwitcherToneClasses.ts";
import { dropdownAnchorClasses } from "./ui/dropdownAnchorClasses.ts";
import { LocaleFlag } from "../../i18n/LocaleFlag.jsx";
import { getLocaleFlag } from "../../i18n/localeFlags.jsx";
import { setLocaleCookies } from "../../i18n/LocaleCookie.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.ts";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.jsx";
import { useLingui } from "@lingui/react";
import { Popover } from "@headlessui/react";
import { useRouter } from "next/router";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { SmallGlobeIcon } from "../../shared/ui/icons/SmallGlobeIcon.jsx";
import {
  MarketingLanguageSwitcherButton,
  MarketingLanguageSwitcherLink,
  MarketingLanguageSwitcherPanel,
  SwitcherFlagFrame,
  SwitcherSelectedCheck,
} from "./MarketingLanguageSwitcherElements.jsx";

export function MarketingLanguageSwitcher({ tone = "light", anchor = "bottom end", className }) {
  const { _ } = useLingui();
  const router = useRouter();
  const { pageLocale, isMarketingPage } = useSiteLocale();
  const currentLanguage =
    SiteLocaleAndPathUtilities.SITE_LANGUAGES.find((item) => item.locale === pageLocale) ||
    SiteLocaleAndPathUtilities.SITE_LANGUAGES[0];
  if (isMarketingPage) {
    return (
      <Popover
        data-element-id="marketing-language-switcher"
        data-element-key={tone}
        className={joinClassNames("relative", className)}
      >
        <MarketingLanguageSwitcherButton
          data-element-id="marketing-language-switcher-button"
          aria-label={_({
            id: "yIvxGy" /* Language: {0} */,
            values: {
              0: currentLanguage.nativeName,
            },
          })}
          className={joinClassNames(languageSwitcherToneClasses[tone])}
        >
          {getLocaleFlag(currentLanguage.locale) ? (
            <LocaleFlag locale={currentLanguage.locale} size="small" />
          ) : (
            <SmallGlobeIcon />
          )}
          <span>{currentLanguage.nativeName}</span>
          <ChevronDownIcon className="h-3 w-3 shrink-0 opacity-70" />
        </MarketingLanguageSwitcherButton>
        <MarketingLanguageSwitcherPanel
          data-element-id="marketing-language-switcher-panel"
          unmount={false}
          className={joinClassNames(
            "w-[min(360px,calc(100vw-2rem))] ring-1 ring-slate-200 bg-white",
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
              const isCurrentLocale = item.locale === pageLocale;
              return (
                <li key={item.locale}>
                  <MarketingLanguageSwitcherLink
                    data-element-id="marketing-language-switcher-link"
                    data-element-key={item.locale}
                    href={SiteLocaleAndPathUtilities.getLocalizedPath(router.asPath, item.locale)}
                    hrefLang={item.locale}
                    lang={item.locale}
                    aria-current={isCurrentLocale ? "page" : undefined}
                    weight={isCurrentLocale ? "medium" : undefined}
                    onClick={() => setLocaleCookies(item.locale)}
                  >
                    <SwitcherFlagFrame aria-hidden="true">
                      <LocaleFlag locale={item.locale} size="small" />
                      {isCurrentLocale ? <SwitcherSelectedCheck /> : null}
                    </SwitcherFlagFrame>
                    <Text truncate>{item.nativeName}</Text>
                  </MarketingLanguageSwitcherLink>
                </li>
              );
            })}
          </ResponsiveGrid>
        </MarketingLanguageSwitcherPanel>
      </Popover>
    );
  }
  return null;
}
