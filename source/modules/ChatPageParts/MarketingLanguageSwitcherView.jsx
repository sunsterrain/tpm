import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { Translation, SiteLocaleHookApi, SiteLocaleAndPathUtilitiesApi, HeadlessuiReact4, ChatUtilitiesApi, h1, m8, LocaleView, GlobeIconApi, ChevronDownIconApi, h2, LocaleCookieApi, CheckCircleFilledIconApi } from "../ChatPage.jsx";
import * as NextRouter from "next/router";
export function MarketingLanguageSwitcherView({
  tone = "light",
  anchor = "bottom end",
  className
}) {
  let {
      _: a
    } = (0, Translation.z)(),
    n = (0, NextRouter.useRouter)(),
    {
      pageLocale,
      isMarketingPage
    } = (0, SiteLocaleHookApi.f)(),
    l = SiteLocaleAndPathUtilitiesApi.SITE_LANGUAGES.find(e => e.locale === pageLocale) || SiteLocaleAndPathUtilitiesApi.SITE_LANGUAGES[0];
  return isMarketingPage ? <HeadlessuiReact4.V data-element-id={"marketing-language-switcher"} data-element-key={tone} className={(0, ChatUtilitiesApi.joinClassNames)("relative", className)}>
      {[<HeadlessuiReact4.J data-element-id={"marketing-language-switcher-button"} aria-label={a({
      id: "yIvxGy",
      values: {
        0: l.nativeName
      }
    })} className={(0, ChatUtilitiesApi.joinClassNames)("flex items-center gap-1.5 rounded-md px-2 py-2 text-sm transition-colors focus:outline-none focus-visible:outline-2", h1[tone])}>
          {[m8(l.locale) ? <LocaleView locale={l.locale} size={"small"} /> : <GlobeIcon className={"h-4 w-4 shrink-0"} />, <span>{l.nativeName}</span>, <ChevronDownIcon className={"h-3 w-3 shrink-0 opacity-70"} />]}
        </HeadlessuiReact4.J>, <HeadlessuiReact4.P data-element-id={"marketing-language-switcher-panel"} unmount={false} className={(0, ChatUtilitiesApi.joinClassNames)("absolute w-[min(360px,calc(100vw-2rem))] text-sm p-2 ring-1 ring-slate-200 rounded-xl bg-white shadow-lg focus:outline-none z-[70]", h2[anchor])}>
          {<ul aria-label={a({
        id: "vXIe7J"
      })} className={"grid grid-cols-2 gap-1"}>
              {SiteLocaleAndPathUtilitiesApi.SITE_LANGUAGES.map(e => {
          let t = e.locale === pageLocale;
          return <li key={e.locale}>
                    {<a data-element-id={"marketing-language-switcher-link"} data-element-key={e.locale} href={(0, SiteLocaleAndPathUtilitiesApi.getLocalizedPath)(n.asPath, e.locale)} hrefLang={e.locale} lang={e.locale} aria-current={t ? "page" : void 0} className={(0, ChatUtilitiesApi.joinClassNames)("w-full rounded-lg px-2 py-2 flex items-center gap-2 text-sm text-slate-900 hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-2 focus-visible:outline-slate-500", t ? "font-medium" : null)} onClick={() => (0, LocaleCookieApi.K)(e.locale)}>
                        {[<span aria-hidden={"true"} className={"relative flex h-5 w-5 shrink-0 items-center justify-center"}>
                            {[<LocaleView locale={e.locale} size={"small"} />, t ? <CheckCircleFilledIcon className={"absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600"} /> : null]}
                          </span>, <span className={"truncate"}>{e.nativeName}</span>]}
                      </a>}
                  </li>;
        })}
            </ul>}
        </HeadlessuiReact4.P>]}
    </HeadlessuiReact4.V> : null;
}
