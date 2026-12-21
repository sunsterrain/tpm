import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import { localeNativeNames, getLocaleFlag, LocaleView } from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { isOwnAppUrl } from "../state/RuntimeEnvironment.jsx";
import {
  setLocaleCookie,
  _ as AccountLocaleAndAuthIcons__,
} from "../i18n/AccountLocaleAndAuthIcons.jsx";
import SupportedLocaleCatalog from "../data/SupportedLocaleCatalog.jsx";
import { resolveStoredLocale } from "../LocaleCookie.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LanguageOptionView } from "./LanguageOptionView.jsx";
export function LanguageButtonView({ languages, renderTrigger }) {
  let { _: s } = useLingui(),
    [a, n] = React.useState(false),
    [i, r] = React.useState(null),
    { enabledLanguages } = useChatRuntimeContext().serverHostConfig || {},
    o = resolveStoredLocale() || "en",
    d = (languages || enabledLanguages || SupportedLocaleCatalog).map((e) => ({
      nativeName: localeNativeNames[e.locale],
      ...e,
    })),
    c = d.filter((e) => !e.hidden),
    u = d.find((e) => e.locale === o),
    m = (e) => {
      n(e);
      e || r(null);
    },
    p = async (e) => {
      setLocaleCookie(e);
      await AccountLocaleAndAuthIcons__(e);
    },
    f = async (e) => {
      if (e === o) {
        m(false);
        isOwnAppUrl(window.location.origin) && setLocaleCookie(e);
        await AccountLocaleAndAuthIcons__(e);
        return;
      }
      r(e);
      await p(e);
      window.location.reload();
    };
  return (
    <ReactJsxRuntime.Fragment>
      {renderTrigger ? (
        renderTrigger({
          currentLanguage: u,
          openPopup: () => n(true),
        })
      ) : (
        <button
          onClick={() => {
            n(true);
          }}
          type="button"
          data-element-id="language-button"
          aria-haspopup="dialog"
          className="cursor-default bg-white/20 text-white group flex min-w-0 items-center justify-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium hover:bg-white/40 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {getLocaleFlag(u?.locale) ? (
            <LocaleView locale={u.locale} size="small" />
          ) : (
            <GlobeIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
          )}
          <span lang={u?.locale} className="truncate">
            {u?.nativeName ||
              u?.name ||
              s({
                id: "vXIe7J",
              })}
          </span>
        </button>
      )}
      <AppDialog
        data-element-id="language-dialog"
        open={a}
        setOpen={m}
        title={s({
          id: "MHm_fc",
        })}
        wide2={true}
      >
        <div className="@container mt-5">
          <div className="grid grid-cols-1 gap-2 @[288px]:grid-cols-2 @[512px]:grid-cols-3">
            {c.map((e) => (
              <LanguageOptionView
                language={e}
                selected={e.locale === o}
                switching={e.locale === i}
                onSelect={f}
                key={e.locale}
              />
            ))}
          </div>
        </div>
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  );
}
