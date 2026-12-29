import type { ComponentProps } from "react";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { languageSwitcherToneClasses } from "./languageSwitcherToneClasses.ts";
import { dropdownAnchorClasses } from "./ui/dropdownAnchorClasses.ts";
import { LocaleFlag } from "../../i18n/LocaleFlag.tsx";
import { getLocaleFlag } from "../../i18n/localeFlags.tsx";
import { setLocaleCookies } from "../../i18n/LocaleCookie.ts";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import SiteLocaleAndPathUtilities from "../../i18n/SiteLocaleAndPathUtilities.ts";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.tsx";
import { useLingui } from "@lingui/react";
import { Popover } from "@headlessui/react";
import { useRouter } from "next/router";

import { SmallGlobeIcon } from "../../shared/ui/icons/SmallGlobeIcon.tsx";

import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";

import { PopoverCard, type PopoverCardProps } from "../../shared/ui/PopoverCard.tsx";
import { PopoverTrigger, type PopoverTriggerProps } from "../../shared/ui/PopoverTrigger.tsx";

function MarketingLanguageSwitcherButton(props: PopoverTriggerProps) {
  return (
    <PopoverTrigger
      {...props}
      className={joinClassNames(
        "flex items-center px-2 py-2 rounded-md gap-1.5 transition-colors text-sm focus:outline-none focus-visible:outline-2",
        props.className,
      )}
    />
  );
}

function MarketingLanguageSwitcherPanel(props: PopoverCardProps) {
  return (
    <PopoverCard
      {...props}
      className={joinClassNames(
        "rounded-xl p-2 absolute z-[70] text-sm focus:outline-none shadow-lg",
        props.className,
      )}
    />
  );
}

function MarketingLanguageSwitcherLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={`flex items-center text-slate-900 text-sm gap-2 rounded-lg px-2 py-2 w-full hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-2 focus-visible:outline-slate-500 ${className ?? ""}`}
      {...props}
    />
  );
}

interface MarketingLanguageSwitcherProps {
  tone?: "dark" | "light";
  anchor?: string;
  className?: string;
}

export function MarketingLanguageSwitcher({
  tone = "light",
  anchor = "bottom end",
  className,
}: MarketingLanguageSwitcherProps) {
  const { _: translate } = useLingui();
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
          aria-label={translate("Language: {0}", {
            0: currentLanguage.nativeName,
          })}
          className={languageSwitcherToneClasses[tone]}
        >
          {getLocaleFlag(currentLanguage.locale) ? (
            <LocaleFlag locale={currentLanguage.locale} size="small" />
          ) : (
            <SmallGlobeIcon />
          )}
          <span>{currentLanguage.nativeName}</span>
          <ChevronDownIcon className="w-3 h-3 shrink-0 opacity-70" />
        </MarketingLanguageSwitcherButton>
        <MarketingLanguageSwitcherPanel
          data-element-id="marketing-language-switcher-panel"
          unmount={false}
          className={joinClassNames(
            "ring-1 w-[min(360px,calc(100vw-2rem))] ring-slate-200 bg-white",
            dropdownAnchorClasses[anchor],
          )}
        >
          <ul className="grid grid-cols-2 gap-1" aria-label={translate("Language")}>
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
                    className={isCurrentLocale ? "font-medium" : ""}
                    onClick={() => setLocaleCookies(item.locale)}
                  >
                    <span
                      className="flex items-center shrink-0 relative h-5 w-5 justify-center"
                      aria-hidden="true"
                    >
                      <LocaleFlag locale={item.locale} size="small" />
                      {isCurrentLocale ? (
                        <CheckCircleFilledIcon className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600" />
                      ) : null}
                    </span>
                    <span className="truncate">{item.nativeName}</span>
                  </MarketingLanguageSwitcherLink>
                </li>
              );
            })}
          </ul>
        </MarketingLanguageSwitcherPanel>
      </Popover>
    );
  }
  return null;
}
