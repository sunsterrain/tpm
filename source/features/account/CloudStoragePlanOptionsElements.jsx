import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { RoundIconSlot } from "../../shared/ui/text/RoundIconSlot.jsx";

export function StorageOptionDot({ selected, ...props }) {
  return (
    <RoundIconSlot
      box="5"
      position="absolute"
      top="4"
      start="4"
      ring="1"
      className={joinClassNames(
        "ring-inset",
        selected
          ? "bg-blue-600 ring-blue-700 dark:bg-blue-400 dark:ring-blue-500"
          : "bg-white ring-slate-400",
      )}
      {...props}
    />
  );
}
