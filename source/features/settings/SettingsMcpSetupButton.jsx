import { WifiIcon } from "../../shared/icons/WifiIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { McpSetupPanel } from "../plugins/McpSetupPanel.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { McpServersSetupConnectorButton } from "./McpServersSetupConnectorButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { GraySmallNote } from "../../shared/ui/common/GraySmallNote.jsx";
import {
  GraySmallNoteColumn,
  SetupMcpConnectorSection,
} from "./SettingsMcpSetupButtonElements.jsx";

export function SettingsMcpSetupButton({ onPluginShortcutClick }) {
  const { savedMCPConnectorDetails } = useMcpConnector();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <GraySmallNoteColumn>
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
        <SetupMcpConnectorSection>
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
        </SetupMcpConnectorSection>
      )}
      <AppDialog
        data-element-id="settings-mcp-setup-dialog"
        extraWide={true}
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
    </GraySmallNoteColumn>
  );
}
