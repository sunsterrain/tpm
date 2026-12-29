import { Button } from "../../shared/ui/Button.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { DropdownProps } from "../../shared/ui/Dropdown.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function FilterByTagsDropdown(props: DropdownProps) {
  return (
    <Dropdown
      position="relative"
      layout="inline"
      align="start"
      className="antialiased self-stretch"
      {...props}
    />
  );
}

export function TagFilterTrigger(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="toolbar"
      layout="row"
      tone="body"
      fill="slate"
      rounded="xl"
      gap="2"
      transition="all"
      scale="base"
      padding="iconMd"
      truncate
      fullHeight
      {...props}
    />
  );
}

export function SelectedTagCount(props: TextProps) {
  return (
    <Text
      weight="semibold"
      scale="sm"
      tone="accent"
      className="dark:text-blue-500"
      rounded="full"
      {...props}
    />
  );
}

export function TagFilterMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      line="slate"
      placement="start"
      layout="column"
      fill="popup"
      rounded="xl"
      offset="2"
      layer="20"
      quiet
      shadow="lg"
      {...props}
    />
  );
}

export function SearchTagsSection(props: StackProps) {
  return (
    <Stack
      space="1"
      fullWidth
      grow
      padding="2"
      overflow="yAuto"
      scrollbar
      fitHeight
      className="max-h-[300px] overflow-x-hidden"
      {...props}
    />
  );
}

export function TagFilterSearchInput(props: FieldProps) {
  return (
    <Field
      variant="soft10"
      layout="filled"
      text="fine"
      rounded="lg"
      fullWidth
      py="1.5"
      px="2"
      {...props}
    />
  );
}

export function TagFilterTagMenuItem(props: ComponentProps<typeof Row>) {
  return (
    <Row
      position="relative"
      cursor="default"
      padding="2"
      rounded="lg"
      transition="all"
      className="hover:bg-slate-100 dark:hover:bg-white/20"
      {...props}
    />
  );
}

export function ClearAllTagsSection(props: StackProps) {
  return <Stack px="2" py="1" borderTop line="gray" fullWidth {...props} />;
}

export function TagFilterClearButton(props: ButtonProps) {
  return (
    <Button
      fullWidth
      py="1.5"
      padding="chip"
      scale="sm"
      extraClassName="text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
      rounded="lg"
      transition="colors"
      {...props}
    />
  );
}
