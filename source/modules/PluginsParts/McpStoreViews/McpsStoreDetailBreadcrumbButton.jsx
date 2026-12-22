import { CopyContentButton } from "../../ui/CopyContentButton.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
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
export function McpsStoreDetailBreadcrumbButton({
  headerLeading,
  setState,
  onDetailChange,
  O10,
  w: value,
  handleAddConnections,
  y: value2,
  setFlag,
  C10,
  name,
  oauthCallbackURL,
  callback2,
  length,
  _,
}) {
  return (
    <Column fullHeight minHeightZero>
      <Row
        gap="2"
        noShrink
        textSize="base"
        pb="4"
        className={joinClassNames(headerLeading ? "pt-4" : "")}
      >
        <LinkButton
          data-element-id="mcps-store-detail-breadcrumb-button"
          onClick={() => {
            setState(null);
            onDetailChange?.(false);
            O10(false);
          }}
          variant="linkMuted"
        >
          <Trans id="-45XiS" /* MCPs */ />
        </LinkButton>
        <Text tone="body">/</Text>
        <Paragraph tone="strong" weight="semibold">
          {value.name}
        </Paragraph>
      </Row>
      <Stack grow overflow="yAuto" minHeightZero scrollbar mb="8">
        <SplitRow align="start" gap="4" mb="6" wrapItems>
          <Row align="start" gap="3" grow>
            {getPluginIconUrl(value) ? (
              <img
                src={getPluginIconUrl(value)}
                alt={value.name}
                className="w-12 h-12 rounded-lg object-contain flex-shrink-0"
                onError={(event) => {
                  event.target.style.display = "none";
                }}
              />
            ) : null}
            <Stack grow>
              <Heading level={3} scale="xl" weight="semibold" mb="1">
                {value.name}
              </Heading>
              <p className="text-gray-600 dark:text-gray-400">
                {value.oneLiner}
              </p>
            </Stack>
          </Row>
          <ThemedButton
            data-element-id="mcps-store-detail-install-button"
            onClick={() => handleAddConnections(value)}
            disabled={value2}
            theme="slate"
            className="flex-shrink-0"
          >
            {value2 ? (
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
              <p className="text-gray-700 dark:text-gray-300">
                {value.description}
              </p>
            </div>
            {value.author ||
            value.documentation ||
            value.support ||
            value.privacyPolicy ? (
              <div>
                <Heading level={4} weight="semibold" mb="1">
                  <Trans id="NCIYDF" /* Created by */ />
                </Heading>
                <WrappingRow
                  className="text-gray-700 dark:text-gray-300"
                  align="center"
                  gap="2"
                >
                  {value.author ? (
                    <>
                      {value.author.url ? (
                        <TextLink
                          data-element-id="mcps-store-detail-author-link"
                          href={value.author.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="link"
                        >
                          {value.author.name}
                        </TextLink>
                      ) : (
                        <span>{value.author.name}</span>
                      )}
                    </>
                  ) : null}
                  {(value.documentation ||
                    value.support ||
                    value.privacyPolicy) &&
                  value.author ? (
                    <Text tone="faintGray">•</Text>
                  ) : null}
                  {value.documentation ? (
                    <>
                      <TextLink
                        data-element-id="mcps-store-detail-docs-link"
                        href={value.documentation}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="link"
                      >
                        <Trans id="TvY_XA" /* Documentation */ />
                      </TextLink>
                      {(value.support || value.privacyPolicy) && (
                        <Text tone="faintGray">•</Text>
                      )}
                    </>
                  ) : null}
                  {value.support ? (
                    <>
                      <TextLink
                        data-element-id="mcps-store-detail-support-link"
                        href={
                          (value.support.startsWith("mailto:"), value.support)
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="link"
                      >
                        <Trans id="XYLcNv" /* Support */ />
                      </TextLink>
                      {value.privacyPolicy && <Text tone="faintGray">•</Text>}
                    </>
                  ) : null}
                  {value.privacyPolicy ? (
                    <TextLink
                      data-element-id="mcps-store-detail-privacy-link"
                      href={value.privacyPolicy}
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
            <p className="px-3 py-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-md text-amber-800 dark:text-amber-300 text-sm font-medium">
              <Trans
                id="EJnRVT" /* Only use connectors from developers you trust. TypingMind does not control or verify the c... */
              />
            </p>
            {value.approvedClientsOnly ? (
              <div className="px-3 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md">
                <Button
                  data-element-id="mcps-store-detail-warning-toggle-button"
                  onClick={() => setFlag(!C10)}
                  fullWidth
                  layout="row"
                  gap="2"
                  align="start"
                >
                  {C10 ? (
                    <ChevronDownIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                  ) : (
                    <ChevronRightIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                  )}
                  <Text
                    className="text-red-800 dark:text-red-300"
                    scale="sm"
                    weight="medium"
                  >
                    <Trans
                      id="2ie2kg"
                      /* {connectorName} requires approval - registration may be needed */ values={{
                        connectorName: name,
                      }}
                    />
                  </Text>
                </Button>
                {C10 ? (
                  <Stack
                    mt="3"
                    pt="3"
                    borderTop
                    className="border-red-200 dark:border-red-600"
                  >
                    <Paragraph
                      className="text-red-800 dark:text-red-300"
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
                          className="text-red-800 dark:text-red-300"
                          scale="sm"
                          weight="medium"
                          mb="1"
                        >
                          <Trans
                            id="xYbbJs" /* Your workspace redirect URL: */
                          />
                        </Paragraph>
                        <Row gap="2">
                          <code className="flex-1 px-2 py-1 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-600 rounded text-xs text-red-900 dark:text-red-100 break-all">
                            {oauthCallbackURL}
                          </code>
                          <CopyContentButton content={oauthCallbackURL} />
                        </Row>
                      </Stack>
                    ) : null}
                    {value.documentation ||
                    value.support ||
                    value.author?.url ? (
                      <div className="text-red-800 dark:text-red-300 text-sm">
                        <Text weight="medium">
                          <Trans
                            id="4NtIm6"
                            /* More info about {connectorName} MCP: */ values={{
                              connectorName: name,
                            }}
                          />{" "}
                        </Text>
                        <WrappingRow align="center" gap="2" mt="1">
                          {value.documentation ? (
                            <>
                              <TextLink
                                data-element-id="mcps-store-detail-warning-docs-link"
                                href={value.documentation}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="danger"
                              >
                                <Trans id="TvY_XA" /* Documentation */ />
                              </TextLink>
                              {(value.support || value.author?.url) && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </>
                          ) : null}
                          {value.support ? (
                            <>
                              <TextLink
                                data-element-id="mcps-store-detail-warning-support-link"
                                href={
                                  (value.support.startsWith("mailto:"),
                                  value.support)
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="danger"
                              >
                                <Trans id="XYLcNv" /* Support */ />
                              </TextLink>
                              {value.author?.url && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </>
                          ) : null}
                          {value.author?.url ? (
                            <TextLink
                              data-element-id="mcps-store-detail-warning-author-link"
                              href={value.author.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              variant="danger"
                            >
                              {value.author.name ||
                                callback2({
                                  id: "VbeIOx" /* Author */,
                                })}
                            </TextLink>
                          ) : null}
                        </WrappingRow>
                      </div>
                    ) : null}
                  </Stack>
                ) : null}
              </div>
            ) : null}
          </Stack>
          <Stack space="4">
            {value.url ? (
              <div>
                <Heading level={4} weight="semibold" mb="1">
                  <Trans id="drkIWs" /* Connector URL */ />
                </Heading>
                <GrayBodyBlock>
                  <TextLink
                    data-element-id="mcps-store-detail-url-link"
                    href={value.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="link"
                    className="break-all"
                  >
                    {value.url}
                  </TextLink>
                </GrayBodyBlock>
              </div>
            ) : null}
            {value.toolNames && value.toolNames.length > 0 ? (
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
                  {(_ ? value.toolNames : value.toolNames.slice(0, 20)).map(
                    (toolName) => (
                      <Text
                        px="2"
                        py="1"
                        className="bg-gray-100 dark:bg-gray-700 rounded"
                        scale="sm"
                        key={toolName}
                      >
                        {toolName}
                      </Text>
                    ),
                  )}
                  {value.toolNames.length > 20 && !_ && (
                    <button
                      data-element-id="mcps-store-detail-show-all-tools-button"
                      onClick={() => O10(true)}
                      className="px-2 py-1 text-gray-500 dark:text-gray-400 text-sm hover:text-blue-500 dark:hover:text-blue-400 hover:underline cursor-pointer"
                    >
                      <Trans
                        id="EuqigI"
                        /* +{hiddenToolCount} more */ values={{
                          hiddenToolCount: length - 20,
                        }}
                      />
                    </button>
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
