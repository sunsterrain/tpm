import { joinClassNames } from "../../utils/joinClassNames.ts";
import { PopoverTrigger, type PopoverTriggerProps } from "../PopoverTrigger.tsx";

export function IconPopoverTrigger(props: PopoverTriggerProps) {
  return (
    <PopoverTrigger
      {...props}
      className={joinClassNames(
        "inline-flex items-center justify-center rounded-lg transition-colors p-2 aspect-square cursor-default focus-visible:outline-blue-600",
        props.className,
      )}
    />
  );
}
