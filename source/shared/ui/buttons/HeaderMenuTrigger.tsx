import { MenuTrigger } from "../MenuTrigger.tsx";
import type { MenuTriggerProps } from "../MenuTrigger.tsx";

export function HeaderMenuTrigger(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      layout="inlineCenter"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      transition="colors"
      padding="iconMd"
      cursor="default"
      outlineOffset
      gapX="1.5"
      {...props}
    />
  );
}
