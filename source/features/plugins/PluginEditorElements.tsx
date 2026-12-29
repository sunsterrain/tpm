import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function NeedHelpCreatingPluginsRow(props: StackProps) {
  return <WrappingRow align="center" gapX="1.5" gapY="1" textSize="sm" tone="body" {...props} />;
}

export function PreviewOutdatedRow(props: StackProps) {
  return (
    <WrappingRow
      position="absolute"
      layer="10"
      edges="all"
      align="center"
      justify="center"
      gap="3"
      rounded="xl"
      extraClassName="bg-white/60 dark:bg-black/60 backdrop-blur-sm"
      textSize="sm"
      {...props}
    />
  );
}

export function ShowPluginPreviewSection(props: StackProps) {
  return (
    <Stack
      grow
      className="min-h-[calc(100vh-50px)]"
      layout="column"
      align="center"
      justify="center"
      gap="3"
      rounded="xl"
      extraClassName="bg-slate-100 dark:bg-white/10"
      padding="6"
      {...props}
    />
  );
}
