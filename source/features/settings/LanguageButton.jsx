import { LocaleFlag } from "../../i18n/LocaleFlag.jsx";
import { localeNativeNames } from "../../i18n/SupportedLocaleCatalog.js";
import { getLocaleFlag } from "../../i18n/localeFlags.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { isOwnAppUrl } from "../../services/browser/RuntimeEnvironment.js";
import { setLocaleCookie, saveAccountLocale } from "../../i18n/accountLocale.js";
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
  const [pendingLocale, setPendingLocale] = useState(null);
  const { enabledLanguages } = useChatRuntimeContext().serverHostConfig || {};
  const storedLocale = resolveStoredLocale() || "en";
  const localeOptions = (languages || enabledLanguages || SupportedLocaleCatalog).map(
    (language) => ({
      nativeName: localeNativeNames[language.locale],
      ...language,
    }),
  );
  const visibleLocaleOptions = localeOptions.filter((item) => !item.hidden);
  const selectedLocaleOption = localeOptions.find((item) => item.locale === storedLocale);
  const setOpen = (isOpen) => {
    setIsOpen(isOpen);
    if (!isOpen) {
      setPendingLocale(null);
    }
  };
  const handleSaveAccountLocale = async (localeCookie) => {
    setLocaleCookie(localeCookie);
    await saveAccountLocale(localeCookie);
  };
  const handleSelect = async (localeCookie) => {
    if (localeCookie === storedLocale) {
      setOpen(false);
      if (isOwnAppUrl(window.location.origin)) {
        setLocaleCookie(localeCookie);
      }
      await saveAccountLocale(localeCookie);
      return;
    }
    setPendingLocale(localeCookie);
    await handleSaveAccountLocale(localeCookie);
    window.location.reload();
  };
  return (
    <>
      {renderTrigger ? (
        renderTrigger({
          currentLanguage: selectedLocaleOption,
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
          {getLocaleFlag(selectedLocaleOption?.locale) ? (
            <LocaleFlag locale={selectedLocaleOption.locale} size="small" />
          ) : (
            <SmallGlobeIcon aria-hidden="true" />
          )}
          <Text lang={selectedLocaleOption?.locale} truncate>
            {selectedLocaleOption?.nativeName ||
              selectedLocaleOption?.name ||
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
        size="xl"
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
            {visibleLocaleOptions.map((language) => (
              <LanguageOption
                language={language}
                selected={language.locale === storedLocale}
                switching={language.locale === pendingLocale}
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
