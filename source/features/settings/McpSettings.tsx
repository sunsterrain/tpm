import { Text } from "../../shared/ui/Text.tsx";
import { WifiIcon } from "../../shared/icons/WifiIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { McpSetupPanel } from "../plugins/McpSetupPanel.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useMcpConnector } from "../plugins/McpConnectorProvider.tsx";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { McpServerSettings } from "./McpServerSettings.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { MouseEventHandler } from "react";

function GraySmallNoteColumn(props: StackProps) {
  return <Column align="start" justify="start" gap="4" fullHeight {...props} />;
}

function SetupMcpConnectorSection(props: StackProps) {
  return (
    <Stack growToFill layout="row" align="center" justify="start" fullWidth py="10" {...props} />
  );
}

export function McpSettings({
  onPluginShortcutClick,
}: {
  onPluginShortcutClick: MouseEventHandler<HTMLButtonElement>;
}) {
  const { savedMCPConnectorDetails } = useMcpConnector();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <GraySmallNoteColumn>
      <Text as="div" scale="sm" tone="captionGray">
        <Trans id="cBimSo" /* MCP enables LLMs to access custom tools and services. */ />
      </Text>
      {savedMCPConnectorDetails ? (
        <Stack fullWidth>
          <McpServerSettings
            onSetupConnector={() => setIsOpen(true)}
            onPluginShortcutClick={onPluginShortcutClick}
          />
        </Stack>
      ) : (
        <SetupMcpConnectorSection>
          <ThemedButton
            icon={<WifiIcon size="4" />}
            data-element-id="settings-mcp-setup-button"
            onClick={() => {
              setIsOpen(true);
            }}
          >
            <Trans id="8jseD1" /* Setup MCP Connector */ />
          </ThemedButton>
        </SetupMcpConnectorSection>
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
    </GraySmallNoteColumn>
  );
}
