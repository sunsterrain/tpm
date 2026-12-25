import { LocaleFlag } from "../../i18n/LocaleFlag.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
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
  const isMissing = !!nativeName && nativeName !== name;
  return (
    <LanguageOptionFrame
      type="button"
      data-element-id="language-option"
      aria-current={selected ? "true" : undefined}
      aria-busy={switching ? "true" : undefined}
      onClick={() => onSelect(locale)}
      className={joinClassNames(
        "min-h-14",
        selected
          ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600 dark:border-blue-500 dark:bg-blue-500/10 dark:ring-blue-500"
          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:hover:border-white/20 dark:hover:bg-white/5",
      )}
    >
      <LanguageFlagFrame aria-hidden="true">
        <LocaleFlag locale={locale} size="small" />
        {selected ? <SelectedLanguageCheck /> : null}
      </LanguageFlagFrame>
      <Text minZero grow>
        <TruncatedTitle
          lang={isMissing ? locale : undefined}
          block
          weight="medium"
        >
          {isMissing ? nativeName : name}
        </TruncatedTitle>
        {isMissing ? <TruncatedCaption>{name}</TruncatedCaption> : null}
      </Text>
      {switching ? <LanguageLoadingSpinner /> : null}
    </LanguageOptionFrame>
  );
}
