import { Box } from "../../shared/ui/Box.tsx";
import { Label } from "../../shared/ui/Label.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function PresetDialogDescription(props: TextProps) {
  return <Paragraph mt="2" layout="center" scale="sm" tone="soft" {...props} />;
}

export function PluginPresetPluginList(props: StackProps) {
  return (
    <Box
      line="slateGlass"
      rounded="xl"
      overflow="yAuto"
      bordered
      scrollbar
      className="max-h-[45vh] divide-y divide-slate-100 dark:divide-white/5"
      {...props}
    />
  );
}

export function NoPluginsFoundSection(props: StackProps) {
  return <Stack textSize="sm" textAlign="center" tone="soft" py="6" {...props} />;
}

export function PluginPresetPluginItem(props: StackProps) {
  return <Label layout="row" align="center" gap="3" px="3" py="2" cursor="pointer" {...props} />;
}
