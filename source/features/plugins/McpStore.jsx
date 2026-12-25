import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.jsx";
import { McpsStoreDetailBreadcrumbButton } from "./McpsStoreDetailBreadcrumbButton.jsx";
import {
  AddToStoreCardButton,
  StoreSectionHeader,
  ExpandingSearchInput,
} from "./PluginStoreElements.jsx";
import { getPluginIconUrl } from "./pluginsHelpers.js";
import McpIntegrationCatalog from "./catalog/McpIntegrationCatalog.js";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { useEffect, useMemo, useState } from "react";
import { McpConnectionForm } from "./McpConnectionForm.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { EmptyStateText } from "../../shared/ui/common/EmptyStateText.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { ScrollingListColumn } from "../../shared/ui/layout/ScrollingListColumn.jsx";
import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.jsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.jsx";
import { SquareToolbarButton } from "../../shared/ui/buttons/SquareToolbarButton.jsx";
import { StoreInstallButton } from "../../shared/ui/buttons/StoreInstallButton.jsx";
import { StoreTitleRow } from "../../shared/ui/layout/StoreTitleRow.jsx";
import { McpStoreItemTitle, McpsStoreItem } from "./McpStoreElements.jsx";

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
  const [isDisabled, setIsDisabled] = useState(false);
  const [_, setShowAllTools] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showRow, setShowRow] = useState(false);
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
    setIsDisabled(true);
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
    setIsDisabled(false);
  };
  const handleAddConnections2 = (server) =>
    handleAddConnections([server], {
      openSettings: true,
    });
  const mapped = filteredServers.map((server) => server.url);
  const isChecked =
    mapped.length > 0 && mapped.every((item) => selectedTools.includes(item));
  const buttonNode = (
    <SquareToolbarButton
      data-element-id="mcps-store-select-multiple-button"
      type="button"
      onClick={() => setShowRow(true)}
      data-tooltip-id="global"
      data-tooltip-content={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
      aria-label={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
    >
      <ChecklistIcon className="w-5 h-5" />
    </SquareToolbarButton>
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
    const length = selectedServer.toolNames?.length || 0;
    return (
      <McpsStoreDetailBreadcrumbButton
        headerLeading={headerLeading}
        setState={setSelectedServer}
        onDetailChange={onDetailChange}
        setShowAllTools={setShowAllTools}
        selectedServer={selectedServer}
        handleAddConnections={handleAddConnections2}
        y={isDisabled}
        setIsExpanded={setIsExpanded}
        isExpanded={isExpanded}
        name={name}
        oauthCallbackURL={oauthCallbackURL}
        translate={translate}
        length={length}
        showAllTools={_}
      />
    );
  }
  const length = selectedTools.length;
  return (
    <Column fullHeight={!embedded} minHeightZero={!embedded}>
      <StoreSectionHeader
        hidden={embedded}
        title={hideTitle ? null : <Trans id="-45XiS" /* MCPs */ />}
        leading={headerLeading}
      >
        <ExpandingSearchInput
          data-element-id="mcps-store-search-input"
          type="search"
          placeholder={translate({
            id: "A1taO8" /* Search */,
          })}
          value={searchKeyword}
          onChange={(event) => setInputText(event.target.value)}
          containerClassName={joinClassNames(
            "flex-1 min-w-0 md:flex-initial",
            hideTitle ? "md:w-1/2" : "md:w-full",
          )}
        />
        {buttonNode}
        {themedButtonNode}
      </StoreSectionHeader>
      <ScrollingListColumn>
        {showRow ? (
          <Row gap="8">
            <LabeledCheckbox
              data-element-id="mcps-store-select-all-checkbox"
              checked={isChecked}
              onChange={() => {
                setSelectedTools((previousItems) => {
                  const filtered = previousItems.filter(
                    (previousItem) => !mapped.includes(previousItem),
                  );
                  return isChecked ? filtered : [...filtered, ...mapped];
                });
              }}
              label={translate({
                id: "wgNoIs" /* Select all */,
              })}
            />
            <CenteredRow gap="2" nowrap>
              <ThemedButton
                data-element-id="mcps-store-install-selected-button"
                onClick={() => {
                  handleAddConnections(
                    McpIntegrationCatalog.filter((item) =>
                      selectedTools.includes(item.url),
                    ),
                  );
                  setSelectedTools([]);
                  setShowRow(false);
                }}
                disabled={selectedTools.length === 0}
                theme="green"
              >
                <span>
                  <Trans
                    id="KRpGbc"
                    /* Install ({selectedCount}) */ values={{
                      selectedCount: length,
                    }}
                  />
                </span>
              </ThemedButton>
              <ThemedButton
                data-element-id="mcps-store-cancel-select-button"
                onClick={() => {
                  setSelectedTools([]);
                  setShowRow(false);
                }}
                theme="white"
              >
                <span>
                  <Trans id="dEgA5A" /* Cancel */ />
                </span>
              </ThemedButton>
            </CenteredRow>
          </Row>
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
              <McpsStoreItem
                data-element-id="mcps-store-item"
                data-element-key={server.url}
                onClick={() => {
                  setSelectedServer(server);
                  onDetailChange?.(true);
                }}
                key={server.url}
              >
                <SplitRow overflow="hidden" gap="4">
                  <Row justify="start" gap="4" fullWidth>
                    <Stack shrinkNone>
                      {getPluginIconUrl(server) ? (
                        <img
                          src={getPluginIconUrl(server)}
                          alt={server.name}
                          className="w-10 h-10 rounded-lg object-contain"
                          onError={(event) => {
                            event.target.style.display = "none";
                          }}
                        />
                      ) : null}
                    </Stack>
                    <Stack fullWidth space="1">
                      <McpStoreItemTitle>{server.name}</McpStoreItemTitle>
                      <Paragraph scale="xs" tone="soft" lineClamp="2">
                        {server.oneLiner}
                      </Paragraph>
                    </Stack>
                  </Row>
                </SplitRow>
                {showRow ? (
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
                            ? previousItems.filter(
                                (previousItem) => previousItem !== url,
                              )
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
                        handleAddConnections2(server);
                      }}
                      disabled={isDisabled}
                      wrap="nowrap"
                    >
                      <Trans id="TKQ7K-" /* Install */ />
                    </StoreInstallButton>
                  </div>
                )}
              </McpsStoreItem>
            ))}
            {onAddNew && !showRow ? (
              <AddToStoreCardButton
                data-element-id="mcps-store-add-card-button"
                onClick={onAddNew}
                disabled={locked || isDisabled}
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
