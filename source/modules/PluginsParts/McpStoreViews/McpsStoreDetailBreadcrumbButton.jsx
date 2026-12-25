import { CopyContentButton } from "../../ui/CopyContentButton.jsx";

import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { getPluginIconUrl } from "../../Plugins.jsx";

import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";

import { WrappingRow } from "../../components/ui/WrappingRow.jsx";

import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { GrayBodyBlock } from "../../components/common/GrayBodyBlock.jsx";
import { Box } from "../../components/ui/Box.jsx";

import { ScrollingPane } from "../../components/layout/ScrollingPane.jsx";
import { SmallLoadingSpinner } from "../../components/icons/SmallLoadingSpinner.jsx";
import { SmallPlusIcon } from "../../components/icons/SmallPlusIcon.jsx";
import { StoreTitleRow } from "../../components/layout/StoreTitleRow.jsx";
import {
  CurrentlyOnlyAccSection,
  CurrentlyOnlyAccText,
  InstallRow,
  McpServerIcon,
  McpServerTitle,
  McpToolNameTag,
  McpsStoreDetailShowAllToolsButton,
  McpsStoreDetailWarningToggle,
  OauthCallbackText,
  OnlyUseConnectorsFromDeveloperText,
  RequiresApprovalCard,
  WarningCollapsedChevron,
  WarningExpandedChevron,
  YourWorkspaceRedirectUrlText,
} from "./McpsStoreDetailBreadcrumbButtonElements.jsx";
export function McpsStoreDetailBreadcrumbButton({
  headerLeading,
  setState,
  onDetailChange,
  setShowAllTools,
  selectedServer,
  handleAddConnections,
  y: isAddingConnection,
  setIsExpanded,
  isExpanded,
  name,
  oauthCallbackURL,
  translate,
  length,
  showAllTools,
}) {
  return (
    <Column fullHeight minHeightZero>
      <StoreTitleRow pt={headerLeading ? "4" : undefined}>
        <LinkButton
          data-element-id="mcps-store-detail-breadcrumb-button"
          onClick={() => {
            setState(null);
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
        <hr className="my-6" />
        <ResponsiveGrid
          columns={{
            base: 1,
            lg: 2,
          }}
          gap={6}
          textSize="sm"
        >
          <Stack space="4">
            <div>
              <Heading level={4} weight="semibold" mb="2">
                <Trans id="Nu4oKW" /* Description */ />
              </Heading>
              <Paragraph tone="grayLabel">
                {selectedServer.description}
              </Paragraph>
            </div>
            {selectedServer.author ||
            selectedServer.documentation ||
            selectedServer.support ||
            selectedServer.privacyPolicy ? (
              <div>
                <Heading level={4} weight="semibold" mb="1">
                  <Trans id="NCIYDF" /* Created by */ />
                </Heading>
                <WrappingRow tone="grayLabel" align="center" gap="2">
                  {selectedServer.author ? (
                    <>
                      {selectedServer.author.url ? (
                        <TextLink
                          data-element-id="mcps-store-detail-author-link"
                          href={selectedServer.author.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="link"
                        >
                          {selectedServer.author.name}
                        </TextLink>
                      ) : (
                        <span>{selectedServer.author.name}</span>
                      )}
                    </>
                  ) : null}
                  {(selectedServer.documentation ||
                    selectedServer.support ||
                    selectedServer.privacyPolicy) &&
                  selectedServer.author ? (
                    <Text tone="faintGray">•</Text>
                  ) : null}
                  {selectedServer.documentation ? (
                    <>
                      <TextLink
                        data-element-id="mcps-store-detail-docs-link"
                        href={selectedServer.documentation}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="link"
                      >
                        <Trans id="TvY_XA" /* Documentation */ />
                      </TextLink>
                      {(selectedServer.support ||
                        selectedServer.privacyPolicy) && (
                        <Text tone="faintGray">•</Text>
                      )}
                    </>
                  ) : null}
                  {selectedServer.support ? (
                    <>
                      <TextLink
                        data-element-id="mcps-store-detail-support-link"
                        href={selectedServer.support}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="link"
                      >
                        <Trans id="XYLcNv" /* Support */ />
                      </TextLink>
                      {selectedServer.privacyPolicy && (
                        <Text tone="faintGray">•</Text>
                      )}
                    </>
                  ) : null}
                  {selectedServer.privacyPolicy ? (
                    <TextLink
                      data-element-id="mcps-store-detail-privacy-link"
                      href={selectedServer.privacyPolicy}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="link"
                    >
                      <Trans id="LcET2C" /* Privacy Policy */ />
                    </TextLink>
                  ) : null}
                </WrappingRow>
              </div>
            ) : null}
            <OnlyUseConnectorsFromDeveloperText>
              <Trans
                id="EJnRVT" /* Only use connectors from developers you trust. TypingMind does not control or verify the c... */
              />
            </OnlyUseConnectorsFromDeveloperText>
            {selectedServer.approvedClientsOnly ? (
              <RequiresApprovalCard>
                <McpsStoreDetailWarningToggle
                  data-element-id="mcps-store-detail-warning-toggle-button"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded ? (
                    <WarningExpandedChevron />
                  ) : (
                    <WarningCollapsedChevron />
                  )}
                  <Text tone="dangerStrong" scale="sm" weight="medium">
                    <Trans
                      id="2ie2kg"
                      /* {connectorName} requires approval - registration may be needed */ values={{
                        connectorName: name,
                      }}
                    />
                  </Text>
                </McpsStoreDetailWarningToggle>
                {isExpanded ? (
                  <CurrentlyOnlyAccSection>
                    <CurrentlyOnlyAccText>
                      <Trans
                        id="CYx1PA"
                        /* {connectorName} currently only accepts connections from approved sources. You may need to... */ values={{
                          connectorName: name,
                        }}
                      />
                    </CurrentlyOnlyAccText>
                    {oauthCallbackURL ? (
                      <Stack mb="3">
                        <YourWorkspaceRedirectUrlText>
                          <Trans
                            id="xYbbJs" /* Your workspace redirect URL: */
                          />
                        </YourWorkspaceRedirectUrlText>
                        <Row gap="2">
                          <OauthCallbackText>
                            {oauthCallbackURL}
                          </OauthCallbackText>
                          <CopyContentButton content={oauthCallbackURL} />
                        </Row>
                      </Stack>
                    ) : null}
                    {selectedServer.documentation ||
                    selectedServer.support ||
                    selectedServer.author?.url ? (
                      <Box tone="dangerStrong" textSize="sm">
                        <Text weight="medium">
                          <Trans
                            id="4NtIm6"
                            /* More info about {connectorName} MCP: */ values={{
                              connectorName: name,
                            }}
                          />{" "}
                        </Text>
                        <WrappingRow align="center" gap="2" mt="1">
                          {selectedServer.documentation ? (
                            <>
                              <TextLink
                                data-element-id="mcps-store-detail-warning-docs-link"
                                href={selectedServer.documentation}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="danger"
                              >
                                <Trans id="TvY_XA" /* Documentation */ />
                              </TextLink>
                              {(selectedServer.support ||
                                selectedServer.author?.url) && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </>
                          ) : null}
                          {selectedServer.support ? (
                            <>
                              <TextLink
                                data-element-id="mcps-store-detail-warning-support-link"
                                href={selectedServer.support}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="danger"
                              >
                                <Trans id="XYLcNv" /* Support */ />
                              </TextLink>
                              {selectedServer.author?.url && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </>
                          ) : null}
                          {selectedServer.author?.url ? (
                            <TextLink
                              data-element-id="mcps-store-detail-warning-author-link"
                              href={selectedServer.author.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="danger"
                            >
                              {selectedServer.author.name ||
                                translate({
                                  id: "VbeIOx" /* Author */,
                                })}
                            </TextLink>
                          ) : null}
                        </WrappingRow>
                      </Box>
                    ) : null}
                  </CurrentlyOnlyAccSection>
                ) : null}
              </RequiresApprovalCard>
            ) : null}
          </Stack>
          <Stack space="4">
            {selectedServer.url ? (
              <div>
                <Heading level={4} weight="semibold" mb="1">
                  <Trans id="drkIWs" /* Connector URL */ />
                </Heading>
                <GrayBodyBlock>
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
                </GrayBodyBlock>
              </div>
            ) : null}
            {selectedServer.toolNames && selectedServer.toolNames.length > 0 ? (
              <div>
                <Heading level={4} weight="semibold" mb="2">
                  <Trans
                    id="zBszy4"
                    /* Available Tools ({toolCount}) */ values={{
                      toolCount: length,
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
                          hiddenToolCount: length - 20,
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
