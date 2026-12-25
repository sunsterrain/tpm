import { Button } from "../../shared/ui/Button.jsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

export function LanguageOptionFrame(props) {
  return (
    <Button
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
      {...props}
    />
  );
}

export function LanguageFlagFrame(props) {
  return (
    <InlineRow
      noShrink
      position="relative"
      w="5"
      justify="center"
      className="h-6"
      {...props}
    />
  );
}

export function SelectedLanguageCheck(props) {
  return (
    <CheckCircleFilledIcon
      className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600 dark:bg-zinc-950 dark:text-blue-500"
      {...props}
    />
  );
}

export function LanguageLoadingSpinner(props) {
  return (
    <LoadingSpinner
      className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-500"
      {...props}
    />
  );
}
