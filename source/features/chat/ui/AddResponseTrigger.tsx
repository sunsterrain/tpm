import { PopoverTrigger } from "../../../shared/ui/PopoverTrigger.tsx";
import type { PopoverTriggerProps } from "../../../shared/ui/PopoverTrigger.tsx";

export function AddResponseTrigger(props: PopoverTriggerProps) {
  return (
    <PopoverTrigger
      layout="rowCenter"
      box="7"
      tone="grayLight"
      rounded="full"
      transition="colors"
      position="relative"
      border
      line="gray500"
      {...props}
    />
  );
}
