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
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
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
        <Button
          onClick={() => {
            setIsOpen(true);
          }}
          type="button"
          data-element-id="language-button"
          aria-haspopup="dialog"
          rounded="md"
          weight="medium"
          layout="rowCenter"
          gap="1.5"
          transition="all"
          scale="sm"
          padding="mini"
          cursor="default"
          outlineOffset
          ring
          className="bg-white/20 text-white group min-w-0 hover:bg-white/40 focus-visible:outline-2 focus-visible:outline-white"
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
        </Button>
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
        <ContainerBox mt="5">
          <ResponsiveGrid
            columns={{
              base: 1,
              "@288": 2,
              "@512": 3,
            }}
            gap={2}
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
          </ResponsiveGrid>
        </ContainerBox>
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  );
}
