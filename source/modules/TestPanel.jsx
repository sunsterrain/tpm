import "react/jsx-runtime";
import { EmbeddedChat } from "./chat/EmbeddedChat.jsx";
let TestPanelApi;
function TestPanel({}) {
  return (
    <div className="h-screen overflow-y-auto p-6">
      <div className="max-w-xl mx-auto h-full">
        <EmbeddedChat />
      </div>
    </div>
  );
}
TestPanelApi = {
  default: TestPanel,
};
export { TestPanelApi };
