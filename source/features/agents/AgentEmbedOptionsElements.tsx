import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function AgentEmbedOptionsFrame(props: TextProps) {
  return <Anchor tone="accentLight" ms="7" cursor="pointer" underline {...props} />;
}

export function ApiKeyPlaceholderNote(props: StackProps) {
  return <Box textSize="sm" mb="2" ms="7" className="text-gray-600" {...props} />;
}

export function WidgetCodeBox(props: StackProps) {
  return <Box padding="2" overflow="auto" ms="7" nowrap className="bg-gray-200" {...props} />;
}

export function WidgetUrlRow(props: StackProps) {
  return (
    <CenteredRow
      mt="2"
      rounded="xl"
      px="2"
      py="1"
      bordered
      line="medium"
      shadow="sm"
      fitWidth
      extraClassName="ms-7"
      {...props}
    />
  );
}

export function AgentsWidgetApiCopyButton(props: ButtonProps) {
  return (
    <Button weight="semibold" layout="row" gap="1" scale="sm" align="center" w="24" {...props} />
  );
}
