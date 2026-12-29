import { MenuTrigger } from "../MenuTrigger.tsx";
import type { MenuTriggerProps } from "../MenuTrigger.tsx";

export function MoreActionsTrigger(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      greyWhenDisabled="dark"
      variant="toolbar"
      layout="rowCenter"
      rounded="xl"
      transition="colors"
      box="square"
      h="11"
      {...props}
    />
  );
}
