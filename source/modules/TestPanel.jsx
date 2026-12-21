import "react/jsx-runtime";
import { EmbeddedChat_f } from "./chat/EmbeddedChat.jsx";
let TestPanelApi;
function TestPanel({}) {
  return <div className={"h-screen overflow-y-auto p-6"}>
        {<div className={"max-w-xl mx-auto h-full"}>{<EmbeddedChat_f />}</div>}
      </div>;
}
TestPanelApi = {
  default: TestPanel
};
export { TestPanelApi };
