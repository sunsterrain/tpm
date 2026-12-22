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
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { SlateNote } from "../../components/common/SlateNote.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { MediumBodyText } from "../../components/common/MediumBodyText.jsx";
export function ModelsDetailEditButton({
  modelInfo,
  isDefault,
  onEdit,
  b: callback,
  O: O10,
  updateModelSettingLoading,
  T: T10,
  onDelete,
  U: U10,
  onSetDefault,
  showAddMultipleModelsAsDefault,
  multiModelsSelected,
  onToggleMultiDefault,
  v: value,
  selectedTab,
  setSelectedTab,
  showModelPricing,
  D: D10,
  P: P10,
  E: E10,
  L: L10,
  M: M10,
  A: A10,
  S: S10,
  N: N10,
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
        <Stack
          layout="wrap"
          align="center"
          justify="between"
          gap="4"
          className={joinClassNames()}
        >
          <Stack layout="row" align="center" justify="start" gap="2">
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="rounded-small"
            />
            <Stack layout="row" align="center" gap="2">
              <Text scale="sm" className="sm:text-base" weight="semibold">
                {modelInfo.title}
              </Text>
              {isDefault ? (
                <div className="cursor-default flex items-center gap-1 ps-1.5 pe-2 py-1 bg-green-100 text-green-700 rounded-full dark:bg-green-500/20 dark:text-green-200">
                  <CheckIcon className="w-4 h-4" />
                  <Text scale="xs" weight="semibold">
                    <Trans id="ovBPCi" />
                  </Text>
                </div>
              ) : null}
            </Stack>
          </Stack>
          <Stack layout="row" align="center" gap="1">
            {modelInfo.source || modelInfo.system ? null : (
              <Stack layout="row" align="center" gap="1">
                <button
                  data-element-id="models-detail-edit-button"
                  onClick={onEdit}
                  type="submit"
                  className={joinClassNames("w-10", detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={callback({
                    id: "ePK91l",
                  })}
                  disabled={O10 || updateModelSettingLoading}
                >
                  <EditPencilIcon className="w-5 h-5" />
                </button>
                <button
                  data-element-id="models-detail-duplicate-button"
                  disabled={O10 || updateModelSettingLoading}
                  onClick={T10}
                  className={joinClassNames("w-10", detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={callback({
                    id: "euc6Ns",
                  })}
                >
                  <OverlappingSquaresIcon className="w-5 h-5" />
                </button>
                <ConfirmationButton
                  data-element-id="models-detail-delete-button"
                  onConfirmed={onDelete}
                  type="submit"
                  className={joinClassNames("px-2.5", detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={callback({
                    id: "cnGeoo",
                  })}
                  disabled={O10 || updateModelSettingLoading}
                >
                  <TrashIcon className="w-5 h-5" />
                </ConfirmationButton>
              </Stack>
            )}
            <Stack layout="row">
              {U10 ? (
                <ThemedButton
                  data-element-id="models-detail-set-default-button"
                  onClick={onSetDefault}
                  theme="slate"
                  size="size10"
                  className={joinClassNames(
                    "w-fit whitespace-nowrap",
                    showAddMultipleModelsAsDefault
                      ? "!rounded-e-none !px-3"
                      : "",
                  )}
                  disabled={O10 || updateModelSettingLoading}
                  data-tooltip-id="global"
                  data-tooltip-content={callback({
                    id: "5ofznM",
                  })}
                >
                  <CheckIcon className="w-5 h-5 shrink-0" />
                  {multiModelsSelected ? (
                    <Trans id="IRsEme" />
                  ) : (
                    <Trans id="PPcets" />
                  )}
                </ThemedButton>
              ) : null}
              {U10 && showAddMultipleModelsAsDefault ? (
                <Menu
                  data-element-id="models-detail-multi-default-menu"
                  as="div"
                  className="relative flex border-s border-gray-200"
                >
                  <MenuButton
                    data-element-id="models-detail-multi-default-menu-button"
                    as={React.Fragment}
                  >
                    <ThemedButton
                      data-element-id="models-detail-multi-default-menu-button"
                      disabled={O10 || updateModelSettingLoading}
                      theme="slate"
                      size="size10"
                      className="w-fit whitespace-nowrap rounded-s-none !px-3"
                    >
                      <Text srOnly>
                        <Trans id="2Tlx3a" />
                      </Text>
                      <ChevronDownIcon className="w-5 h-5" />
                    </ThemedButton>
                  </MenuButton>
                  <MenuItems
                    data-element-id="models-detail-multi-default-menu-items"
                    anchor="bottom end"
                    className="z-50 mt-1 ring-1 ring-slate-200 dark:ring-white/[15%] rounded-xl bg-white shadow-lg focus:outline-none p-1 flex flex-col gap-1 dark:bg-[--main-dark-popup-color]"
                  >
                    <MenuItem as={React.Fragment}>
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
                        className={joinClassNames(
                          "text-slate-900 dark:text-white data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20",
                        )}
                      >
                        {isDefault ? (
                          <ReactJsxRuntime.Fragment>
                            <MinusIcon className="w-4 h-4" />
                            <span>
                              <Trans id="nBSNmR" />
                            </span>{" "}
                          </ReactJsxRuntime.Fragment>
                        ) : (
                          <ReactJsxRuntime.Fragment>
                            <PlusIcon className="w-4 h-4" />
                            <span>
                              <Trans id="YWFuGJ" />
                            </span>
                          </ReactJsxRuntime.Fragment>
                        )}
                      </Button>
                    </MenuItem>
                  </MenuItems>
                </Menu>
              ) : null}
            </Stack>
          </Stack>
        </Stack>
        <TabBar
          data-element-id="models-detail-tab-list"
          tabList={value}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          disabled={O10 || updateModelSettingLoading}
        />
      </Stack>
      <Stack px="4" pb="6" grow overflow="yAuto" scrollbar>
        {selectedTab?.id === "overview" ? (
          <Stack layout="column" gap="4">
            {modelInfo.details ? (
              <SlateNote>{modelInfo.details}</SlateNote>
            ) : null}
            <Stack textSize="sm">
              <Stack layout="column" gap="4">
                {[
                  {
                    label: callback({
                      id: "IzB3v0",
                    }),
                    value: modelInfo.modelID,
                  },
                  {
                    label: callback({
                      id: "aemBRq",
                    }),
                    value:
                      modelInfo.source ||
                      callback({
                        id: "8Tg_JR",
                      }),
                  },
                  {
                    label: callback({
                      id: "KVpqIC",
                    }),
                    value: modelInfo.contextLength
                      ? modelInfo.contextLength.toLocaleString()
                      : "?",
                  },
                  {
                    label: callback({
                      id: "FWZpK9",
                    }),
                    value: modelInfo.apiType,
                  },
                  ...(modelInfo.releaseDate
                    ? [
                        {
                          label: callback({
                            id: "-yA1gj",
                          }),
                          value: modelInfo.releaseDate,
                        },
                      ]
                    : []),
                  ...(modelInfo.knowledgeCutoffDate
                    ? [
                        {
                          label: callback({
                            id: "t1kI6Z",
                          }),
                          value: modelInfo.knowledgeCutoffDate,
                        },
                      ]
                    : []),
                  ...(modelInfo.endpoint && !modelInfo.system
                    ? [
                        {
                          label: callback({
                            id: "RrAETR",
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
                    <Text as="p" tone="body" className="col-span-1">
                      {item.label}
                    </Text>
                    <div className="col-span-2">
                      <Text
                        as="p"
                        weight="medium"
                        tone="strong"
                        className="break-words sm:break-normal"
                      >
                        {item.value}
                      </Text>
                    </div>
                  </ResponsiveGrid>
                ))}
                {showModelPricing ? (
                  <ResponsiveGrid
                    columns={3}
                    gap={4}
                    className="w-full max-w-md"
                  >
                    <Text as="p" tone="body" className="col-span-1">
                      <Trans id="aHCEmh" />
                      <span className="text-[11px]">
                        {" "}
                        <span dir="auto">
                          <Trans id="QRzxq5" />
                        </span>
                      </span>
                    </Text>
                    <MediumBodyText>
                      {modelInfo?.source ? (
                        D10?.prompt || D10?.completion ? (
                          <Stack layout="row" align="center" gap="4">
                            {D10?.prompt
                              ? P10({
                                  price: (1e3 * D10.prompt).toLocaleString(),
                                  label: callback({
                                    id: "jEYe4x",
                                  }),
                                  tooltip: D10?.prompt_tooltip,
                                  id: "input_price",
                                })
                              : null}
                            {D10?.completion
                              ? P10({
                                  price: (
                                    1e3 * D10.completion
                                  ).toLocaleString(),
                                  label: callback({
                                    id: "EgVu-4",
                                  }),
                                  tooltip: D10?.completion_tooltip,
                                  id: "output_price",
                                })
                              : null}
                            {D10?.cache_creation
                              ? P10({
                                  price: (
                                    1e3 * D10.cache_creation
                                  ).toLocaleString(),
                                  label: callback({
                                    id: "apmNUd",
                                  }),
                                  tooltip: D10?.cache_creation_tooltip,
                                  id: "cache_creation_price",
                                })
                              : null}
                            {D10?.cache_read
                              ? P10({
                                  price: (
                                    1e3 * D10.cache_read
                                  ).toLocaleString(),
                                  label: callback({
                                    id: "YCXpaX",
                                  }),
                                  tooltip: D10?.cache_read_tooltip,
                                  id: "cache_read_price",
                                })
                              : null}
                          </Stack>
                        ) : (
                          <Trans id="OJx3wK" />
                        )
                      ) : (
                        <ReactJsxRuntime.Fragment>
                          {modelInfo?.pricePerMillionTokens?.prompt === 0 &&
                          modelInfo?.pricePerMillionTokens?.completion === 0 ? (
                            <Trans id="2POOFK" />
                          ) : modelInfo?.pricePerMillionTokens?.prompt ||
                            modelInfo?.pricePerMillionTokens?.completion ? (
                            <Stack layout="row" align="center" gap="4">
                              {modelInfo?.pricePerMillionTokens?.prompt
                                ? P10({
                                    price:
                                      modelInfo?.pricePerMillionTokens.prompt?.toLocaleString(),
                                    label: callback({
                                      id: "jEYe4x",
                                    }),
                                    id: "input_price",
                                  })
                                : null}
                              {modelInfo?.pricePerMillionTokens?.completion
                                ? P10({
                                    price:
                                      modelInfo.pricePerMillionTokens.completion?.toLocaleString(),
                                    label: callback({
                                      id: "EgVu-4",
                                    }),
                                    id: "output_price",
                                  })
                                : null}
                            </Stack>
                          ) : (
                            <Trans id="OJx3wK" />
                          )}
                        </ReactJsxRuntime.Fragment>
                      )}
                    </MediumBodyText>
                  </ResponsiveGrid>
                ) : null}
                <Stack layout="row" gap="4">
                  <Text as="p" tone="body" className="w-[139px]">
                    <Trans id="PpZkda" />
                  </Text>
                  <ResponsiveGrid
                    columns={{
                      base: 2,
                      "@550": 3,
                    }}
                    gap={2}
                  >
                    {E10.map((item) => {
                      let _Views = item.icon;
                      return (
                        <Stack
                          layout="row"
                          align="center"
                          gap="2"
                          cursor="default"
                          key={item.label}
                        >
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
                                ? callback({
                                    id: "LLMkAZ",
                                  })
                                : callback({
                                    id: "Q6cB11",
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
                        </Stack>
                      );
                    })}
                  </ResponsiveGrid>
                </Stack>
                {L10.length > 0 ? (
                  <Stack layout="row" gap="4">
                    <Text as="p" tone="body" className="w-[139px]">
                      <Trans id="7rAV9D" />
                    </Text>
                    <Stack layout="wrap" gap="2">
                      {L10.map((item) => (
                        <Stack
                          layout="row"
                          align="center"
                          gap="2"
                          cursor="default"
                          key={item.id}
                        >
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
                        </Stack>
                      ))}
                    </Stack>
                  </Stack>
                ) : null}
                {modelInfo.source || modelInfo.system ? null : (
                  <ResponsiveGrid
                    columns={3}
                    gap={4}
                    className="max-w-md w-full"
                  >
                    <Text as="p" tone="body" className="col-span-1">
                      <Trans id="XDMosx" />
                    </Text>
                    <div className="col-span-2">
                      <Button
                        data-element-id="models-detail-json-toggle-button"
                        onClick={() => M10(!A10)}
                        variant="linkAuto"
                        weight="semibold"
                      >
                        {A10 ? <Trans id="OSyEAt" /> : <Trans id="Y6SK9K" />}
                      </Button>
                    </div>
                  </ResponsiveGrid>
                )}
              </Stack>
              {A10 ? (
                <Stack mt="2" position="relative">
                  <button
                    data-element-id="models-detail-copy-json-button"
                    onClick={() => {
                      var value2;
                      value2 = JSON.stringify(modelInfo, null, 2);
                      return void (navigator.clipboard.writeText(value2),
                      S10(true),
                      setTimeout(() => {
                        S10(false);
                      }, 2e3));
                    }}
                    className="absolute top-2 end-2"
                    aria-label={callback({
                      id: "kjMqSj",
                    })}
                  >
                    {N10 ? (
                      <ClipboardCheckIcon className="w-5 h-5 text-green-600 dark:text-green-500" />
                    ) : (
                      <ClipboardIcon className="w-5 h-5" />
                    )}
                  </button>
                  <pre className="text-xs p-3 bg-slate-900/10 dark:bg-white/10 rounded-xl whitespace-pre-wrap w-full overflow-auto">
                    {JSON.stringify(modelInfo, null, 2)}
                  </pre>
                </Stack>
              ) : null}
            </Stack>
          </Stack>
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
