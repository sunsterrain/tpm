import { Box } from "../../shared/ui/Box.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function StoreAgentCard(props: StackProps) {
  return <Box line="slate" highlight="glass" rounded="xl" bordered group {...props} />;
}

export function StoreAgentCardBody(props: ComponentProps<typeof Row>) {
  return <Row padding="4" justify="start" gap="2" fullWidth {...props} />;
}

export function StoreAgentDescription(props: StackProps) {
  return <Stack weight="normal" textSize="xs" tone="captionGray" lineClamp="2" mt="1" {...props} />;
}
