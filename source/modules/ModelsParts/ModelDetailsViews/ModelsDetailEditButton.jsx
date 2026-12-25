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

import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";

import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { SlateNote } from "../../components/common/SlateNote.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { MediumBodyText } from "../../components/common/MediumBodyText.jsx";

import {
  CapabilityIconFrame,
  DefaultCard,
  DefaultSection,
  JsonSourceGrid,
  ModelFactValue,
  ModelJsonView,
  ModelsDetailMultiDefaultMenu,
  ModelsDetailMultiDefaultMenuItems,
  ModelsDetailMultiDefaultToggleMenuItem,
  PricingGrid,
  PricingSection,
} from "./ModelsDetailEditButtonElements.jsx";
export function ModelsDetailEditButton({
  modelInfo,
  isDefault,
  onEdit,
  translate,
  isDuplicating,
  updateModelSettingLoading,
  handleGlobal,
  onDelete,
  canSetAsDefault,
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
  setShowMore,
  showMore,
  setIsCopied,
  N10: isCopied,
  extraTabs,
}) {
  return (
    <DefaultCard>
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
                <DefaultSection>
                  <CheckIcon className="w-4 h-4" />
                  <Text scale="xs" weight="semibold">
                    <Trans id="ovBPCi" /* Default */ />
                  </Text>
                </DefaultSection>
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
              {canSetAsDefault ? (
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
              {canSetAsDefault && showAddMultipleModelsAsDefault ? (
                <ModelsDetailMultiDefaultMenu data-element-id="models-detail-multi-default-menu">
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
                  <ModelsDetailMultiDefaultMenuItems
                    data-element-id="models-detail-multi-default-menu-items"
                    anchor="bottom end"
                  >
                    <MenuItem as={Fragment}>
                      <ModelsDetailMultiDefaultToggleMenuItem
                        data-element-id="models-detail-multi-default-toggle-menu-item"
                        onClick={onToggleMultiDefault}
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
                      </ModelsDetailMultiDefaultToggleMenuItem>
                    </MenuItem>
                  </ModelsDetailMultiDefaultMenuItems>
                </ModelsDetailMultiDefaultMenu>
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
      <PricingSection>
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
                  <PricingGrid key={item.label}>
                    <Paragraph tone="body" className="col-span-1">
                      {item.label}
                    </Paragraph>
                    <div className="col-span-2">
                      <ModelFactValue>{item.value}</ModelFactValue>
                    </div>
                  </PricingGrid>
                ))}
                {showModelPricing ? (
                  <PricingGrid>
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
                  </PricingGrid>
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
                    {capabilities.map((capability) => {
                      const _Views = capability.icon;
                      return (
                        <Row gap="2" cursor="default" key={capability.label}>
                          <Text
                            rounded="md"
                            padding="1"
                            className={joinClassNames(
                              capability.isSupported
                                ? "bg-blue-100 text-blue-600 dark:bg-blue-800 dark:text-blue-200"
                                : "bg-neutral-200 text-neutral-400 dark:bg-neutral-600",
                            )}
                            aria-label={
                              capability.isSupported
                                ? translate({
                                    id: "LLMkAZ" /* supported */,
                                  })
                                : translate({
                                    id: "Q6cB11" /* not supported */,
                                  })
                            }
                          >
                            {capability.isSupported ? (
                              <_Views className="w-3.5 h-3.5" />
                            ) : (
                              <CloseIcon className="w-3.5 h-3.5" />
                            )}
                          </Text>
                          <Text
                            scale="sm"
                            className={joinClassNames(
                              capability.isSupported
                                ? "text-slate-900 dark:text-white"
                                : "text-neutral-400 dark:text-neutral-500",
                            )}
                          >
                            {capability.label}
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
                          <CapabilityIconFrame>
                            <img
                              src={item.iconURL}
                              alt={item.name}
                              className="w-3.5 h-3.5 dark:invert"
                            />
                          </CapabilityIconFrame>
                          <Text scale="sm" tone="strong">
                            {item.name}
                          </Text>
                        </Row>
                      ))}
                    </WrappingRow>
                  </Row>
                ) : null}
                {modelInfo.source || modelInfo.system ? null : (
                  <JsonSourceGrid>
                    <Paragraph tone="body" className="col-span-1">
                      <Trans id="XDMosx" /* JSON source */ />
                    </Paragraph>
                    <div className="col-span-2">
                      <LinkButton
                        data-element-id="models-detail-json-toggle-button"
                        onClick={() => setShowMore(!showMore)}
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
                  </JsonSourceGrid>
                )}
              </Column>
              {showMore ? (
                <Stack mt="2" position="relative">
                  <button
                    data-element-id="models-detail-copy-json-button"
                    onClick={() => {
                      const modelInfoJSON = JSON.stringify(modelInfo, null, 2);
                      navigator.clipboard.writeText(modelInfoJSON);
                      setIsCopied(true);
                      setTimeout(() => {
                        setIsCopied(false);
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
                  <ModelJsonView>
                    {JSON.stringify(modelInfo, null, 2)}
                  </ModelJsonView>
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
      </PricingSection>
    </DefaultCard>
  );
}
