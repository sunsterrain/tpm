import { LocaleFlag } from "../../i18n/LocaleFlag.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { TruncatedCaption } from "../../shared/ui/text/TruncatedCaption.jsx";
import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.jsx";
import {
  LanguageFlagFrame,
  LanguageLoadingSpinner,
  LanguageOptionFrame,
  SelectedLanguageCheck,
} from "./LanguageOptionElements.jsx";

export function LanguageOption({ language, selected, switching, onSelect }) {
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
