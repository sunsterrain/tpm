import { CopyContentButton } from "../../ui/CopyContentButton.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { JoinClassNames } from "../../ui/JoinClassNames.jsx";
import { getPluginIconUrl } from "../../Plugins.jsx";
import { PlusIcon } from "../../ChatStorage.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../../components/ui/Stack.jsx";
import { SubtleTextButton } from "../../components/common/SubtleTextButton.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { SemiboldSlateParagraph } from "../../components/common/SemiboldSlateParagraph.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { RedLink } from "../../components/common/RedLink.jsx";
import { GrayBodyBlock } from "../../components/common/GrayBodyBlock.jsx";
export function McpsStoreDetailBreadcrumbButton({
  headerLeading,
  k: callback,
  onDetailChange,
  O: O10,
  w: value,
  F: F10,
  y: value2,
  S: S10,
  C: C10,
  name,
  oauthCallbackURL,
  f: callback2,
  l: value3,
  _,
}) {
  return (
    <Stack layout="column" fullHeight minHeightZero>
      <div
        className={JoinClassNames(
          "flex items-center gap-2 text-base shrink-0 pb-4",
          headerLeading ? "pt-4" : "",
        )}
      >
        <SubtleTextButton
          data-element-id="mcps-store-detail-breadcrumb-button"
          onClick={() => {
            callback(null);
            onDetailChange?.(false);
            O10(false);
          }}
        >
          <Trans id="-45XiS" />
        </SubtleTextButton>
        <Text tone="body">/</Text>
        <SemiboldSlateParagraph>{value.name}</SemiboldSlateParagraph>
      </div>
      <Stack grow overflow="yAuto" minHeightZero scrollbar mb="8">
        <Stack
          layout="row"
          align="start"
          justify="between"
          gap="4"
          mb="6"
          wrapItems
        >
          <Stack layout="row" align="start" gap="3" grow>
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
              <Text as="h3" scale="xl" weight="semibold" mb="1">
                {value.name}
              </Text>
              <p className="text-gray-600 dark:text-gray-400">
                {value.oneLiner}
              </p>
            </Stack>
          </Stack>
          <ThemedButton
            data-element-id="mcps-store-detail-install-button"
            onClick={() => F10(value)}
            disabled={value2}
            theme="slate"
            className="flex-shrink-0"
          >
            {value2 ? (
              <LoadingSpinner className="w-4 h-4 shrink-0" />
            ) : (
              <PlusIcon className="w-4 h-4 shrink-0" />
            )}
            <Trans id="TKQ7K-" />
          </ThemedButton>
        </Stack>
        <hr className="my-6" />
        <Stack layout="grid" columns="1" columnsLg="2" gap="6" textSize="sm">
          <Stack space="4">
            <div>
              <Text as="h4" weight="semibold" mb="2">
                <Trans id="Nu4oKW" />
              </Text>
              <p className="text-gray-700 dark:text-gray-300">
                {value.description}
              </p>
            </div>
            {value.author ||
            value.documentation ||
            value.support ||
            value.privacyPolicy ? (
              <div>
                <Text as="h4" weight="semibold" mb="1">
                  <Trans id="NCIYDF" />
                </Text>
                <Stack
                  className="text-gray-700 dark:text-gray-300"
                  layout="wrap"
                  align="center"
                  gap="2"
                >
                  {value.author ? (
                    <ReactJsxRuntime.Fragment>
                      {value.author.url ? (
                        <TextLink
                          data-element-id="mcps-store-detail-author-link"
                          href={value.author.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500"
                          variant="hoverUnderline"
                        >
                          {value.author.name}
                        </TextLink>
                      ) : (
                        <span>{value.author.name}</span>
                      )}
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                  {(value.documentation ||
                    value.support ||
                    value.privacyPolicy) &&
                  value.author ? (
                    <Text tone="faintGray">•</Text>
                  ) : null}
                  {value.documentation ? (
                    <ReactJsxRuntime.Fragment>
                      <TextLink
                        data-element-id="mcps-store-detail-docs-link"
                        href={value.documentation}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500"
                        variant="hoverUnderline"
                      >
                        <Trans id="TvY_XA" />
                      </TextLink>
                      {(value.support || value.privacyPolicy) && (
                        <Text tone="faintGray">•</Text>
                      )}
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                  {value.support ? (
                    <ReactJsxRuntime.Fragment>
                      <TextLink
                        data-element-id="mcps-store-detail-support-link"
                        href={
                          (value.support.startsWith("mailto:"), value.support)
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500"
                        variant="hoverUnderline"
                      >
                        <Trans id="XYLcNv" />
                      </TextLink>
                      {value.privacyPolicy && <Text tone="faintGray">•</Text>}
                    </ReactJsxRuntime.Fragment>
                  ) : null}
                  {value.privacyPolicy ? (
                    <TextLink
                      data-element-id="mcps-store-detail-privacy-link"
                      href={value.privacyPolicy}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500"
                      variant="hoverUnderline"
                    >
                      <Trans id="LcET2C" />
                    </TextLink>
                  ) : null}
                </Stack>
              </div>
            ) : null}
            <p className="px-3 py-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-md text-amber-800 dark:text-amber-300 text-sm font-medium">
              <Trans id="EJnRVT" />
            </p>
            {value.approvedClientsOnly ? (
              <div className="px-3 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md">
                <Button
                  data-element-id="mcps-store-detail-warning-toggle-button"
                  onClick={() => S10(!C10)}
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
                      values={{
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
                    <Text
                      as="p"
                      className="text-red-800 dark:text-red-300"
                      scale="sm"
                      weight="medium"
                      mb="3"
                    >
                      <Trans
                        id="CYx1PA"
                        values={{
                          connectorName: name,
                        }}
                      />
                    </Text>
                    {oauthCallbackURL ? (
                      <Stack mb="3">
                        <Text
                          as="p"
                          className="text-red-800 dark:text-red-300"
                          scale="sm"
                          weight="medium"
                          mb="1"
                        >
                          <Trans id="xYbbJs" />
                        </Text>
                        <Stack layout="row" align="center" gap="2">
                          <code className="flex-1 px-2 py-1 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-600 rounded text-xs text-red-900 dark:text-red-100 break-all">
                            {oauthCallbackURL}
                          </code>
                          <CopyContentButton content={oauthCallbackURL} />
                        </Stack>
                      </Stack>
                    ) : null}
                    {value.documentation ||
                    value.support ||
                    value.author?.url ? (
                      <div className="text-red-800 dark:text-red-300 text-sm">
                        <Text weight="medium">
                          <Trans
                            id="4NtIm6"
                            values={{
                              connectorName: name,
                            }}
                          />{" "}
                        </Text>
                        <Stack layout="wrap" align="center" gap="2" mt="1">
                          {value.documentation ? (
                            <ReactJsxRuntime.Fragment>
                              <RedLink
                                data-element-id="mcps-store-detail-warning-docs-link"
                                href={value.documentation}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Trans id="TvY_XA" />
                              </RedLink>
                              {(value.support || value.author?.url) && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </ReactJsxRuntime.Fragment>
                          ) : null}
                          {value.support ? (
                            <ReactJsxRuntime.Fragment>
                              <RedLink
                                data-element-id="mcps-store-detail-warning-support-link"
                                href={
                                  (value.support.startsWith("mailto:"),
                                  value.support)
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Trans id="XYLcNv" />
                              </RedLink>
                              {value.author?.url && (
                                <span className="text-red-400 dark:text-red-500">
                                  •
                                </span>
                              )}
                            </ReactJsxRuntime.Fragment>
                          ) : null}
                          {value.author?.url ? (
                            <RedLink
                              data-element-id="mcps-store-detail-warning-author-link"
                              href={value.author.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {value.author.name ||
                                callback2({
                                  id: "VbeIOx",
                                })}
                            </RedLink>
                          ) : null}
                        </Stack>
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
                <Text as="h4" weight="semibold" mb="1">
                  <Trans id="drkIWs" />
                </Text>
                <GrayBodyBlock>
                  <a
                    data-element-id="mcps-store-detail-url-link"
                    href={value.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline break-all"
                  >
                    {value.url}
                  </a>
                </GrayBodyBlock>
              </div>
            ) : null}
            {value.toolNames && value.toolNames.length > 0 ? (
              <div>
                <Text as="h4" weight="semibold" mb="2">
                  <Trans
                    id="zBszy4"
                    values={{
                      toolCount: value3,
                    }}
                  />
                </Text>
                <Stack layout="wrap" gap="2">
                  {(_ ? value.toolNames : value.toolNames.slice(0, 20)).map(
                    (item) => (
                      <Text
                        px="2"
                        py="1"
                        className="bg-gray-100 dark:bg-gray-700 rounded"
                        scale="sm"
                        key={item}
                      >
                        {item}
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
                        values={{
                          hiddenToolCount: value3 - 20,
                        }}
                      />
                    </button>
                  )}
                </Stack>
              </div>
            ) : null}
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
