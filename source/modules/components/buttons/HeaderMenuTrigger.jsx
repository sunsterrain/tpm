import { MenuTrigger } from "../ui/MenuTrigger.jsx";

export function HeaderMenuTrigger(props) {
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
