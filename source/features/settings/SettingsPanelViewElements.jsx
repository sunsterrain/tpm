import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function SettingsPanelChevron(props) {
  return (
    <ChevronRightIcon
      className="h-4 w-4 text-slate-500 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90 dark:text-slate-400"
      {...props}
    />
  );
}

export function FinalizeMultiModelResponsesSection(props) {
  return (
    <Stack
      layout="column"
      tone="strong"
      gap="0.5"
      fullWidth
      leading="5"
      {...props}
    />
  );
}
