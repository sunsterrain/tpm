import { Stack } from "../components/ui/Stack.jsx";

export function TypingMindAiGatewayEnabledCliSection(props) {
  return (
    <Stack
      my="4"
      weight="semibold"
      textSize="sm"
      tone="successLight"
      {...props}
    />
  );
}

export function CorsErrorPanel(props) {
  return (
    <Stack
      my="4"
      tone="error"
      weight="medium"
      textSize="sm"
      extraClassName="bg-red-50 border-red-200"
      bordered
      padding="4"
      rounded="xl"
      textAlign="start"
      space="2"
      mx="4"
      {...props}
    />
  );
}
