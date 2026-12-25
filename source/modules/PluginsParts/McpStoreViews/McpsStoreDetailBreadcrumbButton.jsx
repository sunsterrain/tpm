import { CopyContentButton } from "../../ui/CopyContentButton.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { getPluginIconUrl } from "../../Plugins.jsx";
import { PlusIcon } from "../../ChatStorage.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { GrayBodyBlock } from "../../components/common/GrayBodyBlock.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { CodeText } from "../../components/ui/CodeText.jsx";
export function McpsStoreDetailBreadcrumbButton({
  headerLeading,
  setState,
  onDetailChange,
  setShowAllTools,
  selectedServer,
  handleAddConnections,
  y: isAddingConnection,
  setFlag,
  isExpanded,
  name,
  oauthCallbackURL,
  callback2: translate,
  length,
  showAllTools,
}) {
  return (
    <Column fullHeight minHeightZero>
      <Row
        gap="2"
        noShrink
        textSize="base"
        pb="4"
        pt={headerLeading ? "4" : undefined}
      >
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
      </Row>
      <Stack grow overflow="yAuto" minHeightZero scrollbar mb="8">
        <SplitRow align="start" gap="4" mb="6" wrapItems>
          <Row align="start" gap="3" grow>
            {getPluginIconUrl(selectedServer) ? (
              <img
                src={getPluginIconUrl(selectedServer)}
                alt={selectedServer.name}
                className="w-12 h-12 rounded-lg object-contain flex-shrink-0"
                onError={(event) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
            <Stack grow>
              <Heading level={3} scale="xl" weight="semibold" mb="1">
                {selectedServer.name}
              </Heading>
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
            {isAddingConnection ? (
              <LoadingSpinner className="w-4 h-4 shrink-0" />
            ) : (
              <PlusIcon className="w-4 h-4 shrink-0" />
            )}
            <Trans id="TKQ7K-" /* Install */ />
          </ThemedButton>
        </SplitRow>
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
                        href={
                          (selectedServer.support.startsWith("mailto:"),
                          selectedServer.support)
                        }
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
            <Paragraph
              fill="amberSoft"
              scale="sm"
              weight="medium"
              rounded="md"
              px="3"
              py="2"
              border
              className="border-amber-200 dark:border-amber-700 text-amber-800 dark:text-amber-300"
            >
              <Trans
                id="EJnRVT" /* Only use connectors from developers you trust. TypingMind does not control or verify the c... */
              />
            </Paragraph>
            {selectedServer.approvedClientsOnly ? (
              <Box
                fill="redSoft"
                rounded="md"
                px="3"
                py="3"
                bordered
                line="danger"
                className="dark:border-red-700"
              >
                <Button
                  data-element-id="mcps-store-detail-warning-toggle-button"
                  onClick={() => setFlag(!isExpanded)}
                  fullWidth
                  layout="row"
                  gap="2"
                  align="start"
                >
                  {isExpanded ? (
                    <ChevronDownIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                  ) : (
                    <ChevronRightIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                  )}
                  <Text tone="dangerStrong" scale="sm" weight="medium">
                    <Trans
                      id="2ie2kg"
                      /* {connectorName} requires approval - registration may be needed */ values={{
                        connectorName: name,
                      }}
                    />
                  </Text>
                </Button>
                {isExpanded ? (
                  <Stack
                    mt="3"
                    pt="3"
                    borderTop
                    line="danger"
                    className="dark:border-red-600"
                  >
                    <Paragraph
                      tone="dangerStrong"
                      scale="sm"
                      weight="medium"
                      mb="3"
                    >
                      <Trans
                        id="CYx1PA"
                        /* {connectorName} currently only accepts connections from approved sources. You may need to... */ values={{
                          connectorName: name,
                        }}
                      />
                    </Paragraph>
                    {oauthCallbackURL ? (
                      <Stack mb="3">
                        <Paragraph
                          tone="dangerStrong"
                          scale="sm"
                          weight="medium"
                          mb="1"
                        >
                          <Trans
                            id="xYbbJs" /* Your workspace redirect URL: */
                          />
                        </Paragraph>
                        <Row gap="2">
                          <CodeText
                            fill="whiteGrayDeep"
                            scale="xs"
                            rounded="base"
                            px="2"
                            py="1"
                            grow
                            line="danger"
                            border
                            breakAll
                            className="dark:border-red-600 text-red-900 dark:text-red-100"
                          >
                            {oauthCallbackURL}
                          </CodeText>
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
                                href={
                                  (selectedServer.support.startsWith("mailto:"),
                                  selectedServer.support)
                                }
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
                  </Stack>
                ) : null}
              </Box>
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
                    <Text
                      px="2"
                      py="1"
                      fill="grayDim"
                      rounded="base"
                      scale="sm"
                      key={toolName}
                    >
                      {toolName}
                    </Text>
                  ))}
                  {selectedServer.toolNames.length > 20 && !showAllTools && (
                    <Button
                      data-element-id="mcps-store-detail-show-all-tools-button"
                      onClick={() => setShowAllTools(true)}
                      padding="mini"
                      tone="grayMuted"
                      hoverTone="accentLight"
                      scale="sm"
                      cursor="pointer"
                      underlineOnHover
                    >
                      <Trans
                        id="EuqigI"
                        /* +{hiddenToolCount} more */ values={{
                          hiddenToolCount: length - 20,
                        }}
                      />
                    </Button>
                  )}
                </WrappingRow>
              </div>
            ) : null}
          </Stack>
        </ResponsiveGrid>
      </Stack>
    </Column>
  );
}
