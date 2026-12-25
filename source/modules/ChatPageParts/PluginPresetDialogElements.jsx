import { Box } from "../components/ui/Box.jsx";
import { Label } from "../components/ui/Label.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function PresetDialogDescription(props) {
  return <Paragraph mt="2" layout="center" scale="sm" tone="soft" {...props} />;
}

export function PluginPresetPluginList(props) {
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

export function NoPluginsFoundSection(props) {
  return (
    <Stack textSize="sm" textAlign="center" tone="soft" py="6" {...props} />
  );
}

export function PluginPresetPluginItem(props) {
  return (
    <Label
      layout="row"
      align="center"
      gap="3"
      px="3"
      py="2"
      cursor="pointer"
      {...props}
    />
  );
}
