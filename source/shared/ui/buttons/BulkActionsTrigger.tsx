import { MenuTrigger } from "../MenuTrigger.tsx";
import type { MenuTriggerProps } from "../MenuTrigger.tsx";

export function BulkActionsTrigger(props: MenuTriggerProps) {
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
