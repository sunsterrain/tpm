import { Box } from "../../shared/ui/Box.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Preformatted } from "../../shared/ui/Preformatted.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function WorkspaceErrorPanel(props: StackProps) {
  return (
    <Box
      textAlign="center"
      weight="semibold"
      tone="captionGray"
      className="tracking-wide"
      {...props}
    />
  );
}

export function WorkspaceErrorAdvice(props: TextProps) {
  return <Text layout="inlineFlex" justify="center" alignItems="center" gap="2" {...props} />;
}

export function WorkspaceErrorDetails(props: ComponentProps<typeof Row>) {
  return (
    <Row
      textSize="xs"
      weight="semibold"
      className="tracking-wide"
      justify="start"
      gap="2"
      {...props}
    />
  );
}

export function AuthErrorDetails(props: TextProps) {
  return (
    <Preformatted
      scale="xs"
      mono
      scroll="auto"
      maxHeight="200"
      className="bg-gray-200 p-2"
      {...props}
    />
  );
}

export function TemporaryErrorSection(props: StackProps) {
  return <Stack padding="4" textAlign="center" maxWidth="lg" mx="auto" space="2" {...props} />;
}

export function UnableToCloneConversationSection(props: StackProps) {
  return <Stack textSize="xl" weight="semibold" mb="4" textAlign="center" {...props} />;
}

export function CloningConversationCenteredActions(props: StackProps) {
  return <CenteredActions textSize="xl" weight="semibold" mb="4" gap="4" {...props} />;
}

export function WorkspaceMessageColumn(props: StackProps) {
  return <Column align="stretch" justify="center" fullWidth responsiveRow {...props} />;
}
