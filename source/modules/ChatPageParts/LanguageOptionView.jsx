import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { LocaleView } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Text } from "../components/ui/Text.jsx";
export function LanguageOptionView({
  language,
  selected,
  switching,
  onSelect,
}) {
  let { locale, name, nativeName } = language,
    isMissing = !!nativeName && nativeName !== name;
  return (
    <button
      type="button"
      data-element-id="language-option"
      aria-current={selected ? "true" : void 0}
      aria-busy={switching ? "true" : void 0}
      onClick={() => onSelect(locale)}
      className={joinClassNames(
        "flex min-h-14 w-full min-w-0 items-center gap-2 rounded-xl border px-2.5 py-2 text-start transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
        selected
          ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600 dark:border-blue-500 dark:bg-blue-500/10 dark:ring-blue-500"
          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:hover:border-white/20 dark:hover:bg-white/5",
      )}
    >
      <span
        aria-hidden="true"
        className="relative flex h-6 w-5 shrink-0 items-center justify-center"
      >
        <LocaleView locale={locale} size="small" />
        {selected ? (
          <CheckCircleFilledIcon className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600 dark:bg-zinc-950 dark:text-blue-500" />
        ) : null}
      </span>
      <span className="min-w-0 flex-1">
        <Text
          as="span"
          lang={isMissing ? locale : void 0}
          tone="strong"
          scale="sm"
          weight="medium"
          truncate
          block
        >
          {isMissing ? nativeName : name}
        </Text>
        {isMissing ? (
          <Text as="span" tone="soft" scale="xs" truncate block>
            {name}
          </Text>
        ) : null}
      </span>
      {switching ? (
        <LoadingSpinner className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-500" />
      ) : null}
    </button>
  );
}
