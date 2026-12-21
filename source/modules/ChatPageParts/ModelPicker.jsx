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
import { ModelPickerMenuItem } from "../components/layout/ModelPickerMenuItem.jsx";
import { ModelPickerDismissModelButton } from "../components/buttons/ModelPickerDismissModelButton.jsx";
import { ModelPickerAddToSelectionButton } from "../components/buttons/ModelPickerAddToSelectionButton.jsx";
import { RowBetween2 } from "../components/layout/Row.jsx";
import { ModelPickerSelectedModelRemoveButton } from "../components/buttons/ModelPickerSelectedModelRemoveButton.jsx";
import { ModelPickerPresetItem } from "../components/layout/ModelPickerPresetItem.jsx";
import { ModelPickerPresetRemoveButton } from "../components/buttons/ModelPickerPresetRemoveButton.jsx";
import { ModelPickerNoModelsItem } from "../components/layout/ModelPickerNoModelsItem.jsx";
import { ModelPickerModelSettingsButton } from "../components/buttons/ModelPickerModelSettingsButton.jsx";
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
      list = React.useMemo(
        () => allModels.filter((allModel) => allModel.installed),
        [allModels],
      ),
      items = React.useMemo(
        () =>
          allModels.filter(
            (allModel) =>
              allModel.new &&
              !allModel.installed &&
              !dismissedNewModelIDs.includes(allModel.id),
          ),
        [allModels, dismissedNewModelIDs],
      ),
      [value, setValue] = React.useState(""),
      items2 = React.useMemo(
        () => (Array.isArray(modelPresets) ? modelPresets : []),
        [modelPresets],
      ),
      existingPreset = React.useMemo(() => {
        let set = new Set(selectedMultimodelIDs);
        return set.size <= 1
          ? null
          : items2.find((item) => {
              let items3 = Array.isArray(item?.modelIDs) ? item.modelIDs : [];
              return (
                items3.length === set.size &&
                items3.every((item2) => set.has(item2))
              );
            });
      }, [items2, selectedMultimodelIDs]),
      handleSave = () => {
        let array = Array.from(new Set(selectedMultimodelIDs));
        array.length <= 1 ||
          setModelPresets((previousModelPresets) => {
            let items3 = Array.isArray(previousModelPresets)
                ? previousModelPresets
                : [],
              amount = items3.length + 1;
            return [
              ...items3,
              {
                id: `preset_${Date.now()}`,
                name: i18n._({
                  id: "eew1Oi",
                  values: {
                    nextPresetNumber: amount,
                  },
                }),
                modelIDs: array,
              },
            ];
          });
      },
      items4 = React.useMemo(
        () => filterByTitleSearch(list, value),
        [list, value],
      ),
      items5 = React.useMemo(
        () =>
          allModels.filter((allModel) =>
            selectedMultimodelIDs.includes(allModel.id),
          ),
        [allModels, selectedMultimodelIDs],
      ),
      _ = (value2, { showNewBadge, showDismiss } = {}) => (
        <MenuItem key={value2.id}>
          <ModelPickerMenuItem
            data-element-key={value2.id}
            onClick={() => {
              onModelsSelected?.([value2.id]);
            }}
          >
            <div className="flex items-center justify-start gap-2 min-w-0">
              <div
                title={value2.title}
                className="flex items-center justify-start gap-2 min-w-0"
              >
                <ModelAndProviderIcons
                  model={value2.id}
                  defaultURL={value2.iconUrl}
                  size="size6"
                />
                <p title={value2.title} className="truncate">
                  {value2.title}
                </p>
                {value2.new && showNewBadge ? (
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
                  <ModelPickerDismissModelButton
                    aria-label={i18n._({
                      id: "LHvIwl",
                      values: {
                        0: value2.title,
                      },
                    })}
                    onClick={(event) => {
                      event.stopPropagation();
                      value2.new &&
                        setDismissedNewModelIDs(
                          (previousDismissedNewModelIDs) =>
                            Array.from(
                              new Set([
                                ...(previousDismissedNewModelIDs || []),
                                value2.id,
                              ]),
                            ),
                        );
                      value2.installed &&
                        setUserInstalledModelIDs(
                          (previousUserInstalledModelIDs) =>
                            previousUserInstalledModelIDs.filter(
                              (previousUserInstalledModelID) =>
                                previousUserInstalledModelID !== value2.id,
                            ),
                        );
                    }}
                  >
                    <CloseIcon className="w-4 h-4" />
                  </ModelPickerDismissModelButton>
                  <div className="[@media(hover:none)]:hidden pointer-fine:group-hover:hidden peer-focus:hidden">
                    <ModelCapabilityIndicators modelInfo={value2} />
                  </div>
                </div>
              ) : (
                <ModelCapabilityIndicators modelInfo={value2} />
              )}
              {showMultiModelSelection ? (
                <ModelPickerAddToSelectionButton
                  aria-label={i18n._({
                    id: "idM8Hu",
                    values: {
                      0: value2.title,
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
                  onClick={(event) => {
                    event.stopPropagation();
                    onModelsSelected?.([...selectedMultimodelIDs, value2.id]);
                  }}
                >
                  <PlusIcon className="w-4 h-4" />
                </ModelPickerAddToSelectionButton>
              ) : null}
            </div>
          </ModelPickerMenuItem>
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
              {items5.length <= 1 ? (
                <ReactJsxRuntime.Fragment>
                  <ModelAndProviderIcons
                    size="size6"
                    model={items5[0]?.id}
                    defaultURL={items5[0]?.iconUrl || fallbackModelIcon}
                  />
                  {items5[0]?.title ? (
                    <span className="leading-tight hidden @[430px]/chat-composer:block @[430px]/chat-composer:max-w-[110px] dark:text-white text-slate-900 text-sm truncate @[500px]/chat-composer:max-w-[150px] @[1500px]/chat-composer:max-w-[200px]">
                      {items5[0].title}
                    </span>
                  ) : null}
                  <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" />
                </ReactJsxRuntime.Fragment>
              ) : (
                <div className="flex items-center justify-center ps-4 gap-x-1.5">
                  {items5.slice(0, 3).map((item) => (
                    <div className="-ms-4" key={item.id}>
                      <ModelAndProviderIcons
                        size="size6"
                        model={item.id}
                        defaultURL={item.iconUrl || fallbackModelIcon}
                      />
                    </div>
                  ))}
                  {items5.length > 3 ? (
                    <span className="font-normal text-sm">
                      +{items5.length - 3}
                    </span>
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
                  list.length > 7 && allowChangeModel
                    ? "h-[calc(100vh-250px)]"
                    : "h-auto",
                  "[--anchor-padding:1rem] [--anchor-max-height:450px] sm:[--anchor-max-height:600px] mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] start-0 sm:start-auto absolute top-full z-50 w-[calc(100vw-2rem)] sm:w-[380px] rounded-xl bg-white shadow-lg focus:outline-none",
                )}
              >
                <div className="text-slate-900 dark:text-white h-full flex flex-col gap-2">
                  {items5?.length > 0 ? (
                    <div className="pt-2 pb-3 border-b border-slate-200 dark:border-slate-700 custom-scrollbar overflow-y-auto max-h-[150px] flex-none flex flex-col gap-2.5">
                      {selectedMultimodelIDs.length > 1 ? (
                        <div className="px-2">
                          <ModelSettingsPresetNameInputView
                            existingPreset={existingPreset}
                            onSave={handleSave}
                            onRename={(event) => {
                              var id;
                              let value2;
                              if (existingPreset) {
                                id = existingPreset.id;
                                (value2 = event.trim()) &&
                                  setModelPresets((previousModelPresets) =>
                                    (Array.isArray(previousModelPresets)
                                      ? previousModelPresets
                                      : []
                                    ).map((item) =>
                                      item.id === id
                                        ? {
                                            ...item,
                                            name: value2,
                                          }
                                        : item,
                                    ),
                                  );
                              }
                            }}
                          />
                        </div>
                      ) : null}
                      {items5.map((item) => (
                        <RowBetween2 key={item.id}>
                          <div
                            title={item.title}
                            className="ps-2 flex items-center justify-start gap-2 min-w-0 cursor-default"
                            data-tooltip-id="global"
                            data-tooltip-content={item.title}
                          >
                            <ModelAndProviderIcons
                              model={item.id}
                              defaultURL={item.iconUrl}
                              size="size6"
                            />
                            <p
                              title={item.title}
                              className="text-base truncate font-semibold leading-tight"
                            >
                              {item.title}
                            </p>
                          </div>
                          <div className="pe-2 flex items-center gap-3">
                            <ModelCapabilityIndicators modelInfo={item} />
                            {items5.length > 1 ? (
                              <ModelPickerSelectedModelRemoveButton
                                data-element-key={item.id}
                                onClick={() => {
                                  onModelsSelected?.(
                                    selectedMultimodelIDs.filter(
                                      (selectedMultimodelID) =>
                                        selectedMultimodelID !== item.id,
                                    ),
                                  );
                                }}
                                aria-label={i18n._({
                                  id: "w61W3L",
                                  values: {
                                    0: item.title,
                                  },
                                })}
                              >
                                <MinusIcon className="w-4 h-4" />
                              </ModelPickerSelectedModelRemoveButton>
                            ) : null}
                          </div>
                        </RowBetween2>
                      ))}
                    </div>
                  ) : null}
                  {allowChangeModel ? (
                    <div className="pb-2 border-b border-slate-200 dark:border-slate-700 flex flex-col gap-2 flex-1 min-h-0">
                      {list?.length > 7 ? (
                        <div className="flex-none">
                          <ModelPickerSearchInputView
                            value={value}
                            onChange={setValue}
                          />
                        </div>
                      ) : null}
                      <div className="overflow-y-auto custom-scrollbar flex-1">
                        {!value && items2.length > 0 ? (
                          <div>
                            <div className="px-2 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                              <Trans id="cE194A" />
                            </div>
                            {items2.map((item) => (
                              <MenuItem key={item.id}>
                                {({ close }) => (
                                  <ModelPickerPresetItem
                                    data-element-key={item.id}
                                    onClick={() => {
                                      onModelsSelected?.(item.modelIDs);
                                      close();
                                    }}
                                  >
                                    <div className="flex items-center justify-start gap-2 min-w-0 text-start flex-1">
                                      <div className="flex items-center flex-none">
                                        {(item.modelIDs || [])
                                          .map((item2) =>
                                            allModels.find(
                                              (allModel) =>
                                                allModel.id === item2,
                                            ),
                                          )
                                          .filter(Boolean)
                                          .slice(0, 8)
                                          .map((item2, index) => (
                                            <span
                                              data-tooltip-id="global"
                                              data-tooltip-content={item2.title}
                                              className={
                                                index > 0 ? "-ms-2" : ""
                                              }
                                              key={item2.id}
                                            >
                                              <ModelAndProviderIcons
                                                model={item2.id}
                                                defaultURL={item2.iconUrl}
                                                size="size6"
                                              />
                                            </span>
                                          ))}
                                        {item.modelIDs?.length > 8 ? (
                                          <span className="text-xs text-slate-600 dark:text-slate-400 ms-1">
                                            +{item.modelIDs.length - 8}
                                          </span>
                                        ) : null}
                                      </div>
                                      <span className="truncate text-start">
                                        {item.name}
                                      </span>
                                    </div>
                                    <ModelPickerPresetRemoveButton
                                      type="button"
                                      data-tooltip-id="global"
                                      data-tooltip-content={i18n._({
                                        id: "BcUx6b",
                                      })}
                                      onClick={(event) => {
                                        var id;
                                        event.stopPropagation();
                                        id = item.id;
                                        setModelPresets(
                                          (previousModelPresets) =>
                                            (Array.isArray(previousModelPresets)
                                              ? previousModelPresets
                                              : []
                                            ).filter(
                                              (item2) => item2.id !== id,
                                            ),
                                        );
                                      }}
                                      aria-label={i18n._({
                                        id: "BcUx6b",
                                      })}
                                    >
                                      <CloseIcon className="w-4 h-4" />
                                    </ModelPickerPresetRemoveButton>
                                  </ModelPickerPresetItem>
                                )}
                              </MenuItem>
                            ))}
                            <div className="my-2 border-t border-slate-200 dark:border-slate-700" />
                          </div>
                        ) : null}
                        {items.length > 0 && !value && (
                          <div>
                            <div className="px-2 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                              <Trans id="LxJO-r" />
                            </div>
                            {items.map((item) =>
                              _(item, {
                                showNewBadge: true,
                                showDismiss: true,
                              }),
                            )}
                            <div className="my-2 border-t border-slate-200 dark:border-slate-700" />
                          </div>
                        )}
                        {items4
                          .filter(
                            (item) => !selectedMultimodelIDs.includes(item.id),
                          )
                          .map((item) => _(item))}
                        {value && 0 === items4.length ? (
                          <div className="text-sm text-center text-slate-600 dark:text-slate-400 py-4">
                            <Trans
                              id="Yntv37"
                              values={{
                                searchKeyword: value,
                              }}
                            />
                          </div>
                        ) : null}
                        {0 === list.length ? (
                          <MenuItem disabled={true} key="no-models">
                            <ModelPickerNoModelsItem onClick={() => {}}>
                              <Trans id="6mBsKp" />
                            </ModelPickerNoModelsItem>
                          </MenuItem>
                        ) : items5?.length === list?.length ? (
                          <div className="text-sm text-center text-slate-600 dark:text-slate-400 py-2">
                            <Trans id="5oRr4Y" />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                  <MenuItem>
                    <ModelPickerModelSettingsButton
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
                    </ModelPickerModelSettingsButton>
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
