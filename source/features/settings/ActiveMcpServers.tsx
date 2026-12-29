import type { ComponentProps, MouseEventHandler } from "react";

import { IconButton } from "../../shared/ui/IconButton.tsx";
import type { Plugin } from "../../shared/types";

import { Trans } from "@lingui/react";

import { ModularGridIcon } from "../../shared/icons/ModularGridIcon.tsx";

import { HammerIcon } from "../../shared/icons/HammerIcon.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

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
    <div
      className={`w-full relative h-full ${isSaving ? "pointer-events-none" : ""} ${isSaving ? "opacity-50" : ""}`}
    >
      <div className="space-y-2">
        {connectedServers.length === 0 ? (
          <NoActiveServersNote>
            <Trans id="No MCP active servers. Click Edit Servers to add one." />
          </NoActiveServersNote>
        ) : (
          <div className="flex justify-between items-center gap-2 flex-wrap">
            <div className="flex items-center justify-start gap-2">
              <div>
                <Trans id="Active MCP servers will show up in" />
              </div>
              <IconButton
                className="inline-flex items-center justify-start gap-2 rounded-xl hover:bg-slate-200 dark:hover:bg-white/10 active:bg-slate-300 dark:active:bg-white/20"
                data-element-id="mcp-servers-plugins-shortcut-button"
                onClick={onPluginShortcutClick}
              >
                <ModularGridIcon className="text-blue-500" />{" "}
                <span className="font-medium text-sm">
                  <Trans id="Plugins" />
                </span>
              </IconButton>
            </div>
            {savedMCPConnectorDetails?.url ? (
              <div className="text-xs text-gray-500">
                <Trans
                  id="Server: {connectorURL}"
                  values={{
                    connectorURL: url,
                  }}
                />
              </div>
            ) : null}
          </div>
        )}
        {connectedServers.map((item) => {
          const matchingPlugin = allPlugins.find((plugin) => plugin.uuid === item.id);
          return (
            <McpServersItem
              data-element-id="mcp-servers-item"
              data-element-key={item.id}
              key={item.id}
            >
              <div className="flex items-center justify-start gap-2">
                <HammerIcon className="w-5 h-5" />
                {matchingPlugin ? <span>{matchingPlugin.title}</span> : <span>{item.id}</span>}
                <span>
                  (
                  <Trans
                    id="{0, plural, one {# tool} other {# tools}}"
                    values={{
                      0: item.tools?.length || 0,
                    }}
                  />
                  )
                </span>
              </div>
              {mcpAsPlugins.find(
                (mcpAsPlugin) => mcpAsPlugin.mcpDetails?.staticServerID === item.id,
              ) ? null : (
                <ConfirmationButton
                  data-element-id="mcp-servers-stop-button"
                  disabled={isSaving}
                  className="font-medium text-red-500 hover:underline"
                  onConfirmed={async () => {
                    await stopServer(item.id);
                    await saveAndStartServers();
                  }}
                >
                  <Trans id="Stop Server" />
                </ConfirmationButton>
              )}
            </McpServersItem>
          );
        })}
      </div>
    </div>
  );
}

function NoActiveServersNote(props: ComponentProps<"div">) {
  return (
    <div
      className="w-full p-4 rounded-lg text-sm text-center text-slate-500 border-dashed border-2 border-slate-300 dark:bg-white/10 dark:border-slate-600"
      {...props}
    />
  );
}

function McpServersItem(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-900 dark:text-white bg-slate-100 dark:bg-white/10 flex items-center justify-between gap-2 p-4 rounded-lg border border-slate-300"
      {...props}
    />
  );
}
