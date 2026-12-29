import { Button } from "../../../shared/ui/Button.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ModelPickerDismissModelButton(props: ButtonProps) {
  return (
    <Button
      revealIn="modelRow"
      variant="menu"
      layout="rowCenter"
      edges="topEnd"
      compactFrom="medium"
      rounded="lg"
      transition="colors"
      padding="iconMd"
      box="square"
      position="absolute"
      outlineColor="blue"
      {...props}
    />
  );
}

export function PickerButtonLabel(props: TextProps) {
  return (
    <Text
      tone="strong"
      scale="sm"
      truncate
      hidden
      composerWidth="label"
      leading="tight"
      {...props}
    />
  );
}

export function ModelPickerMenu(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      placement="belowStart"
      maxHeight="tall"
      rounded="xl"
      padding="2"
      anchorGap="4"
      layer="50"
      flushSides
      startFromSmall
      {...props}
    />
  );
}

export function SelectedModelList(props: StackProps) {
  return (
    <Column
      pt="2"
      pb="3"
      borderBottom
      line="slate"
      scrollbar
      overflow="yAuto"
      extraClassName="max-h-[150px] flex-none"
      gap="2.5"
      {...props}
    />
  );
}

export function SelectedModelRow(props: ComponentProps<typeof Row>) {
  return <Row ps="2" justify="start" gap="2" minZero cursor="default" {...props} />;
}

export function SelectedModelTitle(props: TextProps) {
  return <Paragraph scale="base" truncate weight="semibold" leading="tight" {...props} />;
}

export function ModelPickerPresetRemoveButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      rounded="lg"
      layout="rowCenter"
      transition="colors"
      box="square"
      compactFrom="medium"
      outlineColor="blue"
      {...props}
    />
  );
}

export function ModelPickerModelSettingsButton(props: ButtonProps) {
  return (
    <Button
      menuFocus
      rounded="tenPx"
      layout="row"
      gap="2"
      fullWidth
      scale="base"
      padding="chip"
      cursor="pointer"
      truncate
      antialiased
      variant="toolbar"
      py="2.5"
      scaleSm="sm"
      fixedSize
      {...props}
    />
  );
}

export function ModelSettingsIconSlot(props: TextProps) {
  return <Text layout="row" justify="center" className="w-[24px] h-[24px]" {...props} />;
}
