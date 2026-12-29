import { EmbeddedChat } from "../chat/sharing/EmbeddedChat.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";

function TestPanel({}: {}) {
  return (
    <Stack h="screen" overflow="yAuto" padding="6">
      <Stack maxWidth="xl" mx="auto" fullHeight>
        <EmbeddedChat />
      </Stack>
    </Stack>
  );
}

export const TestPanelApi = {
  default: TestPanel,
};
