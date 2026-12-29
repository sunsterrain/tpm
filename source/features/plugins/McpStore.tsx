import { McpStoreBulkActions } from "./McpStoreBulkActions.tsx";
import { McpStoreItem } from "./McpStoreItem.tsx";
import { StoreSearchInput, SelectMultipleButton } from "./StoreToolbar.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { McpStoreDetail } from "./McpStoreDetail.tsx";
import { AddToStoreCardButton, StoreSectionHeader } from "./PluginStoreElements.tsx";
import { getPluginIconUrl } from "./pluginsHelpers.ts";
import McpIntegrationCatalog from "./catalog/McpIntegrationCatalog.ts";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useState } from "react";
import { McpConnectionForm } from "./McpConnectionForm.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { Column } from "../../shared/ui/Column.tsx";

import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { EmptyStateText } from "./ui/EmptyStateText.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { ScrollingListColumn } from "./ui/ScrollingListColumn.tsx";
import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";

import { StoreTitleRow } from "./ui/StoreTitleRow.tsx";
import type { McpStoreServer, Plugin } from "../../shared/types";
import type { MouseEventHandler } from "react";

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
    addOptions: { openSettings: boolean } | undefined,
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
    addOptions: { openSettings: boolean } | undefined,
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
      toast.error(
        error.message ||
          translate({
            id: "G1kxnu" /* Failed to create MCP connection */,
          }),
      );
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
      <Column fullHeight minHeightZero>
        <StoreSectionHeader leading={headerLeading} />
        <StoreTitleRow>
          <LinkButton
            data-element-id="mcps-store-new-breadcrumb-button"
            onClick={() => {
              setIsCreatingConnection(false);
            }}
            variant="linkMuted"
          >
            <Trans id="-45XiS" /* MCPs */ />
          </LinkButton>
          <Text tone="body">/</Text>
          <Paragraph tone="strong" weight="semibold">
            <Trans id="dn-x7E" /* Add URL */ />
          </Paragraph>
        </StoreTitleRow>
        <ScrollingPane overflowX="hidden">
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
      </Column>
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
  return (
    <Column fullHeight={!embedded} minHeightZero={!embedded}>
      <StoreSectionHeader
        hidden={embedded}
        title={hideTitle ? null : <Trans id="-45XiS" /* MCPs */ />}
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
            fullWidth
            nowrap
            className="sm:w-fit max-w-sm"
          >
            <Trans id="wIoM8K" /* Add MCP */ />
          </ThemedButton>
        )}
      </StoreSectionHeader>
      <ScrollingListColumn>
        {isSelectingMultiple ? (
          <McpStoreBulkActions
            isChecked={areAllVisibleSelected}
            setSelectedTools={setSelectedTools}
            visibleServerURLs={visibleServerURLs}
            handleAddConnections={handleAddConnections}
            selectedTools={selectedTools}
            setIsSelectingMultiple={setIsSelectingMultiple}
            selectedToolCount={selectedToolCount}
          />
        ) : null}
        <ContainerBox overflow="auto">
          {searchKeyword && filteredServers.length === 0 ? (
            <EmptyStateText>
              <Trans
                id="RPBPwu"
                /* No MCPs found for "{searchKeyword}" */ values={{
                  searchKeyword,
                }}
              />
            </EmptyStateText>
          ) : null}
          <ResponsiveGrid
            columns={{
              base: 1,
              "@750": 2,
              "@1000": 3,
              "@1500": 4,
            }}
            gap={4}
          >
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
                <Trans id="Flpsgt" /* Connect new MCP server */ />
              </AddToStoreCardButton>
            ) : null}
          </ResponsiveGrid>
        </ContainerBox>
      </ScrollingListColumn>
    </Column>
  );
}
