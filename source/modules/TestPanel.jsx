import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { EmbeddedChatApi as EmbeddedChatApiImport } from "./chat/EmbeddedChat.jsx";
let TestPanelApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  EmbeddedChatApi = EmbeddedChatApiImport;
TestPanelApi = {
  default: function ({}) {
    return <div className={"h-screen overflow-y-auto p-6"}>
        {<div className={"max-w-xl mx-auto h-full"}>{<EmbeddedChatApi.f />}</div>}
      </div>;
  }
};
export { TestPanelApi };
