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
import { joinClassNames } from "../ChatUtilities.jsx";
import SiteLocaleAndPathUtilities from "../i18n/SiteLocaleAndPathUtilities.jsx";
import { SiteLocaleHook } from "../i18n/SiteLocaleHook.jsx";
import { useLingui } from "@lingui/react";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import * as NextRouter from "next/router";
export function MarketingLanguageSwitcherView({
  tone = "light",
  anchor = "bottom end",
  className,
}) {
  let { _: a } = useLingui(),
    n = (0, NextRouter.useRouter)(),
    { pageLocale, isMarketingPage } = SiteLocaleHook(),
    l =
      SiteLocaleAndPathUtilities.SITE_LANGUAGES.find(
        (e) => e.locale === pageLocale,
      ) || SiteLocaleAndPathUtilities.SITE_LANGUAGES[0];
  return isMarketingPage ? (
    <Popover
      data-element-id="marketing-language-switcher"
      data-element-key={tone}
      className={joinClassNames("relative", className)}
    >
      <PopoverButton
        data-element-id="marketing-language-switcher-button"
        aria-label={a({
          id: "yIvxGy",
          values: {
            0: l.nativeName,
          },
        })}
        className={joinClassNames(
          "flex items-center gap-1.5 rounded-md px-2 py-2 text-sm transition-colors focus:outline-none focus-visible:outline-2",
          languageSwitcherToneClasses[tone],
        )}
      >
        {getLocaleFlag(l.locale) ? (
          <LocaleView locale={l.locale} size="small" />
        ) : (
          <GlobeIcon className="h-4 w-4 shrink-0" />
        )}
        <span>{l.nativeName}</span>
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
        <ul
          aria-label={a({
            id: "vXIe7J",
          })}
          className="grid grid-cols-2 gap-1"
        >
          {SiteLocaleAndPathUtilities.SITE_LANGUAGES.map((e) => {
            let t = e.locale === pageLocale;
            return (
              <li key={e.locale}>
                <a
                  data-element-id="marketing-language-switcher-link"
                  data-element-key={e.locale}
                  href={(0, SiteLocaleAndPathUtilities.getLocalizedPath)(
                    n.asPath,
                    e.locale,
                  )}
                  hrefLang={e.locale}
                  lang={e.locale}
                  aria-current={t ? "page" : void 0}
                  className={joinClassNames(
                    "w-full rounded-lg px-2 py-2 flex items-center gap-2 text-sm text-slate-900 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-2 focus-visible:outline-slate-500",
                    t ? "font-medium" : null,
                  )}
                  onClick={() => setLocaleCookies(e.locale)}
                >
                  <span
                    aria-hidden="true"
                    className="relative flex h-5 w-5 shrink-0 items-center justify-center"
                  >
                    <LocaleView locale={e.locale} size="small" />
                    {t ? (
                      <CheckCircleFilledIcon className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600" />
                    ) : null}
                  </span>
                  <span className="truncate">{e.nativeName}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </PopoverPanel>
    </Popover>
  ) : null;
}
