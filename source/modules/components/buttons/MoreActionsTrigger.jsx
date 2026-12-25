import { MenuTrigger } from "../ui/MenuTrigger.jsx";

export function MoreActionsTrigger(props) {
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
