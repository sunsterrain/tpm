import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { hn, m8, LocaleView } from "../ChatPage.jsx";
import { Dialog_f } from "../Dialog.jsx";
import { RuntimeEnvironment_m } from "../state/RuntimeEnvironment.jsx";
import { e as AccountLocaleAndAuthIcons_e, _ as AccountLocaleAndAuthIcons__ } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import SupportedLocaleCatalog from "../data/SupportedLocaleCatalog.jsx";
import { LocaleCookie_D } from "../LocaleCookie.jsx";
import { ChatRuntimeContext_s } from "../chat/ChatRuntimeContext.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LanguageOptionView } from "./LanguageOptionView.jsx";
export function LanguageButtonView({
  languages,
  renderTrigger
}) {
  let {
      _: s
    } = useLingui(),
    [a, n] = React.useState(false),
    [i, r] = React.useState(null),
    {
      enabledLanguages
    } = ChatRuntimeContext_s().serverHostConfig || {},
    o = LocaleCookie_D() || "en",
    d = (languages || enabledLanguages || SupportedLocaleCatalog).map(e => ({
      nativeName: hn[e.locale],
      ...e
    })),
    c = d.filter(e => !e.hidden),
    u = d.find(e => e.locale === o),
    m = e => {
      n(e), e || r(null);
    },
    p = async e => {
      AccountLocaleAndAuthIcons_e(e), await AccountLocaleAndAuthIcons__(e);
    },
    f = async e => {
      if (e === o) {
        m(false), RuntimeEnvironment_m(window.location.origin) && AccountLocaleAndAuthIcons_e(e), await AccountLocaleAndAuthIcons__(e);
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
          </button>, <Dialog_f data-element-id={"language-dialog"} open={a} setOpen={m} title={s({
      id: "MHm_fc"
    })} wide2={true}>
          {<div className={"@container mt-5"}>
              {<div className={"grid grid-cols-1 gap-2 @[288px]:grid-cols-2 @[512px]:grid-cols-3"}>
                  {c.map(e => <LanguageOptionView language={e} selected={e.locale === o} switching={e.locale === i} onSelect={f} key={e.locale} />)}
                </div>}
            </div>}
        </Dialog_f>]}
    </ReactJsxRuntime.Fragment>;
}
