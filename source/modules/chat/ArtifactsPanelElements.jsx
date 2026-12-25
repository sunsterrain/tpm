import { Button } from "../components/ui/Button.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { Text } from "../components/ui/Text.jsx";

export function ArtifactTitleDropdown(props) {
  return (
    <Dropdown
      position="fromSmall"
      layer="30"
      className="antialiased min-w-0"
      {...props}
    />
  );
}

export function ArtifactTitleText(props) {
  return (
    <Text block weight="semibold" scale="sm" truncate minZero {...props} />
  );
}

export function ArtifactsPanelGroup(props) {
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

export function ArtifactMenuLabel(props) {
  return <Text block grow nowrap layout="start" {...props} />;
}

export function ArtifactAmountText(props) {
  return <Text nowrap scale="sm" tabular tone="soft" {...props} />;
}

export function ArtifactsPanelColumn(props) {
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

export function PluginViewHint(props) {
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

export function ArtifactsPanelViewInChatButton(props) {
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
