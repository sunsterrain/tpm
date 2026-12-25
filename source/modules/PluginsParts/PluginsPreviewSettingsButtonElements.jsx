import { Box } from "../components/ui/Box.jsx";
import { Preformatted } from "../components/ui/Preformatted.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function SettingsRequiredText(props) {
  return (
    <Text
      noShrink
      pe="2"
      scale="sm"
      weight="semibold"
      tone="danger"
      {...props}
    />
  );
}

export function PluginErrorDetails(props) {
  return (
    <Preformatted
      tone="dangerInk"
      fill="red"
      wrapText="keepAndWrap"
      scale="xs"
      rounded="xl"
      padding="3"
      scroll="auto"
      maxHeight="400"
      {...props}
    />
  );
}

export function PreviewSettingsHint(props) {
  return (
    <Box tone="soft" textSize="sm" pb="2" pt="2" ps="7" pe="2" {...props} />
  );
}

export function PreviewSettingsSection(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      position="absolute"
      rounded="lg"
      overflow="hidden"
      layer="10"
      edges="all"
      shadow="sm"
      className="bg-white/90 dark:bg-black/90"
      {...props}
    />
  );
}
