import type { Plugin, Translate } from "../../shared/types"; import { Box } from "../../shared/ui/Box.tsx";
import { McpStoreDetailContent } from "./McpStoreDetailContent.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { getPluginIconUrl } from "./pluginsHelpers.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";

import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";
import { SmallLoadingSpinner } from "./ui/SmallLoadingSpinner.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";
import { StoreTitleRow } from "./ui/StoreTitleRow.tsx";
import {
  InstallRow,
  McpServerIcon,
  McpServerTitle,
  McpToolNameTag,
  McpsStoreDetailShowAllToolsButton,
} from "./McpStoreDetailElements.tsx";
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
                onError={(event: any) => {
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
                  ).map((toolName: any) => (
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
