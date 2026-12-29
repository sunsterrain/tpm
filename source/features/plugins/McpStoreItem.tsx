import type { Plugin, McpStoreServer } from "../../shared/types";

import type { ComponentProps } from "react";

import { getPluginIconUrl } from "./pluginsHelpers.ts";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { StoreInstallButton } from "./ui/StoreInstallButton.tsx";
import { Trans } from "@lingui/react";

function McpsStoreItem(props: ComponentProps<"div">) {
  return (
    <div
      className="flex justify-between items-center w-full p-4 gap-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 group cursor-pointer"
      {...props}
    />
  );
}

interface McpStoreItemProps {
  server: any;
  setSelectedServer: (server: McpStoreServer) => void;
  onDetailChange?: (value: boolean) => void;
  isSelectingMultiple: boolean;
  selectedTools: any[];
  setSelectedTools: (value: (previousItems: any[]) => any[]) => void;
  addServer: (server: Plugin) => Promise<void>;
  isDisabled: boolean;
}

export function McpStoreItem({
  server,
  setSelectedServer,
  onDetailChange,
  isSelectingMultiple,
  selectedTools,
  setSelectedTools,
  addServer,
  isDisabled,
}: McpStoreItemProps) {
  return (
    <McpsStoreItem
      data-element-id="mcps-store-item"
      data-element-key={server.url}
      onClick={() => {
        setSelectedServer(server);
        onDetailChange?.(true);
      }}
      key={server.url}
    >
      <div className="flex justify-between items-center overflow-hidden gap-4">
        <div className="flex items-center justify-start gap-4 w-full">
          <div className="flex-shrink-0">
            {getPluginIconUrl(server) ? (
              <img
                src={getPluginIconUrl(server)}
                alt={server.name}
                className="h-10 w-10 rounded-lg object-contain"
                onError={(event: any) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
          </div>
          <div className="w-full space-y-1">
            <h3 className="font-semibold text-sm line-clamp-2">{server.name}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
              {server.oneLiner}
            </p>
          </div>
        </div>
      </div>
      {isSelectingMultiple ? (
        <div
          data-element-id="mcps-store-item-select-panel"
          onClick={(event) => event.stopPropagation()}
        >
          <LabeledCheckbox
            data-element-id="mcps-store-item-checkbox"
            checked={selectedTools.includes(server.url)}
            onChange={() => {
              const url = server.url;
              setSelectedTools((previousItems) =>
                previousItems.includes(url)
                  ? previousItems.filter((previousItem) => previousItem !== url)
                  : [...previousItems, url],
              );
            }}
          />
        </div>
      ) : (
        <div>
          <StoreInstallButton
            data-element-id="mcps-store-item-install-button"
            onClick={(event) => {
              event.stopPropagation();
              addServer(server);
            }}
            disabled={isDisabled}
            className="whitespace-nowrap"
          >
            <Trans id="Install" />
          </StoreInstallButton>
        </div>
      )}
    </McpsStoreItem>
  );
}
