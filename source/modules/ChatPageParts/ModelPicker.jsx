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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
import { MenuSectionLabel } from "../components/common/MenuSectionLabel.jsx";
import { DividerBlock } from "../components/common/DividerBlock.jsx";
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
          <div
            data-element-id="model-picker-menu-item"
            data-element-key={value2.id}
            onClick={() => {
              onModelsSelected?.([value2.id]);
            }}
            className="group data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between px-2 py-2.5 sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
          >
            <Stack layout="row" align="center" justify="start" gap="2" minZero>
              <Stack
                title={value2.title}
                layout="row"
                align="center"
                justify="start"
                gap="2"
                minZero
              >
                <ModelAndProviderIcons
                  model={value2.id}
                  defaultURL={value2.iconUrl}
                  size="size6"
                />
                <Text as="p" title={value2.title} truncate>
                  {value2.title}
                </Text>
                {value2.new && showNewBadge ? (
                  <Text scale="xs" weight="semibold" className="text-green-500">
                    <Trans id="p6NueD" />
                  </Text>
                ) : null}
              </Stack>
            </Stack>
            <Stack group layout="row" align="center" justify="center" gap="3">
              {showDismiss ? (
                <Stack
                  position="relative"
                  layout="row"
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
                        0: value2.title,
                      },
                    })}
                    className="peer absolute end-0 top-0 flex opacity-0 pointer-events-none [@media(hover:none)]:static [@media(hover:none)]:opacity-100 [@media(hover:none)]:pointer-events-auto pointer-fine:group-hover:static pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:pointer-events-auto focus:static focus:opacity-100 focus:pointer-events-auto justify-center items-center focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20  text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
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
                  </button>
                  <div className="[@media(hover:none)]:hidden pointer-fine:group-hover:hidden peer-focus:hidden">
                    <ModelCapabilityIndicators modelInfo={value2} />
                  </div>
                </Stack>
              ) : (
                <ModelCapabilityIndicators modelInfo={value2} />
              )}
              {showMultiModelSelection ? (
                <Button
                  data-element-id="model-picker-add-to-selection-button"
                  aria-label={i18n._({
                    id: "idM8Hu",
                    values: {
                      0: value2.title,
                    },
                  })}
                  data-tooltip-id="global"
                  data-tooltip-content={
                    selectedMultimodelIDs.length > 1
                      ? undefined
                      : i18n._({
                          id: "PGA9Wi",
                        })
                  }
                  variant="menu"
                  rounded="lg"
                  layout="inlineCenter"
                  transition="colors"
                  padding="iconMd"
                  box="square"
                  className="ring-1 ring-slate-400 dark:ring-slate-600 focus-visible:outline-blue-600 md:p-1 md:rounded-md"
                  onClick={(event) => {
                    event.stopPropagation();
                    onModelsSelected?.([...selectedMultimodelIDs, value2.id]);
                  }}
                >
                  <PlusIcon className="w-4 h-4" />
                </Button>
              ) : null}
            </Stack>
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
              {items5.length <= 1 ? (
                <ReactJsxRuntime.Fragment>
                  <ModelAndProviderIcons
                    size="size6"
                    model={items5[0]?.id}
                    defaultURL={items5[0]?.iconUrl || fallbackModelIcon}
                  />
                  {items5[0]?.title ? (
                    <Text
                      tone="strong"
                      scale="sm"
                      truncate
                      hidden
                      className="leading-tight @[430px]/chat-composer:block @[430px]/chat-composer:max-w-[110px] @[500px]/chat-composer:max-w-[150px] @[1500px]/chat-composer:max-w-[200px]"
                    >
                      {items5[0].title}
                    </Text>
                  ) : null}
                  <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" />
                </ReactJsxRuntime.Fragment>
              ) : (
                <Stack
                  layout="row"
                  align="center"
                  justify="center"
                  className="ps-4"
                  gapX="1.5"
                >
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
                    <Text className="font-normal" scale="sm">
                      +{items5.length - 3}
                    </Text>
                  ) : null}
                  <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" />
                </Stack>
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
                <Stack
                  className="text-slate-900 dark:text-white"
                  fullHeight
                  layout="column"
                  gap="2"
                >
                  {items5?.length > 0 ? (
                    <Stack
                      pt="2"
                      pb="3"
                      borderBottom
                      className="border-slate-200 dark:border-slate-700"
                      scrollbar
                      overflow="yAuto"
                      extraClassName="max-h-[150px] flex-none"
                      layout="column"
                      gap="2.5"
                    >
                      {selectedMultimodelIDs.length > 1 ? (
                        <Stack px="2">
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
                        </Stack>
                      ) : null}
                      {items5.map((item) => (
                        <Stack
                          layout="row"
                          align="center"
                          justify="between"
                          gap="2"
                          key={item.id}
                        >
                          <Stack
                            title={item.title}
                            className="ps-2"
                            layout="row"
                            align="center"
                            justify="start"
                            gap="2"
                            minZero
                            cursor="default"
                            data-tooltip-id="global"
                            data-tooltip-content={item.title}
                          >
                            <ModelAndProviderIcons
                              model={item.id}
                              defaultURL={item.iconUrl}
                              size="size6"
                            />
                            <Text
                              as="p"
                              title={item.title}
                              scale="base"
                              truncate
                              weight="semibold"
                              className="leading-tight"
                            >
                              {item.title}
                            </Text>
                          </Stack>
                          <Stack
                            className="pe-2"
                            layout="row"
                            align="center"
                            gap="3"
                          >
                            <ModelCapabilityIndicators modelInfo={item} />
                            {items5.length > 1 ? (
                              <Button
                                data-element-id="model-picker-selected-model-remove-button"
                                data-element-key={item.id}
                                variant="menu"
                                rounded="lg"
                                transition="colors"
                                padding="iconMd"
                                box="square"
                                className="ring-1 ring-slate-400 dark:ring-slate-600 justify-center items-center focus-visible:outline-blue-600 md:p-1 md:rounded-md"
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
                              </Button>
                            ) : null}
                          </Stack>
                        </Stack>
                      ))}
                    </Stack>
                  ) : null}
                  {allowChangeModel ? (
                    <Stack
                      pb="2"
                      borderBottom
                      className="border-slate-200 dark:border-slate-700"
                      layout="column"
                      gap="2"
                      grow
                      minHeightZero
                    >
                      {list?.length > 7 ? (
                        <div className="flex-none">
                          <ModelPickerSearchInputView
                            value={value}
                            onChange={setValue}
                          />
                        </div>
                      ) : null}
                      <Stack overflow="yAuto" scrollbar grow>
                        {!value && items2.length > 0 ? (
                          <div>
                            <MenuSectionLabel>
                              <Trans id="cE194A" />
                            </MenuSectionLabel>
                            {items2.map((item) => (
                              <MenuItem key={item.id}>
                                {({ close }) => (
                                  <div
                                    data-element-id="model-picker-preset-item"
                                    data-element-key={item.id}
                                    className="group data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between px-2 py-2.5 sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                    onClick={() => {
                                      onModelsSelected?.(item.modelIDs);
                                      close();
                                    }}
                                  >
                                    <Stack
                                      layout="row"
                                      align="center"
                                      justify="start"
                                      gap="2"
                                      minZero
                                      textAlign="start"
                                      grow
                                    >
                                      <Stack
                                        layout="row"
                                        align="center"
                                        className="flex-none"
                                      >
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
                                          <Text
                                            scale="xs"
                                            tone="body"
                                            className="ms-1"
                                          >
                                            +{item.modelIDs.length - 8}
                                          </Text>
                                        ) : null}
                                      </Stack>
                                      <Text truncate layout="start">
                                        {item.name}
                                      </Text>
                                    </Stack>
                                    <Button
                                      data-element-id="model-picker-preset-remove-button"
                                      type="button"
                                      variant="menu"
                                      rounded="lg"
                                      layout="rowCenter"
                                      transition="colors"
                                      padding="iconMd"
                                      box="square"
                                      className="focus-visible:outline-blue-600 md:p-1 md:rounded-md"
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
                                    </Button>
                                  </div>
                                )}
                              </MenuItem>
                            ))}
                            <DividerBlock />
                          </div>
                        ) : null}
                        {items.length > 0 && !value && (
                          <div>
                            <MenuSectionLabel>
                              <Trans id="LxJO-r" />
                            </MenuSectionLabel>
                            {items.map((item) =>
                              _(item, {
                                showNewBadge: true,
                                showDismiss: true,
                              }),
                            )}
                            <DividerBlock />
                          </div>
                        )}
                        {items4
                          .filter(
                            (item) => !selectedMultimodelIDs.includes(item.id),
                          )
                          .map((item) => _(item))}
                        {value && items4.length === 0 ? (
                          <Stack
                            textSize="sm"
                            textAlign="center"
                            className="text-slate-600 dark:text-slate-400"
                            py="4"
                          >
                            <Trans
                              id="Yntv37"
                              values={{
                                searchKeyword: value,
                              }}
                            />
                          </Stack>
                        ) : null}
                        {list.length === 0 ? (
                          <MenuItem disabled={true} key="no-models">
                            <Stack
                              data-element-id="model-picker-no-models-item"
                              textSize="sm"
                              textAlign="center"
                              className="text-slate-600 dark:text-slate-400"
                              py="2"
                              onClick={() => {}}
                            >
                              <Trans id="6mBsKp" />
                            </Stack>
                          </MenuItem>
                        ) : items5?.length === list?.length ? (
                          <Stack
                            textSize="sm"
                            textAlign="center"
                            className="text-slate-600 dark:text-slate-400"
                            py="2"
                          >
                            <Trans id="5oRr4Y" />
                          </Stack>
                        ) : null}
                      </Stack>
                    </Stack>
                  ) : null}
                  <MenuItem>
                    <Button
                      data-element-id="model-picker-model-settings-button"
                      menuFocus
                      rounded="tenPx"
                      layout="row"
                      gap="2"
                      fullWidth
                      scale="base"
                      padding="chip"
                      cursor="pointer"
                      truncate
                      antialiased
                      className="flex-none sm:text-sm py-2.5 hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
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
                        <Stack truncate>
                          <Trans id="ILNnQb" />
                        </Stack>
                      ) : (
                        <Stack truncate>
                          <Trans id="JIuCwL" />
                        </Stack>
                      )}
                    </Button>
                  </MenuItem>
                </Stack>
              </MenuItems>
            </Transition>
          </ReactJsxRuntime.Fragment>
        )}
      </Menu>
    );
  });
}
