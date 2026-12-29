import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function SelectionToolbar(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      gap="3"
      me="auto"
      className="@[600px]:flex-row flex-row-reverse @[600px]:me-0"
      {...props}
    />
  );
}

export function SelectionCount(props: StackProps) {
  return <Stack tone="bodyLight" layout="row" align="center" gap="2" nowrap {...props} />;
}

export function CloudFilesBulkActionsMenu(
  props: Omit<MenuTriggerProps, "disabled"> & { disabled?: any },
) {
  return (
    <MenuTrigger
      variant="red"
      greyWhenDisabled="light"
      layout="inlineCenter"
      rounded="lg"
      weight="medium"
      transition="colors"
      scale="sm"
      padding="chip"
      align="center"
      outlineOffset
      joined="end"
      fullHeight
      sideLine="start"
      className="border-black/40 disabled:border-black/5"
      {...props}
    />
  );
}
