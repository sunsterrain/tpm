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
import { useState } from "react";
import { LanguageOption } from "./LanguageOption.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
export function LanguageButton({ languages, renderTrigger }) {
  const { _ } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const [state, setState] = useState(null);
  const { enabledLanguages } = useChatRuntimeContext().serverHostConfig || {};
  const storedLocale = resolveStoredLocale() || "en";
  const mapped = (languages || enabledLanguages || SupportedLocaleCatalog).map(
    (language) => ({
      nativeName: localeNativeNames[language.locale],
      ...language,
    }),
  );
  const filtered = mapped.filter((item) => !item.hidden);
  const found = mapped.find((item) => item.locale === storedLocale);
  const setOpen = (isOpen) => {
    setIsOpen(isOpen);
    if (!isOpen) {
      setState(null);
    }
  };
  const handleSaveAccountLocale = async (localeCookie) => {
    setLocaleCookie(localeCookie);
    await AccountLocaleAndAuthIcons__(localeCookie);
  };
  const handleSelect = async (localeCookie) => {
    if (localeCookie === storedLocale) {
      setOpen(false);
      if (isOwnAppUrl(window.location.origin)) {
        setLocaleCookie(localeCookie);
      }
      await AccountLocaleAndAuthIcons__(localeCookie);
      return;
    }
    setState(localeCookie);
    await handleSaveAccountLocale(localeCookie);
    window.location.reload();
  };
  return (
    <>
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
          tone="white"
          fill="whiteGlassStrong"
          group
          outlineColor="white"
          outlineWidth="2"
          minWidthNone
          className="hover:bg-white/40"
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
                id: "vXIe7J" /* Language */,
              })}
          </Text>
        </Button>
      )}
      <AppDialog
        data-element-id="language-dialog"
        open={isOpen}
        setOpen={setOpen}
        title={_({
          id: "MHm_fc" /* Select Language */,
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
            {filtered.map((language) => (
              <LanguageOption
                language={language}
                selected={language.locale === storedLocale}
                switching={language.locale === state}
                onSelect={handleSelect}
                key={language.locale}
              />
            ))}
          </ResponsiveGrid>
        </ContainerBox>
      </AppDialog>
    </>
  );
}
