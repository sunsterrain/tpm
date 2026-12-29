import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { PopoverTrigger, type PopoverTriggerProps } from "../../../shared/ui/PopoverTrigger.tsx";

export function AddResponseTrigger(props: PopoverTriggerProps) {
  return (
    <PopoverTrigger
      {...props}
      className={joinClassNames(
        "flex items-center justify-center h-7 w-7 text-gray-600 dark:text-gray-300 rounded-full transition-colors relative border border-gray-500",
        props.className,
      )}
    />
  );
}
