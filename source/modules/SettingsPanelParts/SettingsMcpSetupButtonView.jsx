import { WifiIcon } from "../icons/WifiIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../SettingsPanel.jsx";
import { McpSetupPanel } from "../plugins/McpSetupPanel.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
import { McpServersSetupConnectorButtonView } from "./McpServersSetupConnectorButtonView.jsx";
export function SettingsMcpSetupButtonView({ onPluginShortcutClick }) {
  let { savedMCPConnectorDetails } = useMcpConnector(),
    [l, i] = React.useState(false);
  return (
    <div className="h-full flex items-start justify-start flex-col gap-4">
      <div className="text-gray-500 text-sm">
        <Trans id="cBimSo" />
      </div>
      {savedMCPConnectorDetails ? (
        <div className="w-full">
          <McpServersSetupConnectorButtonView
            onSetupConnector={() => i(true)}
            onPluginShortcutClick={onPluginShortcutClick}
          />
        </div>
      ) : (
        <div className="grow flex items-center justify-start w-full py-10">
          <ThemedButton
            data-element-id="settings-mcp-setup-button"
            onClick={() => {
              i(true);
            }}
          >
            <WifiIcon className="w-4 h-4" />
            <span>
              <Trans id="8jseD1" />
            </span>
          </ThemedButton>
        </div>
      )}
      <AppDialog
        data-element-id="settings-mcp-setup-dialog"
        wide2={true}
        open={l}
        setOpen={i}
        showCloseButton={false}
      >
        <McpSetupPanel
          onDoneClick={() => {
            i(false);
          }}
        />
      </AppDialog>
    </div>
  );
}
