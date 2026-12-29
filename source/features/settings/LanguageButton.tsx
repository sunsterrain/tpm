import { LocaleFlag } from "../../i18n/LocaleFlag.tsx";
import { localeNativeNames } from "../../i18n/SupportedLocaleCatalog.ts";
import { getLocaleFlag } from "../../i18n/localeFlags.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { isOwnAppUrl } from "../../services/browser/RuntimeEnvironment.ts";
import { setLocaleCookie, saveAccountLocale } from "../../i18n/accountLocale.ts";
import SupportedLocaleCatalog from "../../i18n/SupportedLocaleCatalog.ts";
import { resolveStoredLocale } from "../../i18n/LocaleCookie.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { LanguageOption } from "./LanguageOption.tsx";

import { SmallGlobeIcon } from "../../shared/ui/icons/SmallGlobeIcon.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function LanguageButtonFrame(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-medium flex items-center justify-center gap-1.5 transition-all text-sm px-2 py-1 cursor-default focus-visible:outline-offset-2 focus-visible:outline text-white bg-white/20 group focus-visible:outline-white focus-visible:outline-2 min-w-0 hover:bg-white/40"
      {...props}
    />
  );
}

interface LanguageButtonProps {
  languages?: boolean;
  renderTrigger?: (value: { currentLanguage: any; openPopup: () => void }) => any;
}

export function LanguageButton({ languages, renderTrigger }: LanguageButtonProps) {
  const { _: translate } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const [pendingLocale, setPendingLocale] = useState<string | null>(null);
  const { enabledLanguages } = useChatRuntimeContext().serverHostConfig || {};
  const storedLocale = resolveStoredLocale() || "en";
  const localeOptions = (languages || enabledLanguages || SupportedLocaleCatalog).map(
    (language: any) => ({
      nativeName: localeNativeNames[language.locale],
      ...language,
    }),
  );
  const visibleLocaleOptions = localeOptions.filter((item: any) => !item.hidden);
  const selectedLocaleOption = localeOptions.find((item: any) => item.locale === storedLocale);
  const setOpen = (isOpen: boolean) => {
    setIsOpen(isOpen);
    if (!isOpen) {
      setPendingLocale(null);
    }
  };
  const handleSaveAccountLocale = async (localeCookie: string) => {
    setLocaleCookie(localeCookie);
    await saveAccountLocale(localeCookie);
  };
  const handleSelect = async (localeCookie: string) => {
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
          <span lang={selectedLocaleOption?.locale} className="truncate">
            {selectedLocaleOption?.nativeName ||
              selectedLocaleOption?.name ||
              translate("Language")}
          </span>
        </LanguageButtonFrame>
      )}
      <AppDialog
        data-element-id="language-dialog"
        open={isOpen}
        setOpen={setOpen}
        title={translate("Select Language")}
        size="xl"
      >
        <div className="@container mt-5">
          <div className="grid grid-cols-1 @[288px]:grid-cols-2 @[512px]:grid-cols-3 gap-2">
            {visibleLocaleOptions.map(
              (language: { locale: string; name: string; nativeName: any }) => (
                <LanguageOption
                  language={language}
                  selected={language.locale === storedLocale}
                  switching={language.locale === pendingLocale}
                  onSelect={handleSelect}
                  key={language.locale}
                />
              ),
            )}
          </div>
        </div>
      </AppDialog>
    </>
  );
}
