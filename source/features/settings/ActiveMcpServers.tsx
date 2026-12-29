import type { Plugin } from "../../shared/types";
import { Stack } from "../../shared/ui/Stack.tsx";
import {
  NoActiveServersNote,
  McpServersPluginsShortcutButton,
  McpServersItem,
} from "./McpServerSettingsElements.tsx";
import { Trans } from "@lingui/react";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { HammerIcon } from "../../shared/icons/HammerIcon.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import type { MouseEventHandler } from "react";

interface ActiveMcpServersProps {
  isSaving: boolean;
  connectedServers: any[];
  onPluginShortcutClick: MouseEventHandler<HTMLButtonElement>;
  savedMCPConnectorDetails: any;
  url: string;
  allPlugins: Plugin[];
  mcpAsPlugins: Plugin[];
  stopServer: (value: string) => void;
  saveAndStartServers: () => void;
}

export function ActiveMcpServers({
  isSaving,
  connectedServers,
  onPluginShortcutClick,
  savedMCPConnectorDetails,
  url,
  allPlugins,
  mcpAsPlugins,
  stopServer,
  saveAndStartServers,
}: ActiveMcpServersProps) {
  return (
    <Stack
      fullWidth
      position="relative"
      fullHeight
      clickThrough={isSaving}
      opacity={isSaving ? "half" : undefined}
    >
      <Stack space="2">
        {connectedServers.length === 0 ? (
          <NoActiveServersNote>
            <Trans id="lVU8r2" /* No MCP active servers. Click Edit Servers to add one. */ />
          </NoActiveServersNote>
        ) : (
          <SplitRow gap="2" wrapItems>
            <Row justify="start" gap="2">
              <div>
                <Trans id="YRCl6R" /* Active MCP servers will show up in */ />
              </div>
              <McpServersPluginsShortcutButton
                data-element-id="mcp-servers-plugins-shortcut-button"
                onClick={onPluginShortcutClick}
              >
                <ModularGridIcon tone="blue-500" />{" "}
                <Text weight="medium" scale="sm">
                  <Trans id="ohUJJM" /* Plugins */ />
                </Text>
              </McpServersPluginsShortcutButton>
            </Row>
            {savedMCPConnectorDetails?.url ? (
              <Text as="div" scale="xs" tone="captionGray">
                <Trans
                  id="_NmTN4"
                  /* Server: {connectorURL} */ values={{
                    connectorURL: url,
                  }}
                />
              </Text>
            ) : null}
          </SplitRow>
        )}
        {connectedServers.map((item) => {
          const matchingPlugin = allPlugins.find((plugin) => plugin.uuid === item.id);
          return (
            <McpServersItem
              data-element-id="mcp-servers-item"
              data-element-key={item.id}
              key={item.id}
            >
              <Row justify="start" gap="2">
                <HammerIcon size="5" />
                {matchingPlugin ? <span>{matchingPlugin.title}</span> : <span>{item.id}</span>}
                <span>
                  (
                  <Trans
                    id="Q8HU50"
                    /* {0} tools */ values={{
                      0: item.tools?.length || 0,
                    }}
                  />
                  )
                </span>
              </Row>
              {mcpAsPlugins.find(
                (mcpAsPlugin) => mcpAsPlugin.mcpDetails?.staticServerID === item.id,
              ) ? null : (
                <ConfirmationButton
                  data-element-id="mcp-servers-stop-button"
                  disabled={isSaving}
                  weight="medium"
                  tone="error"
                  underlineOnHover
                  onConfirmed={async () => {
                    await stopServer(item.id);
                    await saveAndStartServers();
                  }}
                >
                  <Trans id="e2tFG2" /* Stop Server */ />
                </ConfirmationButton>
              )}
            </McpServersItem>
          );
        })}
      </Stack>
    </Stack>
  );
}
