import { WifiIcon } from "../../shared/icons/WifiIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { McpSetupPanel } from "../plugins/McpSetupPanel.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.tsx";
import { Trans } from "@lingui/react";
import { useState, type MouseEventHandler } from "react";
import { McpServerSettings } from "./McpServerSettings.tsx";

export function McpSettings({
  onPluginShortcutClick,
}: {
  onPluginShortcutClick: MouseEventHandler<HTMLButtonElement>;
}) {
  const { savedMCPConnectorDetails } = useMcpConnector();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex flex-col items-start justify-start gap-4 h-full">
      <div className="text-sm text-gray-500">
        <Trans id="MCP enables LLMs to access custom tools and services." />
      </div>
      {savedMCPConnectorDetails ? (
        <div className="w-full">
          <McpServerSettings
            onSetupConnector={() => setIsOpen(true)}
            onPluginShortcutClick={onPluginShortcutClick}
          />
        </div>
      ) : (
        <div className="grow flex items-center justify-start w-full py-10">
          <ThemedButton
            icon={<WifiIcon className="w-4 h-4" />}
            data-element-id="settings-mcp-setup-button"
            onClick={() => {
              setIsOpen(true);
            }}
          >
            <Trans id="Setup MCP Connector" />
          </ThemedButton>
        </div>
      )}
      <AppDialog
        data-element-id="settings-mcp-setup-dialog"
        size="xl"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
      >
        <McpSetupPanel
          onDoneClick={() => {
            setIsOpen(false);
          }}
        />
      </AppDialog>
    </div>
  );
}
