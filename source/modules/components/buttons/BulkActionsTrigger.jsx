import { MenuTrigger } from "../ui/MenuTrigger.jsx";

export function BulkActionsTrigger(props) {
  return (
    <MenuTrigger
      greyWhenDisabled="dark"
      layout="inlineRow"
      tone="strong"
      rounded="xl"
      gap="2"
      fullWidth
      padding="iconMd"
      wrap="nowrap"
      truncate
      disabledCursor
      fill="slateMist"
      group
      outlineColor="blue"
      py="2.5"
      justify="between"
      className="dark:bg-white/20"
      {...props}
    />
  );
}
