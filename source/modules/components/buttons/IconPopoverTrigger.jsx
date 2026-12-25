import { PopoverTrigger } from "../ui/PopoverTrigger.jsx";

export function IconPopoverTrigger(props) {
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
