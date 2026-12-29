import { PopoverTrigger } from "../PopoverTrigger.tsx";
import type { PopoverTriggerProps } from "../PopoverTrigger.tsx";

export function IconPopoverTrigger(props: PopoverTriggerProps) {
  return (
    <PopoverTrigger
      layout="inlineCenter"
      rounded="lg"
      transition="colors"
      padding="iconMd"
      box="square"
      cursor="default"
      outlineColor="blue"
      {...props}
    />
  );
}
