import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function PluginSettingsGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid gap={4} grow minHeightZero overflow="yAuto" scrollbar {...props} />;
}

export function OauthText(props: TextProps) {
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
