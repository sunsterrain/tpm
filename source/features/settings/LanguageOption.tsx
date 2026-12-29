import { LocaleFlag } from "../../i18n/LocaleFlag.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { TruncatedCaption } from "../../shared/ui/text/TruncatedCaption.tsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.tsx";
import {
  LanguageFlagFrame,
  LanguageLoadingSpinner,
  LanguageOptionFrame,
  SelectedLanguageCheck,
} from "./LanguageOptionElements.tsx";

interface LanguageOptionProps {
  language: { locale: string; name: string; nativeName: any };
  selected: boolean;
  switching: boolean;
  onSelect: (localeCookie: string) => void;
}

export function LanguageOption({ language, selected, switching, onSelect }: LanguageOptionProps) {
  const { locale, name, nativeName } = language;
  const showsNativeName = !!nativeName && nativeName !== name;
  return (
    <LanguageOptionFrame
      type="button"
      data-element-id="language-option"
      aria-current={selected ? "true" : undefined}
      aria-busy={switching ? "true" : undefined}
      onClick={() => onSelect(locale)}
      minHeight="14"
      selected={selected}
    >
      <LanguageFlagFrame aria-hidden="true">
        <LocaleFlag locale={locale} size="small" />
        {selected ? <SelectedLanguageCheck /> : null}
      </LanguageFlagFrame>
      <Text minZero grow>
        <TruncatedTitle lang={showsNativeName ? locale : undefined} block weight="medium">
          {showsNativeName ? nativeName : name}
        </TruncatedTitle>
        {showsNativeName ? <TruncatedCaption>{name}</TruncatedCaption> : null}
      </Text>
      {switching ? <LanguageLoadingSpinner /> : null}
    </LanguageOptionFrame>
  );
}
