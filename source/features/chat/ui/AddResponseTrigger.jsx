import { PopoverTrigger } from "../../../shared/ui/PopoverTrigger.jsx";

export function AddResponseTrigger(props) {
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
