import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";

export function UnavailableCard(props) {
  return <Box caps textSize="xs" weight="semibold" tone="error" {...props} />;
}

export function AssignedPluginCount(props) {
  return (
    <Text
      weight="medium"
      ms="1"
      className="normal-case tracking-normal"
      {...props}
    />
  );
}

export function AgentsEditorUnavailablePluginRemoveButton(props) {
  return (
    <Button
      weight="semibold"
      scale="sm"
      tone="red"
      underlineOnHover
      {...props}
    />
  );
}

export function YouHaventInstalledAnyPluginsRow(props) {
  return (
    <WrappingRow
      textSize="sm"
      align="center"
      justify="center"
      gap="1.5"
      mx="auto"
      textAlign="center"
      bordered
      dashed
      className="dark:border-zinc-700"
      padding="3"
      rounded="md"
      extraClassName="text-gray-500"
      {...props}
    />
  );
}
