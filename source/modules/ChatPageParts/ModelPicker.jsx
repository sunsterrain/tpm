import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { MinusIcon } from "../icons/MinusIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import * as React from "react";
import {
  EMPTY_MODEL_IDS,
  useDismissedNewModelIDs,
  useModelPresets,
  ModelPickerSearchInputView,
} from "../ChatPage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { ModelCapabilityIndicators } from "../providers/ModelCapabilityIndicators.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { filterByTitleSearch, joinClassNames } from "../ChatUtilities.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { i18n } from "@lingui/core";
import {
  MenuItem,
  Menu,
  MenuButton,
  MenuItems,
  Transition,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ModelSettingsPresetNameInputView } from "./ModelSettingsPresetNameInputView.jsx";
export function createModelPicker() {
  return React.memo(function ({
    fallbackModelIcon,
    allowChangeModel,
    isNewChat,
    onModelSettingsClick,
    onGlobalModelSettingsClick,
    selectedMultimodelIDs = EMPTY_MODEL_IDS,
    showMultiModelSelection = false,
    onModelsSelected,
  }) {
    let [dismissedNewModelIDs, setDismissedNewModelIDs] =
        useDismissedNewModelIDs([]),
      [modelPresets, setModelPresets] = useModelPresets([]),
      { allModels, setUserInstalledModelIDs } = InstalledModelsHook(),
      p = React.useMemo(
        () => allModels.filter((e) => e.installed),
        [allModels],
      ),
      b = React.useMemo(
        () =>
          allModels.filter(
            (e) =>
              e.new && !e.installed && !dismissedNewModelIDs.includes(e.id),
          ),
        [allModels, dismissedNewModelIDs],
      ),
      [j, v] = React.useState(""),
      w = React.useMemo(
        () => (Array.isArray(modelPresets) ? modelPresets : []),
        [modelPresets],
      ),
      y = React.useMemo(() => {
        let e = new Set(selectedMultimodelIDs);
        return e.size <= 1
          ? null
          : w.find((t) => {
              let s = Array.isArray(t?.modelIDs) ? t.modelIDs : [];
              return s.length === e.size && s.every((t) => e.has(t));
            });
      }, [w, selectedMultimodelIDs]),
      k = () => {
        let e = Array.from(new Set(selectedMultimodelIDs));
        e.length <= 1 ||
          setModelPresets((t) => {
            let s = Array.isArray(t) ? t : [],
              a = s.length + 1;
            return [
              ...s,
              {
                id: `preset_${Date.now()}`,
                name: i18n._({
                  id: "eew1Oi",
                  values: {
                    nextPresetNumber: a,
                  },
                }),
                modelIDs: e,
              },
            ];
          });
      },
      N = React.useMemo(() => filterByTitleSearch(p, j), [p, j]),
      C = React.useMemo(
        () => allModels.filter((e) => selectedMultimodelIDs.includes(e.id)),
        [allModels, selectedMultimodelIDs],
      ),
      _ = (e, { showNewBadge, showDismiss } = {}) => (
        <MenuItem key={e.id}>
          <div
            data-element-id="model-picker-menu-item"
            data-element-key={e.id}
            onClick={() => {
              onModelsSelected?.([e.id]);
            }}
            className="group data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between px-2 py-2.5 sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
          >
            <div className="flex items-center justify-start gap-2 min-w-0">
              <div
                title={e.title}
                className="flex items-center justify-start gap-2 min-w-0"
              >
                <ModelAndProviderIcons
                  model={e.id}
                  defaultURL={e.iconUrl}
                  size="size6"
                />
                <p title={e.title} className="truncate">
                  {e.title}
                </p>
                {e.new && showNewBadge ? (
                  <span className="text-xs font-semibold text-green-500">
                    <Trans id="p6NueD" />
                  </span>
                ) : null}
              </div>
            </div>
            <div className="group flex items-center justify-center gap-3">
              {showDismiss ? (
                <div
                  className="relative flex"
                  data-tooltip-id="global"
                  data-tooltip-content={i18n._({
                    id: "oGCy-V",
                  })}
                >
                  <button
                    data-element-id="model-picker-dismiss-model-button"
                    aria-label={i18n._({
                      id: "LHvIwl",
                      values: {
                        0: e.title,
                      },
                    })}
                    className="peer absolute end-0 top-0 flex opacity-0 pointer-events-none [@media(hover:none)]:static [@media(hover:none)]:opacity-100 [@media(hover:none)]:pointer-events-auto pointer-fine:group-hover:static pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:pointer-events-auto focus:static focus:opacity-100 focus:pointer-events-auto justify-center items-center focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20  text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
                    onClick={(t) => {
                      t.stopPropagation();
                      e.new &&
                        setDismissedNewModelIDs((t) =>
                          Array.from(new Set([...(t || []), e.id])),
                        );
                      e.installed &&
                        setUserInstalledModelIDs((t) =>
                          t.filter((t) => t !== e.id),
                        );
                    }}
                  >
                    <CloseIcon className="w-4 h-4" />
                  </button>
                  <div className="[@media(hover:none)]:hidden pointer-fine:group-hover:hidden peer-focus:hidden">
                    <ModelCapabilityIndicators modelInfo={e} />
                  </div>
                </div>
              ) : (
                <ModelCapabilityIndicators modelInfo={e} />
              )}
              {showMultiModelSelection ? (
                <button
                  data-element-id="model-picker-add-to-selection-button"
                  aria-label={i18n._({
                    id: "idM8Hu",
                    values: {
                      0: e.title,
                    },
                  })}
                  data-tooltip-id="global"
                  data-tooltip-content={
                    selectedMultimodelIDs.length > 1
                      ? void 0
                      : i18n._({
                          id: "PGA9Wi",
                        })
                  }
                  className="ring-1 ring-slate-400 dark:ring-slate-600 justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20  text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
                  onClick={(t) => {
                    t.stopPropagation();
                    onModelsSelected?.([...selectedMultimodelIDs, e.id]);
                  }}
                >
                  <PlusIcon className="w-4 h-4" />
                </button>
              ) : null}
            </div>
          </div>
        </MenuItem>
      );
    return (
      <Menu as="div" className="sm:relative">
        {({ open }) => (
          <ReactJsxRuntime.Fragment>
            <MenuButton
              data-element-id="model-picker-menu-button"
              aria-label={i18n._({
                id: "tZk12G",
              })}
              className={joinClassNames(
                open
                  ? "dark:bg-white/20 bg-slate-900/20"
                  : "dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25",
                "dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 gap-x-1.5 cursor-default inline-flex items-center justify-center p-2 rounded-lg transition-colors",
              )}
            >
              {C.length <= 1 ? (
                <ReactJsxRuntime.Fragment>
                  <ModelAndProviderIcons
                    size="size6"
                    model={C[0]?.id}
                    defaultURL={C[0]?.iconUrl || fallbackModelIcon}
                  />
                  {C[0]?.title ? (
                    <span className="leading-tight hidden @[430px]/chat-composer:block @[430px]/chat-composer:max-w-[110px] dark:text-white text-slate-900 text-sm truncate @[500px]/chat-composer:max-w-[150px] @[1500px]/chat-composer:max-w-[200px]">
                      {C[0].title}
                    </span>
                  ) : null}
                  <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" />
                </ReactJsxRuntime.Fragment>
              ) : (
                <div className="flex items-center justify-center ps-4 gap-x-1.5">
                  {C.slice(0, 3).map((t) => (
                    <div className="-ms-4" key={t.id}>
                      <ModelAndProviderIcons
                        size="size6"
                        model={t.id}
                        defaultURL={t.iconUrl || fallbackModelIcon}
                      />
                    </div>
                  ))}
                  {C.length > 3 ? (
                    <span className="font-normal text-sm">+{C.length - 3}</span>
                  ) : null}
                  <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" />
                </div>
              )}
            </MenuButton>
            <Transition
              as={React.Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <MenuItems
                data-element-id="model-picker-menu"
                modal={false}
                anchor="top start"
                className={joinClassNames(
                  p.length > 7 && allowChangeModel
                    ? "h-[calc(100vh-250px)]"
                    : "h-auto",
                  "[--anchor-padding:1rem] [--anchor-max-height:450px] sm:[--anchor-max-height:600px] mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] start-0 sm:start-auto absolute top-full z-50 w-[calc(100vw-2rem)] sm:w-[380px] rounded-xl bg-white shadow-lg focus:outline-none",
                )}
              >
                <div className="text-slate-900 dark:text-white h-full flex flex-col gap-2">
                  {C?.length > 0 ? (
                    <div className="pt-2 pb-3 border-b border-slate-200 dark:border-slate-700 custom-scrollbar overflow-y-auto max-h-[150px] flex-none flex flex-col gap-2.5">
                      {selectedMultimodelIDs.length > 1 ? (
                        <div className="px-2">
                          <ModelSettingsPresetNameInputView
                            existingPreset={y}
                            onSave={k}
                            onRename={(e) => {
                              var t;
                              let s;
                              if (y) {
                                t = y.id;
                                (s = e.trim()) &&
                                  setModelPresets((e) =>
                                    (Array.isArray(e) ? e : []).map((e) =>
                                      e.id === t
                                        ? {
                                            ...e,
                                            name: s,
                                          }
                                        : e,
                                    ),
                                  );
                              }
                            }}
                          />
                        </div>
                      ) : null}
                      {C.map((e) => (
                        <div
                          className="flex items-center justify-between gap-2"
                          key={e.id}
                        >
                          <div
                            title={e.title}
                            className="ps-2 flex items-center justify-start gap-2 min-w-0 cursor-default"
                            data-tooltip-id="global"
                            data-tooltip-content={e.title}
                          >
                            <ModelAndProviderIcons
                              model={e.id}
                              defaultURL={e.iconUrl}
                              size="size6"
                            />
                            <p
                              title={e.title}
                              className="text-base truncate font-semibold leading-tight"
                            >
                              {e.title}
                            </p>
                          </div>
                          <div className="pe-2 flex items-center gap-3">
                            <ModelCapabilityIndicators modelInfo={e} />
                            {C.length > 1 ? (
                              <button
                                data-element-id="model-picker-selected-model-remove-button"
                                data-element-key={e.id}
                                className="ring-1 ring-slate-400 dark:ring-slate-600 justify-center items-center focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20  text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
                                onClick={() => {
                                  onModelsSelected?.(
                                    selectedMultimodelIDs.filter(
                                      (t) => t !== e.id,
                                    ),
                                  );
                                }}
                                aria-label={i18n._({
                                  id: "w61W3L",
                                  values: {
                                    0: e.title,
                                  },
                                })}
                              >
                                <MinusIcon className="w-4 h-4" />
                              </button>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {allowChangeModel ? (
                    <div className="pb-2 border-b border-slate-200 dark:border-slate-700 flex flex-col gap-2 flex-1 min-h-0">
                      {p?.length > 7 ? (
                        <div className="flex-none">
                          <ModelPickerSearchInputView value={j} onChange={v} />
                        </div>
                      ) : null}
                      <div className="overflow-y-auto custom-scrollbar flex-1">
                        {!j && w.length > 0 ? (
                          <div>
                            <div className="px-2 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                              <Trans id="cE194A" />
                            </div>
                            {w.map((e) => (
                              <MenuItem key={e.id}>
                                {({ close }) => (
                                  <div
                                    data-element-id="model-picker-preset-item"
                                    data-element-key={e.id}
                                    className="group data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between px-2 py-2.5 sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                    onClick={() => {
                                      onModelsSelected?.(e.modelIDs);
                                      close();
                                    }}
                                  >
                                    <div className="flex items-center justify-start gap-2 min-w-0 text-start flex-1">
                                      <div className="flex items-center flex-none">
                                        {(e.modelIDs || [])
                                          .map((e) =>
                                            allModels.find((t) => t.id === e),
                                          )
                                          .filter(Boolean)
                                          .slice(0, 8)
                                          .map((e, t) => (
                                            <span
                                              data-tooltip-id="global"
                                              data-tooltip-content={e.title}
                                              className={t > 0 ? "-ms-2" : ""}
                                              key={e.id}
                                            >
                                              <ModelAndProviderIcons
                                                model={e.id}
                                                defaultURL={e.iconUrl}
                                                size="size6"
                                              />
                                            </span>
                                          ))}
                                        {e.modelIDs?.length > 8 ? (
                                          <span className="text-xs text-slate-600 dark:text-slate-400 ms-1">
                                            +{e.modelIDs.length - 8}
                                          </span>
                                        ) : null}
                                      </div>
                                      <span className="truncate text-start">
                                        {e.name}
                                      </span>
                                    </div>
                                    <button
                                      data-element-id="model-picker-preset-remove-button"
                                      type="button"
                                      className="flex justify-center items-center focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20 text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
                                      data-tooltip-id="global"
                                      data-tooltip-content={i18n._({
                                        id: "BcUx6b",
                                      })}
                                      onClick={(t) => {
                                        var s;
                                        t.stopPropagation();
                                        s = e.id;
                                        setModelPresets((e) =>
                                          (Array.isArray(e) ? e : []).filter(
                                            (e) => e.id !== s,
                                          ),
                                        );
                                      }}
                                      aria-label={i18n._({
                                        id: "BcUx6b",
                                      })}
                                    >
                                      <CloseIcon className="w-4 h-4" />
                                    </button>
                                  </div>
                                )}
                              </MenuItem>
                            ))}
                            <div className="my-2 border-t border-slate-200 dark:border-slate-700" />
                          </div>
                        ) : null}
                        {b.length > 0 && !j && (
                          <div>
                            <div className="px-2 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                              <Trans id="LxJO-r" />
                            </div>
                            {b.map((e) =>
                              _(e, {
                                showNewBadge: true,
                                showDismiss: true,
                              }),
                            )}
                            <div className="my-2 border-t border-slate-200 dark:border-slate-700" />
                          </div>
                        )}
                        {N.filter(
                          (e) => !selectedMultimodelIDs.includes(e.id),
                        ).map((e) => _(e))}
                        {j && 0 === N.length ? (
                          <div className="text-sm text-center text-slate-600 dark:text-slate-400 py-4">
                            <Trans
                              id="Yntv37"
                              values={{
                                searchKeyword: j,
                              }}
                            />
                          </div>
                        ) : null}
                        {0 === p.length ? (
                          <MenuItem disabled={true} key="no-models">
                            <div
                              data-element-id="model-picker-no-models-item"
                              className="text-sm text-center text-slate-600 dark:text-slate-400 py-2"
                              onClick={() => {}}
                            >
                              <Trans id="6mBsKp" />
                            </div>
                          </MenuItem>
                        ) : C?.length === p?.length ? (
                          <div className="text-sm text-center text-slate-600 dark:text-slate-400 py-2">
                            <Trans id="5oRr4Y" />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                  <MenuItem>
                    <button
                      data-element-id="model-picker-model-settings-button"
                      className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-base sm:text-sm flex items-center gap-2 truncate px-2 py-2.5 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                      onClick={() => {
                        isNewChat
                          ? onGlobalModelSettingsClick()
                          : onModelSettingsClick();
                      }}
                    >
                      <span className="flex items-center justify-center w-[24px] h-[24px]">
                        <SettingsGearIcon className="w-5 h-5" />
                      </span>
                      {isNewChat ? (
                        <div className="truncate">
                          <Trans id="ILNnQb" />
                        </div>
                      ) : (
                        <div className="truncate">
                          <Trans id="JIuCwL" />
                        </div>
                      )}
                    </button>
                  </MenuItem>
                </div>
              </MenuItems>
            </Transition>
          </ReactJsxRuntime.Fragment>
        )}
      </Menu>
    );
  });
}
