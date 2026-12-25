import { LocaleFlag } from "../../i18n/LocaleFlag.jsx";
import { localeNativeNames, getLocaleFlag } from "../chat/ChatPage.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { isOwnAppUrl } from "../../services/browser/RuntimeEnvironment.js";
import {
  setLocaleCookie,
  _ as AccountLocaleAndAuthIcons__,
} from "../../i18n/AccountLocaleAndAuthIcons.jsx";
import SupportedLocaleCatalog from "../../i18n/SupportedLocaleCatalog.js";
import { resolveStoredLocale } from "../../i18n/LocaleCookie.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { LanguageOption } from "./LanguageOption.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { SmallGlobeIcon } from "../../shared/ui/icons/SmallGlobeIcon.jsx";
import { LanguageButtonFrame } from "./LanguageButtonFrame.jsx";

export function LanguageButton({ languages, renderTrigger }) {
  const { _ } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const [localeCookie, setState] = useState(null);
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
        <LanguageButtonFrame
          onClick={() => {
            setIsOpen(true);
          }}
          type="button"
          data-element-id="language-button"
          aria-haspopup="dialog"
        >
          {getLocaleFlag(found?.locale) ? (
            <LocaleFlag locale={found.locale} size="small" />
          ) : (
            <SmallGlobeIcon aria-hidden="true" />
          )}
          <Text lang={found?.locale} truncate>
            {found?.nativeName ||
              found?.name ||
              _({
                id: "vXIe7J" /* Language */,
              })}
          </Text>
        </LanguageButtonFrame>
      )}
      <AppDialog
        data-element-id="language-dialog"
        open={isOpen}
        setOpen={setOpen}
        title={_({
          id: "MHm_fc" /* Select Language */,
        })}
        extraWide={true}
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
                switching={language.locale === localeCookie}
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
