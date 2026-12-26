import { Box } from "../../../shared/ui/Box.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { PrimaryPillButton } from "../ui/PrimaryPillButton.jsx";

/** Shown under the example chat, with a button to start a real one. */
export function ExampleChatNotice({ onNewChatRequested }) {
  return (
    <Stack textAlign="center" my="8">
      <Box as="hr" my="10" />
      <Text as="div" scale="sm" tone="captionGray">
        <Trans id="vBSaD3" /* This is an example chat for demonstration purposes */ />
      </Text>
      <Stack textAlign="center" my="4">
        <PrimaryPillButton
          data-element-id="chat-start-new-chat-button"
          onClick={() => onNewChatRequested()}
          type="submit"
          weight="medium"
        >
          <span>→</span>
          <span>
            <Trans id="vPF04k" /* Start a new chat */ />
          </span>
        </PrimaryPillButton>
      </Stack>
    </Stack>
  );
}
