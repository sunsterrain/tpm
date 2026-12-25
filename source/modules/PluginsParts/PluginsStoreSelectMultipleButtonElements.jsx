import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Text } from "../components/ui/Text.jsx";

export function PluginSettingsGrid(props) {
  return (
    <ResponsiveGrid
      gap={4}
      grow
      minHeightZero
      overflow="yAuto"
      scrollbar
      {...props}
    />
  );
}

export function OauthText(props) {
  return (
    <Text
      scale="xs"
      px="1.5"
      py="0.5"
      fill="inkMid"
      rounded="md"
      tone="strong"
      extraClassName="dark:bg-white/20"
      {...props}
    />
  );
}
