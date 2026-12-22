import { WifiIcon } from "../icons/WifiIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../SettingsPanel.jsx";
import { McpSetupPanel } from "../plugins/McpSetupPanel.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { McpServersSetupConnectorButton } from "./McpServersSetupConnectorButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { GraySmallNote } from "../components/common/GraySmallNote.jsx";
export function SettingsMcpSetupButton({ onPluginShortcutClick }) {
  const { savedMCPConnectorDetails } = useMcpConnector();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Column align="start" justify="start" gap="4" fullHeight>
      <GraySmallNote>
        <Trans
          id="cBimSo" /* MCP enables LLMs to access custom tools and services. */
        />
      </GraySmallNote>
      {savedMCPConnectorDetails ? (
        <Stack fullWidth>
          <McpServersSetupConnectorButton
            onSetupConnector={() => setIsOpen(true)}
            onPluginShortcutClick={onPluginShortcutClick}
          />
        </Stack>
      ) : (
        <Stack
          className="grow"
          layout="row"
          align="center"
          justify="start"
          fullWidth
          py="10"
        >
          <ThemedButton
            data-element-id="settings-mcp-setup-button"
            onClick={() => {
              setIsOpen(true);
            }}
          >
            <WifiIcon className="w-4 h-4" />
            <span>
              <Trans id="8jseD1" /* Setup MCP Connector */ />
            </span>
          </ThemedButton>
        </Stack>
      )}
      <AppDialog
        data-element-id="settings-mcp-setup-dialog"
        wide2={true}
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
    </Column>
  );
}
