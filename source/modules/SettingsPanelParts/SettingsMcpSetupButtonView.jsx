import { WifiIcon } from "../icons/WifiIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { McpConnectorProviderApi, LinguiReact, ThemedButtonApi, WifiIconApi, DialogApi, McpSetupPanelApi } from "../SettingsPanel.jsx";
import * as React from "react";
import { McpServersSetupConnectorButtonView } from "./McpServersSetupConnectorButtonView.jsx";
export function SettingsMcpSetupButtonView({
  onPluginShortcutClick
}) {
  let {
      savedMCPConnectorDetails
    } = (0, McpConnectorProviderApi.x)(),
    [l, i] = (0, React.useState)(false);
  return <div className={"h-full flex items-start justify-start flex-col gap-4"}>
      {[<div className={"text-gray-500 text-sm"}>{<LinguiReact.O id={"cBimSo"} />}</div>, savedMCPConnectorDetails ? <div className={"w-full"}>
            {<McpServersSetupConnectorButtonView onSetupConnector={() => i(true)} onPluginShortcutClick={onPluginShortcutClick} />}
          </div> : <div className={"grow flex items-center justify-start w-full py-10"}>
            {<ThemedButton data-element-id={"settings-mcp-setup-button"} onClick={() => {
        i(true);
      }}>
                {[<WifiIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"8jseD1"} />}</span>]}
              </ThemedButton>}
          </div>, <DialogApi.f data-element-id={"settings-mcp-setup-dialog"} wide2={true} open={l} setOpen={i} showCloseButton={false}>
          {<McpSetupPanelApi.f onDoneClick={() => {
        i(false);
      }} />}
        </DialogApi.f>]}
    </div>;
}
