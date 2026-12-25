import { MenuTrigger } from "../../components/ui/MenuTrigger.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function SelectionToolbar(props) {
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

export function SelectionCount(props) {
  return (
    <Stack
      tone="bodyLight"
      layout="row"
      align="center"
      gap="2"
      nowrap
      {...props}
    />
  );
}

export function CloudFilesBulkActionsMenu(props) {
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
