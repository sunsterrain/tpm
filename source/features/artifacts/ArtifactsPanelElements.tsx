import { Button } from "../../shared/ui/Button.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { DropdownProps } from "../../shared/ui/Dropdown.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function ArtifactTitleDropdown(props: DropdownProps) {
  return <Dropdown position="fromSmall" layer="30" className="antialiased min-w-0" {...props} />;
}

export function ArtifactTitleText(props: TextProps) {
  return <Text block weight="semibold" scale="sm" truncate minZero {...props} />;
}

export function ArtifactsPanelGroup(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popupPlain"
      rounded="xl"
      padding="2"
      placement="floating"
      offset="2"
      layer="10"
      grow="topEnd"
      scroll="auto"
      {...props}
    />
  );
}

export function ArtifactMenuLabel(props: TextProps) {
  return <Text block grow nowrap layout="start" {...props} />;
}

export function ArtifactAmountText(props: TextProps) {
  return <Text nowrap scale="sm" tabular tone="soft" {...props} />;
}

export function ArtifactsPanelColumn(props: StackProps) {
  return (
    <Column
      fullHeight
      className="max-h-screen"
      px="4"
      extraClassName="max-lg:pt-4 max-lg:[--artifact-panel-top-padding:1rem]"
      overflow="auto"
      position="relative"
      {...props}
    />
  );
}

export function PluginViewHint(props: StackProps) {
  return (
    <Column
      align="center"
      justify="center"
      gap="2"
      fullWidth
      position="absolute"
      padding="4"
      textAlign="center"
      fullHeight
      edges="topStart"
      fill="whiteGlassStrong"
      layer="10"
      className="dark:bg-black/20 backdrop-blur-sm"
      {...props}
    />
  );
}

export function ArtifactsPanelViewInChatButton(props: ButtonProps) {
  return (
    <Button
      variant="primaryFlat"
      rounded="md"
      weight="medium"
      focusRing
      scale="sm"
      padding="mini"
      border
      layout="inline"
      line="transparent"
      shadow="sm"
      justify="center"
      scaleSm="sm"
      focusRingColor="blue"
      {...props}
    />
  );
}
