import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { LocaleView } from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
export function LanguageOption({ language, selected, switching, onSelect }) {
  const { locale, name, nativeName } = language;
  const isMissing = !!nativeName && nativeName !== name;
  return (
    <Button
      type="button"
      data-element-id="language-option"
      aria-current={selected ? "true" : undefined}
      aria-busy={switching ? "true" : undefined}
      onClick={() => onSelect(locale)}
      rounded="xl"
      layout="row"
      gap="2"
      fullWidth
      transition="colors"
      align="start"
      border
      outlineOffset
      ring
      padding="y2"
      outlineColor="blue"
      outlineWidth="2"
      px="2.5"
      minWidthNone
      className={joinClassNames(
        "min-h-14",
        selected
          ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600 dark:border-blue-500 dark:bg-blue-500/10 dark:ring-blue-500"
          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:hover:border-white/20 dark:hover:bg-white/5",
      )}
    >
      <InlineRow
        aria-hidden="true"
        noShrink
        position="relative"
        w="5"
        justify="center"
        className="h-6"
      >
        <LocaleView locale={locale} size="small" />
        {selected ? (
          <CheckCircleFilledIcon className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600 dark:bg-zinc-950 dark:text-blue-500" />
        ) : null}
      </InlineRow>
      <Text minZero grow>
        <Text
          lang={isMissing ? locale : undefined}
          block
          truncate
          scale="sm"
          weight="medium"
          tone="strong"
        >
          {isMissing ? nativeName : name}
        </Text>
        {isMissing ? (
          <Text block truncate scale="xs" tone="soft">
            {name}
          </Text>
        ) : null}
      </Text>
      {switching ? (
        <LoadingSpinner className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-500" />
      ) : null}
    </Button>
  );
}
