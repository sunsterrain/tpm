import { WifiIcon } from "../icons/WifiIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../SettingsPanel.jsx";
import { McpSetupPanel } from "../plugins/McpSetupPanel.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
import { McpServersSetupConnectorButtonView } from "./McpServersSetupConnectorButtonView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { GraySmallNote } from "../components/common/GraySmallNote.jsx";
export function SettingsMcpSetupButtonView({ onPluginShortcutClick }) {
  let { savedMCPConnectorDetails } = useMcpConnector(),
    [isOpen, setIsOpen] = React.useState(false);
  return (
    <Stack
      fullHeight
      layout="row"
      align="start"
      justify="start"
      className="flex-col"
      gap="4"
    >
      <GraySmallNote>
        <Trans id="cBimSo" />
      </GraySmallNote>
      {savedMCPConnectorDetails ? (
        <Stack fullWidth>
          <McpServersSetupConnectorButtonView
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
              <Trans id="8jseD1" />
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
    </Stack>
  );
}
