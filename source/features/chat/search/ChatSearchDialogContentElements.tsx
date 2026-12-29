import { ComboboxField } from "../../../shared/ui/ComboboxField.tsx";
import { Field, Label } from "@headlessui/react";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { OptionRow } from "../../../shared/ui/OptionRow.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ComboboxFieldProps } from "../../../shared/ui/ComboboxField.tsx";
import type { OptionRowProps } from "../../../shared/ui/OptionRow.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

type SearchInputComboboxFieldProps = Omit<ComboboxFieldProps, "type" | "placeholder"> & {
  type?: string;
  placeholder?: string;
};

export function SearchInputComboboxField(props: SearchInputComboboxFieldProps) {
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

export function SearchActionItemIdOption(props: OptionRowProps) {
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

export function SearchResultRow(props: TextProps) {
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

export function SearchResultDivider(props: TextProps) {
  return <Text line="slate" block my="2" className="border-t" {...props} />;
}

export function SearchToggleActionItem(props: StackProps) {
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

export function DisableField(props: ComponentProps<typeof Field>) {
  return <Field className="flex-1 flex items-center flex-shrink-0 gap-x-2" {...props} />;
}

export function SearchActionLabel(props: ComponentProps<typeof Label>) {
  return (
    <Label
      className="px-2 py-2.5 gap-2 flex items-center text-start flex-1 text-sm font-normal antialiased"
      {...props}
    />
  );
}

export function EscSection(props: StackProps) {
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
