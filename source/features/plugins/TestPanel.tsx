import { EmbeddedChat } from "../chat/sharing/EmbeddedChat.tsx";

function TestPanel({}: {}) {
  return (
    <div className="h-screen overflow-y-auto p-6">
      <div className="max-w-xl mx-auto h-full">
        <EmbeddedChat />
      </div>
    </div>
  );
}

export const TestPanelApi = {
  default: TestPanel,
};
