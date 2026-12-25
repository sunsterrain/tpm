import { McpStoreBulkActions } from "./McpStoreBulkActions.jsx";
import { McpStoreItem } from "./McpStoreItem.jsx";
import { StoreSearchInput, SelectMultipleButton } from "./StoreToolbar.jsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { McpStoreDetail } from "./McpStoreDetail.jsx";
import { AddToStoreCardButton, StoreSectionHeader } from "./PluginStoreElements.jsx";
import { getPluginIconUrl } from "./pluginsHelpers.js";
import McpIntegrationCatalog from "./catalog/McpIntegrationCatalog.js";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useState } from "react";
import { McpConnectionForm } from "./McpConnectionForm.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";

import { Column } from "../../shared/ui/Column.jsx";

import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { EmptyStateText } from "./ui/EmptyStateText.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { ScrollingListColumn } from "./ui/ScrollingListColumn.jsx";
import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.jsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.jsx";

import { StoreTitleRow } from "./ui/StoreTitleRow.jsx";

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
}) {
  const { _: translate } = useLingui();
  const [inputText, setInputText] = useState("");
  const searchKeyword = searchQuery ?? inputText;
  const [selectedServer, setSelectedServer] = useState(null);
  const [isAddingConnection, setIsAddingConnection] = useState(false);
  const [showAllTools, setShowAllTools] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSelectingMultiple, setIsSelectingMultiple] = useState(false);
  const [selectedTools, setSelectedTools] = useState([]);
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
  const handleAddConnections = async (servers, addOptions) => {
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
    } catch (error) {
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
  const addServer = (server) =>
    handleAddConnections([server], {
      openSettings: true,
    });
  const visibleServerURLs = filteredServers.map((server) => server.url);
  const isChecked =
    visibleServerURLs.length > 0 && visibleServerURLs.every((item) => selectedTools.includes(item));
  const buttonNode = (
    <SelectMultipleButton
      elementId="mcps-store-select-multiple-button"
      onClick={() => setIsSelectingMultiple(true)}
    />
  );
  const themedButtonNode = hideAddButton ? null : (
    <ThemedButton
      data-element-id="mcps-store-add-button"
      onClick={() => setIsCreatingConnection(true)}
      fullWidth
      nowrap
      className="sm:w-fit max-w-sm"
    >
      <SmallPlusIcon />
      <span>
        <Trans id="wIoM8K" /* Add MCP */ />
      </span>
    </ThemedButton>
  );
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
        {buttonNode}
        {themedButtonNode}
      </StoreSectionHeader>
      <ScrollingListColumn>
        {isSelectingMultiple ? (
          <McpStoreBulkActions
            isChecked={isChecked}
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
