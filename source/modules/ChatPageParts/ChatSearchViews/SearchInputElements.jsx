import { ComboboxField } from "../../components/ui/ComboboxField.jsx";
import { Field } from "@headlessui/react";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Label } from "@headlessui/react";
import { OptionRow } from "../../components/ui/OptionRow.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function SearchInputComboboxField(props) {
  return (
    <ComboboxField
      variant="insetSelect"
      layout="plain"
      rounded="xl"
      fullWidth
      text="base"
      ps="10"
      pe="2"
      fullHeight
      {...props}
    />
  );
}

export function SearchActionItemIdOption(props) {
  return (
    <OptionRow
      highlight="popup"
      layout="between"
      text="menu"
      rounded="tenPx"
      gap="2"
      fullWidth
      cursor="pointer"
      transition="colors"
      {...props}
    />
  );
}

export function SearchResultRow(props) {
  return (
    <InlineRow
      px="2"
      py="2.5"
      gap="2"
      align="start"
      grow
      scale="sm"
      extraClassName="font-normal"
      antialiased
      {...props}
    />
  );
}

export function SearchResultDivider(props) {
  return <Text line="slate" block my="2" className="border-t" {...props} />;
}

export function SearchToggleActionItem(props) {
  return (
    <Stack
      highlight="menuRow"
      textSize="field"
      tone="strong"
      layout="row"
      align="center"
      justify="between"
      gap="1"
      rounded="tenPx"
      weight="normal"
      cursor="default"
      transition="colors"
      {...props}
    />
  );
}

export function DisableField(props) {
  return (
    <Field
      className="flex-1 flex items-center flex-shrink-0 gap-x-2"
      {...props}
    />
  );
}

export function SearchActionLabel(props) {
  return (
    <Label
      className="px-2 py-2.5 gap-2 flex items-center text-start flex-1 text-sm font-normal antialiased"
      {...props}
    />
  );
}

export function EscSection(props) {
  return (
    <Stack
      hidden
      className="md:flex"
      mt="4"
      textSize="xs"
      align="center"
      padding="4"
      spaceX="4"
      borderTop
      extraClassName="border-gray-300 dark:border-gray-700"
      {...props}
    />
  );
}
