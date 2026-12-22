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
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function LanguageButtonView({ languages, renderTrigger }) {
  let { _: _ } = useLingui(),
    [isOpen, setIsOpen] = React.useState(false),
    [state, setState] = React.useState(null),
    { enabledLanguages } = useChatRuntimeContext().serverHostConfig || {},
    storedLocale = resolveStoredLocale() || "en",
    mapped = (languages || enabledLanguages || SupportedLocaleCatalog).map(
      (item) => ({
        nativeName: localeNativeNames[item.locale],
        ...item,
      }),
    ),
    filtered = mapped.filter((item) => !item.hidden),
    found = mapped.find((item) => item.locale === storedLocale),
    setOpen = (isOpen2) => {
      setIsOpen(isOpen2);
      isOpen2 || setState(null);
    },
    callback = async (localeCookie) => {
      setLocaleCookie(localeCookie);
      await AccountLocaleAndAuthIcons__(localeCookie);
    },
    handleSelect = async (localeCookie) => {
      if (localeCookie === storedLocale) {
        setOpen(false);
        isOwnAppUrl(window.location.origin) && setLocaleCookie(localeCookie);
        await AccountLocaleAndAuthIcons__(localeCookie);
        return;
      }
      setState(localeCookie);
      await callback(localeCookie);
      window.location.reload();
    };
  return (
    <ReactJsxRuntime.Fragment>
      {renderTrigger ? (
        renderTrigger({
          currentLanguage: found,
          openPopup: () => setIsOpen(true),
        })
      ) : (
        <button
          onClick={() => {
            setIsOpen(true);
          }}
          type="button"
          data-element-id="language-button"
          aria-haspopup="dialog"
          className="cursor-default bg-white/20 text-white group flex min-w-0 items-center justify-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium hover:bg-white/40 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {getLocaleFlag(found?.locale) ? (
            <LocaleView locale={found.locale} size="small" />
          ) : (
            <GlobeIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
          )}
          <Text lang={found?.locale} truncate>
            {found?.nativeName ||
              found?.name ||
              _({
                id: "vXIe7J",
              })}
          </Text>
        </button>
      )}
      <AppDialog
        data-element-id="language-dialog"
        open={isOpen}
        setOpen={setOpen}
        title={_({
          id: "MHm_fc",
        })}
        wide2={true}
      >
        <Stack container mt="5">
          <Stack
            layout="grid"
            columns="1"
            gap="2"
            columnsAt288="2"
            columnsAt512="3"
          >
            {filtered.map((item) => (
              <LanguageOptionView
                language={item}
                selected={item.locale === storedLocale}
                switching={item.locale === state}
                onSelect={handleSelect}
                key={item.locale}
              />
            ))}
          </Stack>
        </Stack>
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  );
}
