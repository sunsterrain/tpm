import { Text } from "../components/ui/Text.jsx";

export function PluginListLabel(props) {
  return (
    <Text
      layout="rowStart"
      gap="2"
      minZero
      grow
      className="flex-row"
      {...props}
    />
  );
}

export function PluginListTitle(props) {
  return (
    <Text scale="sm" tone="strong" transition="colors" truncate {...props} />
  );
}

export function PluginDisabledDot(props) {
  return (
    <Text box="2" noShrink rounded="full" className="bg-gray-500" {...props} />
  );
}
