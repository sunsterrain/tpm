import { ClipboardIcon } from "../../icons/ClipboardIcon.jsx";
import { ClipboardCheckIcon } from "../../icons/ClipboardCheckIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { TabBar } from "../../ui/TabBar.jsx";
import { MinusIcon } from "../../icons/MinusIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { OverlappingSquaresIcon } from "../../icons/OverlappingSquaresIcon.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { detailEditButtonClasses } from "../../Models.jsx";
import { PlusIcon } from "../../ChatStorage.jsx";
import { ModelAndProviderIcons } from "../../providers/ModelAndProviderIcons.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { MenuButton, MenuItem } from "@headlessui/react";
import { Fragment } from "react";
import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { SlateNote } from "../../components/common/SlateNote.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { MediumBodyText } from "../../components/common/MediumBodyText.jsx";
import { Dropdown } from "../../components/ui/Dropdown.jsx";
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { Preformatted } from "../../components/ui/Preformatted.jsx";
export function ModelsDetailEditButton({
  modelInfo,
  isDefault,
  onEdit,
  callback: translate,
  isDuplicating,
  updateModelSettingLoading,
  handleGlobal,
  onDelete,
  isMissing,
  onSetDefault,
  showAddMultipleModelsAsDefault,
  multiModelsSelected,
  onToggleMultiDefault,
  tabList,
  selectedTab,
  setSelectedTab,
  showModelPricing,
  modelPricingEntry,
  renderPrice,
  capabilities,
  filtered,
  setFlag,
  showMore,
  setFlag2,
  N10: isCopied,
  extraTabs,
}) {
  return (
    <ContainerBox
      gap="4"
      py="4"
      className="bg-slate-50 dark:bg-white/5"
      layout="column"
      extraClassName="sm:h-full"
      fullWidth
      rounded="xl"
    >
      <Stack px="4" antialiased>
        <WrappingRow
          align="center"
          justify="between"
          gap="4"
          className={joinClassNames()}
        >
          <Row justify="start" gap="2">
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="rounded-small"
            />
            <Row gap="2">
              <Text scale="sm" className="sm:text-base" weight="semibold">
                {modelInfo.title}
              </Text>
              {isDefault ? (
                <Stack
                  layout="row"
                  align="center"
                  gap="1"
                  rounded="full"
                  py="1"
                  cursor="default"
                  ps="1.5"
                  pe="2"
                  className="bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-200"
                >
                  <CheckIcon className="w-4 h-4" />
                  <Text scale="xs" weight="semibold">
                    <Trans id="ovBPCi" /* Default */ />
                  </Text>
                </Stack>
              ) : null}
            </Row>
          </Row>
          <Row gap="1">
            {modelInfo.source || modelInfo.system ? null : (
              <Row gap="1">
                <button
                  data-element-id="models-detail-edit-button"
                  onClick={onEdit}
                  type="submit"
                  className={joinClassNames("w-10", detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "ePK91l" /* Edit */,
                  })}
                  disabled={isDuplicating || updateModelSettingLoading}
                >
                  <EditPencilIcon className="w-5 h-5" />
                </button>
                <button
                  data-element-id="models-detail-duplicate-button"
                  disabled={isDuplicating || updateModelSettingLoading}
                  onClick={handleGlobal}
                  className={joinClassNames("w-10", detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "euc6Ns" /* Duplicate */,
                  })}
                >
                  <OverlappingSquaresIcon className="w-5 h-5" />
                </button>
                <ConfirmationButton
                  data-element-id="models-detail-delete-button"
                  onConfirmed={onDelete}
                  type="submit"
                  px="2.5"
                  className={joinClassNames(detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "cnGeoo" /* Delete */,
                  })}
                  disabled={isDuplicating || updateModelSettingLoading}
                >
                  <TrashIcon className="w-5 h-5" />
                </ConfirmationButton>
              </Row>
            )}
            <Row align="none">
              {isMissing ? (
                <ThemedButton
                  data-element-id="models-detail-set-default-button"
                  onClick={onSetDefault}
                  theme="slate"
                  size="size10"
                  nowrap
                  fitWidth
                  className={
                    showAddMultipleModelsAsDefault
                      ? "!rounded-e-none !px-3"
                      : ""
                  }
                  disabled={isDuplicating || updateModelSettingLoading}
                  data-tooltip-id="global"
                  data-tooltip-content={translate({
                    id: "5ofznM" /* Set this as the only default model */,
                  })}
                >
                  <CheckIcon className="w-5 h-5 shrink-0" />
                  {multiModelsSelected ? (
                    <Trans id="IRsEme" /* Set as single default */ />
                  ) : (
                    <Trans id="PPcets" /* Set as default */ />
                  )}
                </ThemedButton>
              ) : null}
              {isMissing && showAddMultipleModelsAsDefault ? (
                <Dropdown
                  data-element-id="models-detail-multi-default-menu"
                  position="relative"
                  layout="row"
                  className="border-s border-gray-200"
                >
                  <MenuButton
                    data-element-id="models-detail-multi-default-menu-button"
                    as={Fragment}
                  >
                    <ThemedButton
                      data-element-id="models-detail-multi-default-menu-button"
                      disabled={isDuplicating || updateModelSettingLoading}
                      theme="slate"
                      size="size10"
                      px="3"
                      nowrap
                      fitWidth
                      joined="end"
                    >
                      <ScreenReaderText>
                        <Trans id="2Tlx3a" /* Open default model actions */ />
                      </ScreenReaderText>
                      <ChevronDownIcon className="w-5 h-5" />
                    </ThemedButton>
                  </MenuButton>
                  <MenuPanel
                    data-element-id="models-detail-multi-default-menu-items"
                    anchor="bottom end"
                    surface="popup"
                    layout="column"
                    rounded="xl"
                    padding="1"
                    offset="1"
                    layer="50"
                    gap="1"
                  >
                    <MenuItem as={Fragment}>
                      <Button
                        data-element-id="models-detail-multi-default-toggle-menu-item"
                        onClick={onToggleMultiDefault}
                        rounded="lg"
                        layout="row"
                        gap="2"
                        transition="colors"
                        scale="sm"
                        padding="cozy"
                        align="start"
                        antialiased
                        tone="strong"
                        focusRow="glass"
                      >
                        {isDefault ? (
                          <>
                            <MinusIcon className="w-4 h-4" />
                            <span>
                              <Trans
                                id="nBSNmR" /* Remove from default multi-model */
                              />
                            </span>{" "}
                          </>
                        ) : (
                          <>
                            <PlusIcon className="w-4 h-4" />
                            <span>
                              <Trans
                                id="YWFuGJ" /* Add to default multi-model */
                              />
                            </span>
                          </>
                        )}
                      </Button>
                    </MenuItem>
                  </MenuPanel>
                </Dropdown>
              ) : null}
            </Row>
          </Row>
        </WrappingRow>
        <TabBar
          data-element-id="models-detail-tab-list"
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          disabled={isDuplicating || updateModelSettingLoading}
        />
      </Stack>
      <Stack px="4" pb="6" grow overflow="yAuto" scrollbar>
        {selectedTab?.id === "overview" ? (
          <Column gap="4">
            {modelInfo.details ? (
              <SlateNote>{modelInfo.details}</SlateNote>
            ) : null}
            <Stack textSize="sm">
              <Column gap="4">
                {[
                  {
                    label: translate({
                      id: "IzB3v0" /* Model ID */,
                    }),
                    value: modelInfo.modelID,
                  },
                  {
                    label: translate({
                      id: "aemBRq" /* Provider */,
                    }),
                    value:
                      modelInfo.source ||
                      translate({
                        id: "8Tg_JR" /* Custom */,
                      }),
                  },
                  {
                    label: translate({
                      id: "KVpqIC" /* Context length */,
                    }),
                    value: modelInfo.contextLength
                      ? modelInfo.contextLength.toLocaleString()
                      : "?",
                  },
                  {
                    label: translate({
                      id: "FWZpK9" /* API type */,
                    }),
                    value: modelInfo.apiType,
                  },
                  ...(modelInfo.releaseDate
                    ? [
                        {
                          label: translate({
                            id: "-yA1gj" /* Release date */,
                          }),
                          value: modelInfo.releaseDate,
                        },
                      ]
                    : []),
                  ...(modelInfo.knowledgeCutoffDate
                    ? [
                        {
                          label: translate({
                            id: "t1kI6Z" /* Knowledge cutoff */,
                          }),
                          value: modelInfo.knowledgeCutoffDate,
                        },
                      ]
                    : []),
                  ...(modelInfo.endpoint && !modelInfo.system
                    ? [
                        {
                          label: translate({
                            id: "RrAETR" /* API endpoint */,
                          }),
                          value: modelInfo.endpoint,
                        },
                      ]
                    : []),
                ].map((item) => (
                  <ResponsiveGrid
                    columns={3}
                    gap={4}
                    className="w-full max-w-md"
                    key={item.label}
                  >
                    <Paragraph tone="body" className="col-span-1">
                      {item.label}
                    </Paragraph>
                    <div className="col-span-2">
                      <Paragraph
                        weight="medium"
                        tone="strong"
                        breakWords
                        className="sm:break-normal"
                      >
                        {item.value}
                      </Paragraph>
                    </div>
                  </ResponsiveGrid>
                ))}
                {showModelPricing ? (
                  <ResponsiveGrid
                    columns={3}
                    gap={4}
                    className="w-full max-w-md"
                  >
                    <Paragraph tone="body" className="col-span-1">
                      <Trans id="aHCEmh" /* Pricing */ />
                      <span className="text-[11px]">
                        {" "}
                        <span dir="auto">
                          <Trans id="QRzxq5" /* /1M tokens */ />
                        </span>
                      </span>
                    </Paragraph>
                    <MediumBodyText>
                      {modelInfo?.source ? (
                        modelPricingEntry?.prompt ||
                        modelPricingEntry?.completion ? (
                          <Row gap="4">
                            {modelPricingEntry?.prompt
                              ? renderPrice({
                                  price: (
                                    1e3 * modelPricingEntry.prompt
                                  ).toLocaleString(),
                                  label: translate({
                                    id: "jEYe4x" /* Input price */,
                                  }),
                                  tooltip: modelPricingEntry?.prompt_tooltip,
                                  id: "input_price",
                                })
                              : null}
                            {modelPricingEntry?.completion
                              ? renderPrice({
                                  price: (
                                    1e3 * modelPricingEntry.completion
                                  ).toLocaleString(),
                                  label: translate({
                                    id: "EgVu-4" /* Output price */,
                                  }),
                                  tooltip:
                                    modelPricingEntry?.completion_tooltip,
                                  id: "output_price",
                                })
                              : null}
                            {modelPricingEntry?.cache_creation
                              ? renderPrice({
                                  price: (
                                    1e3 * modelPricingEntry.cache_creation
                                  ).toLocaleString(),
                                  label: translate({
                                    id: "apmNUd" /* Cache creation price */,
                                  }),
                                  tooltip:
                                    modelPricingEntry?.cache_creation_tooltip,
                                  id: "cache_creation_price",
                                })
                              : null}
                            {modelPricingEntry?.cache_read
                              ? renderPrice({
                                  price: (
                                    1e3 * modelPricingEntry.cache_read
                                  ).toLocaleString(),
                                  label: translate({
                                    id: "YCXpaX" /* Cache read price */,
                                  }),
                                  tooltip:
                                    modelPricingEntry?.cache_read_tooltip,
                                  id: "cache_read_price",
                                })
                              : null}
                          </Row>
                        ) : (
                          <Trans id="OJx3wK" /* Not available */ />
                        )
                      ) : (
                        <>
                          {modelInfo?.pricePerMillionTokens?.prompt === 0 &&
                          modelInfo?.pricePerMillionTokens?.completion === 0 ? (
                            <Trans id="2POOFK" /* Free */ />
                          ) : modelInfo?.pricePerMillionTokens?.prompt ||
                            modelInfo?.pricePerMillionTokens?.completion ? (
                            <Row gap="4">
                              {modelInfo?.pricePerMillionTokens?.prompt
                                ? renderPrice({
                                    price:
                                      modelInfo?.pricePerMillionTokens.prompt?.toLocaleString(),
                                    label: translate({
                                      id: "jEYe4x" /* Input price */,
                                    }),
                                    id: "input_price",
                                  })
                                : null}
                              {modelInfo?.pricePerMillionTokens?.completion
                                ? renderPrice({
                                    price:
                                      modelInfo.pricePerMillionTokens.completion?.toLocaleString(),
                                    label: translate({
                                      id: "EgVu-4" /* Output price */,
                                    }),
                                    id: "output_price",
                                  })
                                : null}
                            </Row>
                          ) : (
                            <Trans id="OJx3wK" /* Not available */ />
                          )}
                        </>
                      )}
                    </MediumBodyText>
                  </ResponsiveGrid>
                ) : null}
                <Row gap="4" align="none">
                  <Paragraph tone="body" className="w-[139px]">
                    <Trans id="PpZkda" /* Features */ />
                  </Paragraph>
                  <ResponsiveGrid
                    columns={{
                      base: 2,
                      "@550": 3,
                    }}
                    gap={2}
                  >
                    {capabilities.map((item) => {
                      const _Views = item.icon;
                      return (
                        <Row gap="2" cursor="default" key={item.label}>
                          <Text
                            rounded="md"
                            padding="1"
                            className={joinClassNames(
                              item.isSupported
                                ? "bg-blue-100 text-blue-600 dark:bg-blue-800 dark:text-blue-200"
                                : "bg-neutral-200 text-neutral-400 dark:bg-neutral-600",
                            )}
                            aria-label={
                              item.isSupported
                                ? translate({
                                    id: "LLMkAZ" /* supported */,
                                  })
                                : translate({
                                    id: "Q6cB11" /* not supported */,
                                  })
                            }
                          >
                            {item.isSupported ? (
                              <_Views className="w-3.5 h-3.5" />
                            ) : (
                              <CloseIcon className="w-3.5 h-3.5" />
                            )}
                          </Text>
                          <Text
                            scale="sm"
                            className={joinClassNames(
                              item.isSupported
                                ? "text-slate-900 dark:text-white"
                                : "text-neutral-400 dark:text-neutral-500",
                            )}
                          >
                            {item.label}
                          </Text>
                        </Row>
                      );
                    })}
                  </ResponsiveGrid>
                </Row>
                {filtered.length > 0 ? (
                  <Row gap="4" align="none">
                    <Paragraph tone="body" className="w-[139px]">
                      <Trans id="7rAV9D" /* Provider tools */ />
                    </Paragraph>
                    <WrappingRow gap="2">
                      {filtered.map((item) => (
                        <Row gap="2" cursor="default" key={item.id}>
                          <Text
                            padding="1"
                            rounded="md"
                            className="bg-green-100 dark:bg-green-800"
                          >
                            <img
                              src={item.iconURL}
                              alt={item.name}
                              className="w-3.5 h-3.5 dark:invert"
                            />
                          </Text>
                          <Text scale="sm" tone="strong">
                            {item.name}
                          </Text>
                        </Row>
                      ))}
                    </WrappingRow>
                  </Row>
                ) : null}
                {modelInfo.source || modelInfo.system ? null : (
                  <ResponsiveGrid
                    columns={3}
                    gap={4}
                    className="max-w-md w-full"
                  >
                    <Paragraph tone="body" className="col-span-1">
                      <Trans id="XDMosx" /* JSON source */ />
                    </Paragraph>
                    <div className="col-span-2">
                      <LinkButton
                        data-element-id="models-detail-json-toggle-button"
                        onClick={() => setFlag(!showMore)}
                        variant="linkAuto"
                        weight="semibold"
                      >
                        {showMore ? (
                          <Trans id="OSyEAt" /* Hide source */ />
                        ) : (
                          <Trans id="Y6SK9K" /* Show source */ />
                        )}
                      </LinkButton>
                    </div>
                  </ResponsiveGrid>
                )}
              </Column>
              {showMore ? (
                <Stack mt="2" position="relative">
                  <button
                    data-element-id="models-detail-copy-json-button"
                    onClick={() => {
                      const modelInfoJSON = JSON.stringify(modelInfo, null, 2);
                      navigator.clipboard.writeText(modelInfoJSON);
                      setFlag2(true);
                      setTimeout(() => {
                        setFlag2(false);
                      }, 2e3);
                    }}
                    className="absolute top-2 end-2"
                    aria-label={translate({
                      id: "kjMqSj" /* Copy JSON */,
                    })}
                  >
                    {isCopied ? (
                      <ClipboardCheckIcon className="w-5 h-5 text-green-600 dark:text-green-500" />
                    ) : (
                      <ClipboardIcon className="w-5 h-5" />
                    )}
                  </button>
                  <Preformatted
                    fill="slateGlass"
                    scale="xs"
                    rounded="xl"
                    padding="3"
                    fullWidth
                    scroll="auto"
                    wrapText="keepLoose"
                  >
                    {JSON.stringify(modelInfo, null, 2)}
                  </Preformatted>
                </Stack>
              ) : null}
            </Stack>
          </Column>
        ) : null}
        {extraTabs.map((extraTab) =>
          selectedTab?.id === extraTab.id ? (
            <div key={extraTab.id}>{extraTab.content}</div>
          ) : null,
        )}
      </Stack>
    </ContainerBox>
  );
}
