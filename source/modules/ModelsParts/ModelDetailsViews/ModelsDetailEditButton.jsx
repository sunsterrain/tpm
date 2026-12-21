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
import { Row1, Row2, RowStart2 } from "../../components/layout/Row.jsx";
import { ScreenReaderOnly } from "../../components/text/Text.jsx";
import { Column4 } from "../../components/layout/Column.jsx";
import { ModelsDetailJsonToggleButton } from "../../components/buttons/ModelsDetailJsonToggleButton.jsx";
import { ModelsDetailCopyJsonButton } from "../../components/buttons/ModelsDetailCopyJsonButton.jsx";
export function renderModelsDetailEditButton({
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
    <div className="gap-4 py-4 @container bg-slate-50 dark:bg-white/5 flex flex-col sm:h-full w-full rounded-xl">
      <div className="px-4 antialiased">
        <div
          className={joinClassNames(
            "flex justify-between gap-4 flex-wrap items-center",
          )}
        >
          <RowStart2>
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="rounded-small"
            />
            <Row2>
              <span className="text-sm sm:text-base font-semibold">
                {modelInfo.title}
              </span>
              {isDefault ? (
                <div className="cursor-default flex items-center gap-1 ps-1.5 pe-2 py-1 bg-green-100 text-green-700 rounded-full dark:bg-green-500/20 dark:text-green-200">
                  <CheckIcon className="w-4 h-4" />
                  <span className="text-xs font-semibold">
                    <Trans id="ovBPCi" />
                  </span>
                </div>
              ) : null}
            </Row2>
          </RowStart2>
          <Row1>
            {modelInfo.source || modelInfo.system ? null : (
              <Row1>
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
              </Row1>
            )}
            <div className="flex">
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
                      <ScreenReaderOnly>
                        <Trans id="2Tlx3a" />
                      </ScreenReaderOnly>
                      <ChevronDownIcon className="w-5 h-5" />
                    </ThemedButton>
                  </MenuButton>
                  <MenuItems
                    data-element-id="models-detail-multi-default-menu-items"
                    anchor="bottom end"
                    className="z-50 mt-1 ring-1 ring-slate-200 dark:ring-white/[15%] rounded-xl bg-white shadow-lg focus:outline-none p-1 flex flex-col gap-1 dark:bg-[--main-dark-popup-color]"
                  >
                    <MenuItem as={React.Fragment}>
                      <button
                        data-element-id="models-detail-multi-default-toggle-menu-item"
                        onClick={onToggleMultiDefault}
                        className={joinClassNames(
                          "flex items-center gap-2 px-3 py-2 text-sm rounded-lg text-start antialiased transition-colors text-slate-900 dark:text-white",
                          "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20",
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
                      </button>
                    </MenuItem>
                  </MenuItems>
                </Menu>
              ) : null}
            </div>
          </Row1>
        </div>
        <TabBar
          data-element-id="models-detail-tab-list"
          tabList={value}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          disabled={O10 || updateModelSettingLoading}
        />
      </div>
      <div className="px-4 pb-6 flex-1 overflow-y-auto custom-scrollbar">
        {selectedTab?.id === "overview" ? (
          <Column4>
            {modelInfo.details ? (
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {modelInfo.details}
              </div>
            ) : null}
            <div className="text-sm">
              <Column4>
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
                  <div
                    className="w-full max-w-md grid grid-cols-3 gap-4"
                    key={item.label}
                  >
                    <p className="text-slate-600 dark:text-slate-400 col-span-1">
                      {item.label}
                    </p>
                    <div className="col-span-2">
                      <p className="font-medium text-slate-900 dark:text-white break-words sm:break-normal">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
                {showModelPricing ? (
                  <div className="w-full max-w-md grid grid-cols-3 gap-4">
                    <p className="text-slate-600 dark:text-slate-400 col-span-1">
                      <Trans id="aHCEmh" />
                      <span className="text-[11px]">
                        {" "}
                        <span dir="auto">
                          <Trans id="QRzxq5" />
                        </span>
                      </span>
                    </p>
                    <div className="font-medium text-slate-900 dark:text-white">
                      {modelInfo?.source ? (
                        D10?.prompt || D10?.completion ? (
                          <div className="flex items-center gap-4">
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
                          </div>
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
                            <div className="flex items-center gap-4">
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
                            </div>
                          ) : (
                            <Trans id="OJx3wK" />
                          )}
                        </ReactJsxRuntime.Fragment>
                      )}
                    </div>
                  </div>
                ) : null}
                <div className="flex gap-4">
                  <p className="text-slate-600 dark:text-slate-400 w-[139px]">
                    <Trans id="PpZkda" />
                  </p>
                  <div className="grid grid-cols-2 @[550px]:grid-cols-3 gap-2">
                    {E10.map((item) => {
                      let _Views = item.icon;
                      return (
                        <div
                          className="flex items-center gap-2 cursor-default"
                          key={item.label}
                        >
                          <span
                            className={joinClassNames(
                              "p-1 rounded-md",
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
                          </span>
                          <span
                            className={joinClassNames(
                              "text-sm",
                              item.isSupported
                                ? "text-slate-900 dark:text-white"
                                : "text-neutral-400 dark:text-neutral-500",
                            )}
                          >
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {L10.length > 0 ? (
                  <div className="flex gap-4">
                    <p className="text-slate-600 dark:text-slate-400 w-[139px]">
                      <Trans id="7rAV9D" />
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {L10.map((item) => (
                        <div
                          className="flex items-center gap-2 cursor-default"
                          key={item.id}
                        >
                          <span className="p-1 rounded-md bg-green-100 dark:bg-green-800">
                            <img
                              src={item.iconURL}
                              alt={item.name}
                              className="w-3.5 h-3.5 dark:invert"
                            />
                          </span>
                          <span className="text-sm text-slate-900 dark:text-white">
                            {item.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
                {modelInfo.source || modelInfo.system ? null : (
                  <div className="max-w-md w-full grid grid-cols-3 gap-4">
                    <p className="text-slate-600 dark:text-slate-400 col-span-1">
                      <Trans id="XDMosx" />
                    </p>
                    <div className="col-span-2">
                      <ModelsDetailJsonToggleButton onClick={() => M10(!A10)}>
                        {A10 ? <Trans id="OSyEAt" /> : <Trans id="Y6SK9K" />}
                      </ModelsDetailJsonToggleButton>
                    </div>
                  </div>
                )}
              </Column4>
              {A10 ? (
                <div className="mt-2 relative">
                  <ModelsDetailCopyJsonButton
                    onClick={() => {
                      var value2;
                      value2 = JSON.stringify(modelInfo, null, 2);
                      return void (navigator.clipboard.writeText(value2),
                      S10(true),
                      setTimeout(() => {
                        S10(false);
                      }, 2e3));
                    }}
                    aria-label={callback({
                      id: "kjMqSj",
                    })}
                  >
                    {N10 ? (
                      <ClipboardCheckIcon className="w-5 h-5 text-green-600 dark:text-green-500" />
                    ) : (
                      <ClipboardIcon className="w-5 h-5" />
                    )}
                  </ModelsDetailCopyJsonButton>
                  <pre className="text-xs p-3 bg-slate-900/10 dark:bg-white/10 rounded-xl whitespace-pre-wrap w-full overflow-auto">
                    {JSON.stringify(modelInfo, null, 2)}
                  </pre>
                </div>
              ) : null}
            </div>
          </Column4>
        ) : null}
        {extraTabs.map((extraTab) =>
          selectedTab?.id === extraTab.id ? (
            <div key={extraTab.id}>{extraTab.content}</div>
          ) : null,
        )}
      </div>
    </div>
  );
}
