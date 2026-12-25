import { Box } from "../../shared/ui/Box.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function StoreAgentCard(props) {
  return (
    <Box
      line="slate"
      highlight="glass"
      rounded="xl"
      bordered
      group
      {...props}
    />
  );
}

export function StoreAgentCardBody(props) {
  return <Row padding="4" justify="start" gap="2" fullWidth {...props} />;
}

export function StoreAgentDescription(props) {
  return (
    <Stack
      weight="normal"
      textSize="xs"
      tone="captionGray"
      lineClamp="2"
      mt="1"
      {...props}
    />
  );
}
