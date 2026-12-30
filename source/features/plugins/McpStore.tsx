import { StoreSelectionBar } from "./ui/StoreSelectionBar.tsx";
import { McpStoreItem } from "./McpStoreItem.tsx";
import { StoreSearchInput, SelectMultipleButton } from "./StoreToolbar.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { McpStoreDetail } from "./McpStoreDetail.tsx";
import { AddToStoreCardButton, StoreSectionHeader } from "./PluginStoreElements.tsx";
import { getPluginIconUrl } from "./pluginsHelpers.ts";
import McpIntegrationCatalog from "./catalog/McpIntegrationCatalog.ts";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useState, type MouseEventHandler } from "react";
import { McpConnectionForm } from "./McpConnectionForm.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { EmptyStateText } from "./ui/EmptyStateText.tsx";

import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";

import { StoreTitleRow } from "./ui/StoreTitleRow.tsx";
import type { McpStoreServer, Plugin } from "../../shared/types";

interface McpStoreProps {
  onAddConnections: (
    event:
      | {
          url: string;
          name: string;
          description: string | null | undefined;
          iconURL: string;
          createdAt: Date;
        }[]
      | any[][],
    addOptions?: { openSettings: boolean },
  ) => void;
  oauthCallbackURL: string;
  hideTitle?: boolean;
  hideAddButton?: boolean;
  headerLeading?: boolean;
  embedded?: boolean;
  searchQuery?: string;
  onDetailChange?: (value: boolean) => void;
  onAddNew?: MouseEventHandler<HTMLButtonElement>;
  locked?: boolean;
}

export function McpStore({
  onAddConnections,
  oauthCallbackURL,
  hideTitle = false,
  hideAddButton = false,
  headerLeading,
  embedded = false,
  searchQuery,
  onDetailChange,
  onAddNew,
  locked = false,
}: McpStoreProps) {
  const { _: translate } = useLingui();
  const [inputText, setInputText] = useState("");
  const searchKeyword = searchQuery ?? inputText;
  const [selectedServer, setSelectedServer] = useState<McpStoreServer | null>(null);
  const [isAddingConnection, setIsAddingConnection] = useState(false);
  const [showAllTools, setShowAllTools] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSelectingMultiple, setIsSelectingMultiple] = useState(false);
  const [selectedTools, setSelectedTools] = useState<any>([]);
  const [isCreatingConnection, setIsCreatingConnection] = useState(false);
  const filteredServers = useMemo(
    () =>
      McpIntegrationCatalog.filter((item) => {
        if (searchKeyword === "") return true;
        const lowerCased = searchKeyword.toLowerCase();
        return (
          (item.name || "").toLowerCase().includes(lowerCased) ||
          (item.oneLiner || "").toLowerCase().includes(lowerCased) ||
          (item.description || "").toLowerCase().includes(lowerCased)
        );
      }),
    [searchKeyword],
  );
  useEffect(() => {
    setShowAllTools(false);
    setIsExpanded(false);
  }, [selectedServer]);
  const handleAddConnections = async (
    servers: McpStoreServer[] | Record<string, any>[],
    addOptions?: { openSettings: boolean },
  ) => {
    setIsAddingConnection(true);
    try {
      await onAddConnections(
        servers.map((server) => ({
          url: server.url,
          name: server.name,
          description: server.description || undefined,
          iconURL: getPluginIconUrl(server) || undefined,
          createdAt: new Date(),
        })),
        addOptions,
      );
    } catch (error: any) {
      console.error("Error creating MCP connection:", error);
      toast.error(error.message || translate("Failed to create MCP connection"));
    }
    setIsAddingConnection(false);
  };
  const addServer = (server: Plugin) =>
    handleAddConnections([server], {
      openSettings: true,
    });
  const visibleServerURLs = filteredServers.map((server) => server.url);
  const areAllVisibleSelected =
    visibleServerURLs.length > 0 && visibleServerURLs.every((item) => selectedTools.includes(item));
  if (isCreatingConnection)
    return (
      <div className="flex flex-col h-full min-h-0">
        <StoreSectionHeader leading={headerLeading} />
        <StoreTitleRow>
          <LinkButton
            data-element-id="mcps-store-new-breadcrumb-button"
            onClick={() => {
              setIsCreatingConnection(false);
            }}
            variant="linkMuted"
          >
            <Trans id="MCPs" />
          </LinkButton>
          <span className="text-slate-600 dark:text-slate-400">/</span>
          <p className="text-slate-900 dark:text-white font-semibold">
            <Trans id="Add URL" />
          </p>
        </StoreTitleRow>
        <ScrollingPane className="overflow-x-hidden">
          <McpConnectionForm
            callbackURL={oauthCallbackURL}
            onClose={() => setIsCreatingConnection(false)}
            onSubmit={async (event) => {
              await onAddConnections([event], {
                openSettings: true,
              });
              setIsCreatingConnection(false);
            }}
          />
        </ScrollingPane>
      </div>
    );
  if (selectedServer) {
    const { name } = selectedServer;
    const toolCount = selectedServer.toolNames?.length || 0;
    return (
      <McpStoreDetail
        headerLeading={headerLeading}
        setSelectedServer={setSelectedServer}
        onDetailChange={onDetailChange}
        setShowAllTools={setShowAllTools}
        selectedServer={selectedServer}
        handleAddConnections={addServer}
        isAddingConnection={isAddingConnection}
        setIsExpanded={setIsExpanded}
        isExpanded={isExpanded}
        name={name}
        oauthCallbackURL={oauthCallbackURL}
        translate={translate}
        toolCount={toolCount}
        showAllTools={showAllTools}
      />
    );
  }
  const selectedToolCount = selectedTools.length;
  const stopSelecting = () => {
    setSelectedTools([]);
    setIsSelectingMultiple(false);
  };
  const toggleAllVisible = () => {
    setSelectedTools((previousURLs: any) => {
      const otherURLs = previousURLs.filter((url: any) => !visibleServerURLs.includes(url));
      return areAllVisibleSelected ? otherURLs : [...otherURLs, ...visibleServerURLs];
    });
  };
  return (
    <div className={`flex flex-col ${!embedded ? "h-full" : ""} ${!embedded ? "min-h-0" : ""}`}>
      <StoreSectionHeader
        hidden={embedded}
        title={hideTitle ? null : <Trans id="MCPs" />}
        leading={headerLeading}
      >
        <StoreSearchInput
          elementId="mcps-store-search-input"
          searchText={searchKeyword}
          onSearchTextChange={setInputText}
          hideTitle={hideTitle}
        />
        <SelectMultipleButton
          elementId="mcps-store-select-multiple-button"
          onClick={() => setIsSelectingMultiple(true)}
        />

        {hideAddButton ? null : (
          <ThemedButton
            icon={<SmallPlusIcon />}
            data-element-id="mcps-store-add-button"
            onClick={() => setIsCreatingConnection(true)}
            className="w-full whitespace-nowrap sm:w-fit max-w-sm"
          >
            <Trans id="Add MCP" />
          </ThemedButton>
        )}
      </StoreSectionHeader>
      <div className="flex flex-col flex-1 overflow-y-auto min-h-0 custom-scrollbar gap-4">
        {isSelectingMultiple ? (
          <StoreSelectionBar
            elementIds={{
              selectAll: "mcps-store-select-all-checkbox",
              install: "mcps-store-install-selected-button",
              cancel: "mcps-store-cancel-select-button",
            }}
            areAllSelected={areAllVisibleSelected}
            onToggleAll={toggleAllVisible}
            installLabel={
              <span>
                <Trans
                  id="Install ({selectedCount})"
                  values={{ selectedCount: selectedToolCount }}
                />
              </span>
            }
            canInstall={selectedTools.length > 0}
            onInstall={() => {
              handleAddConnections(
                McpIntegrationCatalog.filter((item) => selectedTools.includes(item.url)),
              );
              stopSelecting();
            }}
            onCancel={stopSelecting}
          />
        ) : null}
        <div className="@container overflow-auto">
          {searchKeyword && filteredServers.length === 0 ? (
            <EmptyStateText>
              <Trans
                id={'No MCPs found for "{searchKeyword}"'}
                values={{
                  searchKeyword,
                }}
              />
            </EmptyStateText>
          ) : null}
          <div className="grid grid-cols-1 @[750px]:grid-cols-2 @[1000px]:grid-cols-3 @[1500px]:grid-cols-4 gap-4">
            {filteredServers.map((server) => (
              <McpStoreItem
                key={server.url}
                server={server}
                setSelectedServer={setSelectedServer}
                onDetailChange={onDetailChange}
                isSelectingMultiple={isSelectingMultiple}
                selectedTools={selectedTools}
                setSelectedTools={setSelectedTools}
                addServer={addServer}
                isDisabled={isAddingConnection}
              />
            ))}
            {onAddNew && !isSelectingMultiple ? (
              <AddToStoreCardButton
                data-element-id="mcps-store-add-card-button"
                onClick={onAddNew}
                disabled={locked || isAddingConnection}
              >
                <Trans id="Connect new MCP server" />
              </AddToStoreCardButton>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
