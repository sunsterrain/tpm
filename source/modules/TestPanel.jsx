import "react/jsx-runtime";
import { EmbeddedChat } from "./chat/EmbeddedChat.jsx";
import { Stack } from "./components/ui/Stack.jsx";
let TestPanelApi;
function TestPanel({}) {
  return (
    <Stack className="h-screen" overflow="yAuto" padding="6">
      <Stack className="max-w-xl" mx="auto" fullHeight>
        <EmbeddedChat />
      </Stack>
    </Stack>
  );
}
TestPanelApi = {
  default: TestPanel,
};
export { TestPanelApi };
