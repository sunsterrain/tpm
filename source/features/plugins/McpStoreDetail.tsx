import { Button } from "../../shared/ui/Button.tsx";
import type { Plugin, Translate } from "../../shared/types";

import { McpStoreDetailContent } from "./McpStoreDetailContent.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { getPluginIconUrl } from "./pluginsHelpers.ts";
import { Trans } from "@lingui/react";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";
import { SmallLoadingSpinner } from "./ui/SmallLoadingSpinner.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";
import { StoreTitleRow } from "./ui/StoreTitleRow.tsx";

import type { Dispatch, SetStateAction } from "react";

interface McpStoreDetailProps {
  headerLeading: boolean | undefined;
  setSelectedServer: (value: null) => void;
  onDetailChange?: (value: boolean) => void;
  setShowAllTools: Dispatch<SetStateAction<boolean>>;
  selectedServer: any;
  handleAddConnections: (server: Plugin) => Promise<void>;
  isAddingConnection: boolean;
  setIsExpanded: Dispatch<SetStateAction<boolean>>;
  isExpanded: boolean;
  name: string;
  oauthCallbackURL: string;
  translate: Translate;
  toolCount: number;
  showAllTools: boolean;
}

export function McpStoreDetail({
  headerLeading,
  setSelectedServer,
  onDetailChange,
  setShowAllTools,
  selectedServer,
  handleAddConnections,
  isAddingConnection,
  setIsExpanded,
  isExpanded,
  name,
  oauthCallbackURL,
  translate,
  toolCount,
  showAllTools,
}: McpStoreDetailProps) {
  return (
    <div className="flex flex-col h-full min-h-0">
      <StoreTitleRow className={headerLeading ? "pt-4" : ""}>
        <LinkButton
          data-element-id="mcps-store-detail-breadcrumb-button"
          onClick={() => {
            setSelectedServer(null);
            onDetailChange?.(false);
            setShowAllTools(false);
          }}
          variant="linkMuted"
        >
          <Trans id="MCPs" />
        </LinkButton>
        <span className="text-slate-600 dark:text-slate-400">/</span>
        <p className="text-slate-900 dark:text-white font-semibold">{selectedServer.name}</p>
      </StoreTitleRow>
      <ScrollingPane className="mb-8">
        <div className="flex justify-between items-start gap-4 mb-6 flex-wrap">
          <div className="flex items-start gap-3 flex-1">
            {getPluginIconUrl(selectedServer) ? (
              <img
                className="w-12 h-12 rounded-lg object-contain flex-shrink-0"
                src={getPluginIconUrl(selectedServer)}
                alt={selectedServer.name}
                onError={(event: any) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-1">{selectedServer.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">{selectedServer.oneLiner}</p>
            </div>
          </div>
          <ThemedButton
            data-element-id="mcps-store-detail-install-button"
            onClick={() => handleAddConnections(selectedServer)}
            disabled={isAddingConnection}
            theme="slate"
            className="flex-shrink-0"
          >
            {isAddingConnection ? <SmallLoadingSpinner /> : <SmallPlusIcon />}
            <Trans id="Install" />
          </ThemedButton>
        </div>
        <hr className="my-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm">
          <McpStoreDetailContent
            selectedServer={selectedServer}
            setIsExpanded={setIsExpanded}
            isExpanded={isExpanded}
            name={name}
            oauthCallbackURL={oauthCallbackURL}
            translate={translate}
          />
          <div className="space-y-4">
            {selectedServer.url ? (
              <div>
                <h4 className="font-semibold mb-1">
                  <Trans id="Connector URL" />
                </h4>
                <div className="text-gray-700 dark:text-gray-300">
                  <a
                    data-element-id="mcps-store-detail-url-link"
                    href={selectedServer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-blue-500 break-all"
                  >
                    {selectedServer.url}
                  </a>
                </div>
              </div>
            ) : null}
            {selectedServer.toolNames && selectedServer.toolNames.length > 0 ? (
              <div>
                <h4 className="font-semibold mb-2">
                  <Trans
                    id="Available Tools ({toolCount})"
                    values={{
                      toolCount,
                    }}
                  />
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(showAllTools
                    ? selectedServer.toolNames
                    : selectedServer.toolNames.slice(0, 20)
                  ).map((toolName: any) => (
                    <span
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-sm"
                      key={toolName}
                    >
                      {toolName}
                    </span>
                  ))}
                  {selectedServer.toolNames.length > 20 && !showAllTools && (
                    <Button
                      className="px-2 py-1 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 text-sm cursor-pointer hover:underline"
                      data-element-id="mcps-store-detail-show-all-tools-button"
                      onClick={() => setShowAllTools(true)}
                    >
                      <Trans
                        id="+{hiddenToolCount} more"
                        values={{
                          hiddenToolCount: toolCount - 20,
                        }}
                      />
                    </Button>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </ScrollingPane>
    </div>
  );
}
