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
export function renderModelsDetailEditButton({
  modelInfo,
  isDefault,
  onEdit,
  b,
  O,
  updateModelSettingLoading,
  T,
  onDelete,
  U,
  onSetDefault,
  showAddMultipleModelsAsDefault,
  multiModelsSelected,
  onToggleMultiDefault,
  v,
  selectedTab,
  setSelectedTab,
  showModelPricing,
  D,
  P,
  E,
  L,
  M,
  A,
  S,
  N,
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
          <div className="flex items-center justify-start gap-2">
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="rounded-small"
            />
            <div className="flex items-center gap-2">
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
            </div>
          </div>
          <div className="flex items-center gap-1">
            {modelInfo.source || modelInfo.system ? null : (
              <div className="flex items-center gap-1">
                <button
                  data-element-id="models-detail-edit-button"
                  onClick={onEdit}
                  type="submit"
                  className={joinClassNames("w-10", detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={b({
                    id: "ePK91l",
                  })}
                  disabled={O || updateModelSettingLoading}
                >
                  <EditPencilIcon className="w-5 h-5" />
                </button>
                <button
                  data-element-id="models-detail-duplicate-button"
                  disabled={O || updateModelSettingLoading}
                  onClick={T}
                  className={joinClassNames("w-10", detailEditButtonClasses)}
                  data-tooltip-id="global"
                  data-tooltip-content={b({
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
                  data-tooltip-content={b({
                    id: "cnGeoo",
                  })}
                  disabled={O || updateModelSettingLoading}
                >
                  <TrashIcon className="w-5 h-5" />
                </ConfirmationButton>
              </div>
            )}
            <div className="flex">
              {U ? (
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
                  disabled={O || updateModelSettingLoading}
                  data-tooltip-id="global"
                  data-tooltip-content={b({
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
              {U && showAddMultipleModelsAsDefault ? (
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
                      disabled={O || updateModelSettingLoading}
                      theme="slate"
                      size="size10"
                      className="w-fit whitespace-nowrap rounded-s-none !px-3"
                    >
                      <span className="sr-only">
                        <Trans id="2Tlx3a" />
                      </span>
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
          </div>
        </div>
        <TabBar
          data-element-id="models-detail-tab-list"
          tabList={v}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          disabled={O || updateModelSettingLoading}
        />
      </div>
      <div className="px-4 pb-6 flex-1 overflow-y-auto custom-scrollbar">
        {selectedTab?.id === "overview" ? (
          <div className="flex flex-col gap-4">
            {modelInfo.details ? (
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {modelInfo.details}
              </div>
            ) : null}
            <div className="text-sm">
              <div className="flex flex-col gap-4">
                {[
                  {
                    label: b({
                      id: "IzB3v0",
                    }),
                    value: modelInfo.modelID,
                  },
                  {
                    label: b({
                      id: "aemBRq",
                    }),
                    value:
                      modelInfo.source ||
                      b({
                        id: "8Tg_JR",
                      }),
                  },
                  {
                    label: b({
                      id: "KVpqIC",
                    }),
                    value: modelInfo.contextLength
                      ? modelInfo.contextLength.toLocaleString()
                      : "?",
                  },
                  {
                    label: b({
                      id: "FWZpK9",
                    }),
                    value: modelInfo.apiType,
                  },
                  ...(modelInfo.releaseDate
                    ? [
                        {
                          label: b({
                            id: "-yA1gj",
                          }),
                          value: modelInfo.releaseDate,
                        },
                      ]
                    : []),
                  ...(modelInfo.knowledgeCutoffDate
                    ? [
                        {
                          label: b({
                            id: "t1kI6Z",
                          }),
                          value: modelInfo.knowledgeCutoffDate,
                        },
                      ]
                    : []),
                  ...(modelInfo.endpoint && !modelInfo.system
                    ? [
                        {
                          label: b({
                            id: "RrAETR",
                          }),
                          value: modelInfo.endpoint,
                        },
                      ]
                    : []),
                ].map((e) => (
                  <div
                    className="w-full max-w-md grid grid-cols-3 gap-4"
                    key={e.label}
                  >
                    <p className="text-slate-600 dark:text-slate-400 col-span-1">
                      {e.label}
                    </p>
                    <div className="col-span-2">
                      <p className="font-medium text-slate-900 dark:text-white break-words sm:break-normal">
                        {e.value}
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
                        D?.prompt || D?.completion ? (
                          <div className="flex items-center gap-4">
                            {D?.prompt
                              ? P({
                                  price: (1e3 * D.prompt).toLocaleString(),
                                  label: b({
                                    id: "jEYe4x",
                                  }),
                                  tooltip: D?.prompt_tooltip,
                                  id: "input_price",
                                })
                              : null}
                            {D?.completion
                              ? P({
                                  price: (1e3 * D.completion).toLocaleString(),
                                  label: b({
                                    id: "EgVu-4",
                                  }),
                                  tooltip: D?.completion_tooltip,
                                  id: "output_price",
                                })
                              : null}
                            {D?.cache_creation
                              ? P({
                                  price: (
                                    1e3 * D.cache_creation
                                  ).toLocaleString(),
                                  label: b({
                                    id: "apmNUd",
                                  }),
                                  tooltip: D?.cache_creation_tooltip,
                                  id: "cache_creation_price",
                                })
                              : null}
                            {D?.cache_read
                              ? P({
                                  price: (1e3 * D.cache_read).toLocaleString(),
                                  label: b({
                                    id: "YCXpaX",
                                  }),
                                  tooltip: D?.cache_read_tooltip,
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
                                ? P({
                                    price:
                                      modelInfo?.pricePerMillionTokens.prompt?.toLocaleString(),
                                    label: b({
                                      id: "jEYe4x",
                                    }),
                                    id: "input_price",
                                  })
                                : null}
                              {modelInfo?.pricePerMillionTokens?.completion
                                ? P({
                                    price:
                                      modelInfo.pricePerMillionTokens.completion?.toLocaleString(),
                                    label: b({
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
                    {E.map((e) => {
                      let _Views = e.icon;
                      return (
                        <div
                          className="flex items-center gap-2 cursor-default"
                          key={e.label}
                        >
                          <span
                            className={joinClassNames(
                              "p-1 rounded-md",
                              e.isSupported
                                ? "bg-blue-100 text-blue-600 dark:bg-blue-800 dark:text-blue-200"
                                : "bg-neutral-200 text-neutral-400 dark:bg-neutral-600",
                            )}
                            aria-label={
                              e.isSupported
                                ? b({
                                    id: "LLMkAZ",
                                  })
                                : b({
                                    id: "Q6cB11",
                                  })
                            }
                          >
                            {e.isSupported ? (
                              <_Views className="w-3.5 h-3.5" />
                            ) : (
                              <CloseIcon className="w-3.5 h-3.5" />
                            )}
                          </span>
                          <span
                            className={joinClassNames(
                              "text-sm",
                              e.isSupported
                                ? "text-slate-900 dark:text-white"
                                : "text-neutral-400 dark:text-neutral-500",
                            )}
                          >
                            {e.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {L.length > 0 ? (
                  <div className="flex gap-4">
                    <p className="text-slate-600 dark:text-slate-400 w-[139px]">
                      <Trans id="7rAV9D" />
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {L.map((e) => (
                        <div
                          className="flex items-center gap-2 cursor-default"
                          key={e.id}
                        >
                          <span className="p-1 rounded-md bg-green-100 dark:bg-green-800">
                            <img
                              src={e.iconURL}
                              alt={e.name}
                              className="w-3.5 h-3.5 dark:invert"
                            />
                          </span>
                          <span className="text-sm text-slate-900 dark:text-white">
                            {e.name}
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
                      <button
                        data-element-id="models-detail-json-toggle-button"
                        onClick={() => M(!A)}
                        className="text-blue-600 hover:underline font-semibold dark:text-blue-500"
                      >
                        {A ? <Trans id="OSyEAt" /> : <Trans id="Y6SK9K" />}
                      </button>
                    </div>
                  </div>
                )}
              </div>
              {A ? (
                <div className="mt-2 relative">
                  <button
                    data-element-id="models-detail-copy-json-button"
                    onClick={() => {
                      var e;
                      e = JSON.stringify(modelInfo, null, 2);
                      return void (navigator.clipboard.writeText(e),
                      S(true),
                      setTimeout(() => {
                        S(false);
                      }, 2e3));
                    }}
                    className="absolute top-2 end-2"
                    aria-label={b({
                      id: "kjMqSj",
                    })}
                  >
                    {N ? (
                      <ClipboardCheckIcon className="w-5 h-5 text-green-600 dark:text-green-500" />
                    ) : (
                      <ClipboardIcon className="w-5 h-5" />
                    )}
                  </button>
                  <pre className="text-xs p-3 bg-slate-900/10 dark:bg-white/10 rounded-xl whitespace-pre-wrap w-full overflow-auto">
                    {JSON.stringify(modelInfo, null, 2)}
                  </pre>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
        {extraTabs.map((e) =>
          selectedTab?.id === e.id ? <div key={e.id}>{e.content}</div> : null,
        )}
      </div>
    </div>
  );
}
