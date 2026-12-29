import { Box } from "../../shared/ui/Box.tsx";
import { Preformatted } from "../../shared/ui/Preformatted.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function SettingsRequiredText(props: TextProps) {
  return <Text noShrink pe="2" scale="sm" weight="semibold" tone="danger" {...props} />;
}

export function PluginErrorDetails(props: TextProps) {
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

export function PreviewSettingsHint(props: StackProps) {
  return <Box tone="soft" textSize="sm" pb="2" pt="2" ps="7" pe="2" {...props} />;
}

export function PreviewSettingsSection(props: StackProps) {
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
