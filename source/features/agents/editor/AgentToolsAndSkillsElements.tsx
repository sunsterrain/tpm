import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function UnavailableCard(props: StackProps) {
  return <Box caps textSize="xs" weight="semibold" tone="error" {...props} />;
}

export function AssignedPluginCount(props: TextProps) {
  return <Text weight="medium" ms="1" className="normal-case tracking-normal" {...props} />;
}

export function AgentsEditorUnavailablePluginRemoveButton(props: ButtonProps) {
  return <Button weight="semibold" scale="sm" tone="red" underlineOnHover {...props} />;
}

export function NoAgentPluginsRow(props: StackProps) {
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
