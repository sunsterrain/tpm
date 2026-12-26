import { Box } from "../../shared/ui/Box.jsx";
import { McpStoreDetailContent } from "./McpStoreDetailContent.jsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { getPluginIconUrl } from "./pluginsHelpers.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";

import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.jsx";
import { SmallLoadingSpinner } from "./ui/SmallLoadingSpinner.jsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.jsx";
import { StoreTitleRow } from "./ui/StoreTitleRow.jsx";
import {
  InstallRow,
  McpServerIcon,
  McpServerTitle,
  McpToolNameTag,
  McpsStoreDetailShowAllToolsButton,
} from "./McpStoreDetailElements.jsx";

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
}) {
  return (
    <Column fullHeight minHeightZero>
      <StoreTitleRow pt={headerLeading ? "4" : undefined}>
        <LinkButton
          data-element-id="mcps-store-detail-breadcrumb-button"
          onClick={() => {
            setSelectedServer(null);
            onDetailChange?.(false);
            setShowAllTools(false);
          }}
          variant="linkMuted"
        >
          <Trans id="-45XiS" /* MCPs */ />
        </LinkButton>
        <Text tone="body">/</Text>
        <Paragraph tone="strong" weight="semibold">
          {selectedServer.name}
        </Paragraph>
      </StoreTitleRow>
      <ScrollingPane mb="8">
        <InstallRow>
          <Row align="start" gap="3" grow>
            {getPluginIconUrl(selectedServer) ? (
              <McpServerIcon
                src={getPluginIconUrl(selectedServer)}
                alt={selectedServer.name}
                onError={(event) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
            <Stack grow>
              <McpServerTitle>{selectedServer.name}</McpServerTitle>
              <Paragraph tone="gray">{selectedServer.oneLiner}</Paragraph>
            </Stack>
          </Row>
          <ThemedButton
            data-element-id="mcps-store-detail-install-button"
            onClick={() => handleAddConnections(selectedServer)}
            disabled={isAddingConnection}
            theme="slate"
            className="flex-shrink-0"
          >
            {isAddingConnection ? <SmallLoadingSpinner /> : <SmallPlusIcon />}
            <Trans id="TKQ7K-" /* Install */ />
          </ThemedButton>
        </InstallRow>
        <Box as="hr" my="6" />
        <ResponsiveGrid
          columns={{
            base: 1,
            lg: 2,
          }}
          gap={6}
          textSize="sm"
        >
          <McpStoreDetailContent
            selectedServer={selectedServer}
            setIsExpanded={setIsExpanded}
            isExpanded={isExpanded}
            name={name}
            oauthCallbackURL={oauthCallbackURL}
            translate={translate}
          />
          <Stack space="4">
            {selectedServer.url ? (
              <div>
                <Heading level={4} weight="semibold" mb="1">
                  <Trans id="drkIWs" /* Connector URL */ />
                </Heading>
                <Text as="div" tone="grayLabel">
                  <TextLink
                    data-element-id="mcps-store-detail-url-link"
                    href={selectedServer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="link"
                    className="break-all"
                  >
                    {selectedServer.url}
                  </TextLink>
                </Text>
              </div>
            ) : null}
            {selectedServer.toolNames && selectedServer.toolNames.length > 0 ? (
              <div>
                <Heading level={4} weight="semibold" mb="2">
                  <Trans
                    id="zBszy4"
                    /* Available Tools ({toolCount}) */ values={{
                      toolCount,
                    }}
                  />
                </Heading>
                <WrappingRow gap="2">
                  {(showAllTools
                    ? selectedServer.toolNames
                    : selectedServer.toolNames.slice(0, 20)
                  ).map((toolName) => (
                    <McpToolNameTag key={toolName}>{toolName}</McpToolNameTag>
                  ))}
                  {selectedServer.toolNames.length > 20 && !showAllTools && (
                    <McpsStoreDetailShowAllToolsButton
                      data-element-id="mcps-store-detail-show-all-tools-button"
                      onClick={() => setShowAllTools(true)}
                    >
                      <Trans
                        id="EuqigI"
                        /* +{hiddenToolCount} more */ values={{
                          hiddenToolCount: toolCount - 20,
                        }}
                      />
                    </McpsStoreDetailShowAllToolsButton>
                  )}
                </WrappingRow>
              </div>
            ) : null}
          </Stack>
        </ResponsiveGrid>
      </ScrollingPane>
    </Column>
  );
}
