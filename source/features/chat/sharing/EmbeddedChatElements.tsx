import { Column } from "../../../shared/ui/Column.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function EnabledPluginsColumn(props: StackProps) {
  return <Column gap="4" padding="4" fullHeight fill="glass" {...props} />;
}

export function EmbeddedPluginLabel(props: StackProps) {
  return (
    <Stack
      textSize="sm"
      tone="slateMuted"
      layout="inline"
      align="center"
      justify="start"
      gap="2"
      {...props}
    />
  );
}

export function EmbeddedMessages(props: StackProps) {
  return (
    <Stack
      maxWidth="2xl"
      mx="auto"
      fullWidth
      extraClassName="flex-grow"
      overflow="yAuto"
      scrollbar
      {...props}
    />
  );
}

export function EmbeddedErrorBox(props: StackProps) {
  return <Stack px="4" py="2" className="bg-red-100 text-red-800" rounded="lg" mb="2" {...props} />;
}
