import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { Translation, ChatRuntimeContextApi, LocaleCookieApi, SupportedLocaleCatalogApi, hn, AccountLocaleAndAuthIconsApi, RuntimeEnvironmentApi, m8, LocaleView, GlobeIconApi, DialogApi } from "../ChatPage.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LanguageOptionView } from "./LanguageOptionView.jsx";
export function LanguageButtonView({
  languages,
  renderTrigger
}) {
  let {
      _: s
    } = (0, Translation.z)(),
    [a, n] = (0, React.useState)(false),
    [i, r] = (0, React.useState)(null),
    {
      enabledLanguages
    } = (0, ChatRuntimeContextApi.s)().serverHostConfig || {},
    o = (0, LocaleCookieApi.D)() || "en",
    d = (languages || enabledLanguages || SupportedLocaleCatalogApi.default).map(e => ({
      nativeName: hn[e.locale],
      ...e
    })),
    c = d.filter(e => !e.hidden),
    u = d.find(e => e.locale === o),
    m = e => {
      n(e), e || r(null);
    },
    p = async e => {
      (0, AccountLocaleAndAuthIconsApi.e)(e), await (0, AccountLocaleAndAuthIconsApi._)(e);
    },
    f = async e => {
      if (e === o) {
        m(false), (0, RuntimeEnvironmentApi.m)(window.location.origin) && (0, AccountLocaleAndAuthIconsApi.e)(e), await (0, AccountLocaleAndAuthIconsApi._)(e);
        return;
      }
      r(e), await p(e), window.location.reload();
    };
  return <ReactJsxRuntime.Fragment>
      {[renderTrigger ? renderTrigger({
      currentLanguage: u,
      openPopup: () => n(true)
    }) : <button onClick={() => {
      n(true);
    }} type={"button"} data-element-id={"language-button"} aria-haspopup={"dialog"} className={"cursor-default bg-white/20 text-white group flex min-w-0 items-center justify-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium hover:bg-white/40 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"}>
            {[m8(u?.locale) ? <LocaleView locale={u.locale} size={"small"} /> : <GlobeIcon aria-hidden={"true"} className={"h-4 w-4 shrink-0"} />, <span lang={u?.locale} className={"truncate"}>
                {u?.nativeName || u?.name || s({
          id: "vXIe7J"
        })}
              </span>]}
          </button>, <DialogApi.f data-element-id={"language-dialog"} open={a} setOpen={m} title={s({
      id: "MHm_fc"
    })} wide2={true}>
          {<div className={"@container mt-5"}>
              {<div className={"grid grid-cols-1 gap-2 @[288px]:grid-cols-2 @[512px]:grid-cols-3"}>
                  {c.map(e => <LanguageOptionView language={e} selected={e.locale === o} switching={e.locale === i} onSelect={f} key={e.locale} />)}
                </div>}
            </div>}
        </DialogApi.f>]}
    </ReactJsxRuntime.Fragment>;
}
