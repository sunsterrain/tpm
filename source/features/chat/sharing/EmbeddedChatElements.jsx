import { Column } from "../../../shared/ui/Column.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function EnabledPluginsColumn(props) {
  return <Column gap="4" padding="4" fullHeight fill="glass" {...props} />;
}

export function EmbeddedPluginLabel(props) {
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

export function EmbeddedMessages(props) {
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

export function EmbeddedErrorBox(props) {
  return (
    <Stack
      px="4"
      py="2"
      className="bg-red-100 text-red-800"
      rounded="lg"
      mb="2"
      {...props}
    />
  );
}
