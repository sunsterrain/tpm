import { EmbeddedChat } from "./chat/EmbeddedChat.jsx";
import { Stack } from "./components/ui/Stack.jsx";
function TestPanel({}) {
  return (
    <Stack className="h-screen" overflow="yAuto" padding="6">
      <Stack maxWidth="xl" mx="auto" fullHeight>
        <EmbeddedChat />
      </Stack>
    </Stack>
  );
}
const TestPanelApi = {
  default: TestPanel,
};
export { TestPanelApi };
