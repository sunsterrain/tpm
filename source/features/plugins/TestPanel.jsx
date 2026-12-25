import { EmbeddedChat } from "../chat/sharing/EmbeddedChat.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

function TestPanel({}) {
  return (
    <Stack className="h-screen" overflow="yAuto" padding="6">
      <Stack maxWidth="xl" mx="auto" fullHeight>
        <EmbeddedChat />
      </Stack>
    </Stack>
  );
}

export const TestPanelApi = {
  default: TestPanel,
};
