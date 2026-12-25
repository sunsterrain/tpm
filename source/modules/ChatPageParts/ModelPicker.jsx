import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { MinusIcon } from "../icons/MinusIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { Fragment, memo, useMemo, useState } from "react";
import {
  EMPTY_MODEL_IDS,
  useDismissedNewModelIDs,
  useModelPresets,
  ModelPickerSearchInput,
} from "../ChatPage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { ModelCapabilityIndicators } from "../providers/ModelCapabilityIndicators.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { filterByTitleSearch } from "../ChatUtilities.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { i18n } from "@lingui/core";
import {
  MenuItem,
  Menu,
  MenuButton,
  MenuItems,
  Transition,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { ModelSettingsPresetNameInput } from "./ModelSettingsPresetNameInput.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { MenuSectionLabel } from "../components/common/MenuSectionLabel.jsx";
import { DividerBlock } from "../components/common/DividerBlock.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function createModelPicker() {
  return memo(function ({
    fallbackModelIcon,
    allowChangeModel,
    isNewChat,
    onModelSettingsClick,
    onGlobalModelSettingsClick,
    selectedMultimodelIDs = EMPTY_MODEL_IDS,
    showMultiModelSelection = false,
    onModelsSelected,
  }) {
    const [dismissedNewModelIDs, setDismissedNewModelIDs] =
      useDismissedNewModelIDs([]);
    const [modelPresets, setModelPresets] = useModelPresets([]);
    const { allModels, setUserInstalledModelIDs } = useInstalledModels();
    const list = useMemo(
      () => allModels.filter((allModel) => allModel.installed),
      [allModels],
    );
    const items = useMemo(
      () =>
        allModels.filter(
          (allModel) =>
            allModel.new &&
            !allModel.installed &&
            !dismissedNewModelIDs.includes(allModel.id),
        ),
      [allModels, dismissedNewModelIDs],
    );
    const [searchKeyword, setSearchKeyword] = useState("");
    const getModelPresets = useMemo(
      () => (Array.isArray(modelPresets) ? modelPresets : []),
      [modelPresets],
    );
    const existingPreset = useMemo(() => {
      const set = new Set(selectedMultimodelIDs);
      return set.size <= 1
        ? null
        : getModelPresets.find((getModelPreset) => {
            const modelIDs = Array.isArray(getModelPreset?.modelIDs)
              ? getModelPreset.modelIDs
              : [];
            return (
              modelIDs.length === set.size &&
              modelIDs.every((modelID) => set.has(modelID))
            );
          });
    }, [getModelPresets, selectedMultimodelIDs]);
    const handleSave = () => {
      const array = Array.from(new Set(selectedMultimodelIDs));
      if (!(array.length <= 1)) {
        setModelPresets((previousModelPresets) => {
          const previousModelPresets2 = Array.isArray(previousModelPresets)
            ? previousModelPresets
            : [];
          const amount = previousModelPresets2.length + 1;
          return [
            ...previousModelPresets2,
            {
              id: `preset_${Date.now()}`,
              name: i18n._({
                id: "eew1Oi" /* Preset {nextPresetNumber} */,
                values: {
                  nextPresetNumber: amount,
                },
              }),
              modelIDs: array,
            },
          ];
        });
      }
    };
    const handleFilterByTitleSearch = useMemo(
      () => filterByTitleSearch(list, searchKeyword),
      [list, searchKeyword],
    );
    const getAllModels = useMemo(
      () =>
        allModels.filter((allModel) =>
          selectedMultimodelIDs.includes(allModel.id),
        ),
      [allModels, selectedMultimodelIDs],
    );
    const _ = (modelInfo, { showNewBadge, showDismiss } = {}) => (
      <MenuItem key={modelInfo.id}>
        <div
          data-element-id="model-picker-menu-item"
          data-element-key={modelInfo.id}
          onClick={() => {
            onModelsSelected?.([modelInfo.id]);
          }}
          className="group data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between px-2 py-2.5 sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
        >
          <Row justify="start" gap="2" minZero>
            <Row title={modelInfo.title} justify="start" gap="2" minZero>
              <ModelAndProviderIcons
                model={modelInfo.id}
                defaultURL={modelInfo.iconUrl}
                size="size6"
              />
              <Paragraph title={modelInfo.title} truncate>
                {modelInfo.title}
              </Paragraph>
              {modelInfo.new && showNewBadge ? (
                <Text scale="xs" weight="semibold" className="text-green-500">
                  <Trans id="p6NueD" /* NEW */ />
                </Text>
              ) : null}
            </Row>
          </Row>
          <CenteredRow group gap="3">
            {showDismiss ? (
              <Row
                position="relative"
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "oGCy-V" /* Dismiss this model */,
                })}
                align="none"
              >
                <button
                  data-element-id="model-picker-dismiss-model-button"
                  aria-label={i18n._({
                    id: "LHvIwl" /* Dismiss {0} */,
                    values: {
                      0: modelInfo.title,
                    },
                  })}
                  className="peer absolute end-0 top-0 flex opacity-0 pointer-events-none [@media(hover:none)]:static [@media(hover:none)]:opacity-100 [@media(hover:none)]:pointer-events-auto pointer-fine:group-hover:static pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:pointer-events-auto focus:static focus:opacity-100 focus:pointer-events-auto justify-center items-center focus-visible:outline-blue-600 aspect-square transition-colors p-2 md:p-1 rounded-lg md:rounded-md active:bg-slate-900/25 hover:bg-slate-900/20  text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
                  onClick={(event) => {
                    event.stopPropagation();
                    if (modelInfo.new) {
                      setDismissedNewModelIDs((previousDismissedNewModelIDs) =>
                        Array.from(
                          new Set([
                            ...(previousDismissedNewModelIDs || []),
                            modelInfo.id,
                          ]),
                        ),
                      );
                    }
                    if (modelInfo.installed) {
                      setUserInstalledModelIDs(
                        (previousUserInstalledModelIDs) =>
                          previousUserInstalledModelIDs.filter(
                            (previousUserInstalledModelID) =>
                              previousUserInstalledModelID !== modelInfo.id,
                          ),
                      );
                    }
                  }}
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
                <div className="[@media(hover:none)]:hidden pointer-fine:group-hover:hidden peer-focus:hidden">
                  <ModelCapabilityIndicators modelInfo={modelInfo} />
                </div>
              </Row>
            ) : (
              <ModelCapabilityIndicators modelInfo={modelInfo} />
            )}
            {showMultiModelSelection ? (
              <IconButton
                data-element-id="model-picker-add-to-selection-button"
                aria-label={i18n._({
                  id: "idM8Hu" /* Add {0} to selection */,
                  values: {
                    0: modelInfo.title,
                  },
                })}
                data-tooltip-id="global"
                data-tooltip-content={
                  selectedMultimodelIDs.length > 1
                    ? undefined
                    : i18n._({
                        id: "PGA9Wi" /* Activate multi-model */,
                      })
                }
                variant="menu"
                rounded="lg"
                layout="inlineCenter"
                transition="colors"
                box="square"
                className="ring-1 ring-slate-400 dark:ring-slate-600 focus-visible:outline-blue-600 md:p-1 md:rounded-md"
                onClick={(event) => {
                  event.stopPropagation();
                  onModelsSelected?.([...selectedMultimodelIDs, modelInfo.id]);
                }}
              >
                <PlusIcon className="w-4 h-4" />
              </IconButton>
            ) : null}
          </CenteredRow>
        </div>
      </MenuItem>
    );
    return (
      <Menu as="div" className="sm:relative">
        {({ open }) => (
          <>
            <MenuButton
              data-element-id="model-picker-menu-button"
              aria-label={i18n._({
                id: "tZk12G" /* Choose model */,
              })}
              className={joinClassNames(
                open
                  ? "dark:bg-white/20 bg-slate-900/20"
                  : "dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25",
                "dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 gap-x-1.5 cursor-default inline-flex items-center justify-center p-2 rounded-lg transition-colors",
              )}
            >
              {getAllModels.length <= 1 ? (
                <>
                  <ModelAndProviderIcons
                    size="size6"
                    model={getAllModels[0]?.id}
                    defaultURL={getAllModels[0]?.iconUrl || fallbackModelIcon}
                  />
                  {getAllModels[0]?.title ? (
                    <Text
                      tone="strong"
                      scale="sm"
                      truncate
                      hidden
                      className="leading-tight @[430px]/chat-composer:block @[430px]/chat-composer:max-w-[110px] @[500px]/chat-composer:max-w-[150px] @[1500px]/chat-composer:max-w-[200px]"
                    >
                      {getAllModels[0].title}
                    </Text>
                  ) : null}
                  <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" />
                </>
              ) : (
                <CenteredRow className="ps-4" gapX="1.5">
                  {getAllModels.slice(0, 3).map((getAllModel) => (
                    <div className="-ms-4" key={getAllModel.id}>
                      <ModelAndProviderIcons
                        size="size6"
                        model={getAllModel.id}
                        defaultURL={getAllModel.iconUrl || fallbackModelIcon}
                      />
                    </div>
                  ))}
                  {getAllModels.length > 3 ? (
                    <Text className="font-normal" scale="sm">
                      +{getAllModels.length - 3}
                    </Text>
                  ) : null}
                  <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" />
                </CenteredRow>
              )}
            </MenuButton>
            <Transition
              as={Fragment}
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
                <Column
                  className="text-slate-900 dark:text-white"
                  fullHeight
                  gap="2"
                >
                  {getAllModels?.length > 0 ? (
                    <Column
                      pt="2"
                      pb="3"
                      borderBottom
                      className="border-slate-200 dark:border-slate-700"
                      scrollbar
                      overflow="yAuto"
                      extraClassName="max-h-[150px] flex-none"
                      gap="2.5"
                    >
                      {selectedMultimodelIDs.length > 1 ? (
                        <Stack px="2">
                          <ModelSettingsPresetNameInput
                            existingPreset={existingPreset}
                            onSave={handleSave}
                            onRename={(event) => {
                              let id;
                              let trimmedEvent;
                              if (existingPreset) {
                                id = existingPreset.id;
                                trimmedEvent = event.trim();
                                if (trimmedEvent) {
                                  setModelPresets((previousModelPresets) =>
                                    (Array.isArray(previousModelPresets)
                                      ? previousModelPresets
                                      : []
                                    ).map((previousModelPreset) =>
                                      previousModelPreset.id === id
                                        ? {
                                            ...previousModelPreset,
                                            name: trimmedEvent,
                                          }
                                        : previousModelPreset,
                                    ),
                                  );
                                }
                              }
                            }}
                          />
                        </Stack>
                      ) : null}
                      {getAllModels.map((modelInfo) => (
                        <SplitRow gap="2" key={modelInfo.id}>
                          <Row
                            title={modelInfo.title}
                            className="ps-2"
                            justify="start"
                            gap="2"
                            minZero
                            cursor="default"
                            data-tooltip-id="global"
                            data-tooltip-content={modelInfo.title}
                          >
                            <ModelAndProviderIcons
                              model={modelInfo.id}
                              defaultURL={modelInfo.iconUrl}
                              size="size6"
                            />
                            <Paragraph
                              title={modelInfo.title}
                              scale="base"
                              truncate
                              weight="semibold"
                              className="leading-tight"
                            >
                              {modelInfo.title}
                            </Paragraph>
                          </Row>
                          <Row className="pe-2" gap="3">
                            <ModelCapabilityIndicators modelInfo={modelInfo} />
                            {getAllModels.length > 1 ? (
                              <IconButton
                                data-element-id="model-picker-selected-model-remove-button"
                                data-element-key={modelInfo.id}
                                variant="menu"
                                rounded="lg"
                                transition="colors"
                                box="square"
                                className="ring-1 ring-slate-400 dark:ring-slate-600 justify-center items-center focus-visible:outline-blue-600 md:p-1 md:rounded-md"
                                onClick={() => {
                                  onModelsSelected?.(
                                    selectedMultimodelIDs.filter(
                                      (selectedMultimodelID) =>
                                        selectedMultimodelID !== modelInfo.id,
                                    ),
                                  );
                                }}
                                aria-label={i18n._({
                                  id: "w61W3L" /* Remove {0} */,
                                  values: {
                                    0: modelInfo.title,
                                  },
                                })}
                              >
                                <MinusIcon className="w-4 h-4" />
                              </IconButton>
                            ) : null}
                          </Row>
                        </SplitRow>
                      ))}
                    </Column>
                  ) : null}
                  {allowChangeModel ? (
                    <Column
                      pb="2"
                      borderBottom
                      className="border-slate-200 dark:border-slate-700"
                      gap="2"
                      grow
                      minHeightZero
                    >
                      {list?.length > 7 ? (
                        <div className="flex-none">
                          <ModelPickerSearchInput
                            searchKeyword={searchKeyword}
                            onChange={setSearchKeyword}
                          />
                        </div>
                      ) : null}
                      <Stack overflow="yAuto" scrollbar grow>
                        {!searchKeyword && getModelPresets.length > 0 ? (
                          <div>
                            <MenuSectionLabel>
                              <Trans id="cE194A" /* Model presets */ />
                            </MenuSectionLabel>
                            {getModelPresets.map((getModelPreset) => (
                              <MenuItem key={getModelPreset.id}>
                                {({ close }) => (
                                  <div
                                    data-element-id="model-picker-preset-item"
                                    data-element-key={getModelPreset.id}
                                    className="group data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between px-2 py-2.5 sm:text-sm font-normal text-base cursor-pointer gap-2 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 transition-colors"
                                    onClick={() => {
                                      onModelsSelected?.(
                                        getModelPreset.modelIDs,
                                      );
                                      close();
                                    }}
                                  >
                                    <Row
                                      justify="start"
                                      gap="2"
                                      minZero
                                      textAlign="start"
                                      grow
                                    >
                                      <Row className="flex-none">
                                        {(getModelPreset.modelIDs || [])
                                          .map((modelID) =>
                                            allModels.find(
                                              (allModel) =>
                                                allModel.id === modelID,
                                            ),
                                          )
                                          .filter(Boolean)
                                          .slice(0, 8)
                                          .map((modelInfo, index) => (
                                            <span
                                              data-tooltip-id="global"
                                              data-tooltip-content={
                                                modelInfo.title
                                              }
                                              className={
                                                index > 0 ? "-ms-2" : ""
                                              }
                                              key={modelInfo.id}
                                            >
                                              <ModelAndProviderIcons
                                                model={modelInfo.id}
                                                defaultURL={modelInfo.iconUrl}
                                                size="size6"
                                              />
                                            </span>
                                          ))}
                                        {getModelPreset.modelIDs?.length > 8 ? (
                                          <Text
                                            scale="xs"
                                            tone="body"
                                            className="ms-1"
                                          >
                                            +
                                            {getModelPreset.modelIDs.length - 8}
                                          </Text>
                                        ) : null}
                                      </Row>
                                      <Text truncate layout="start">
                                        {getModelPreset.name}
                                      </Text>
                                    </Row>
                                    <IconButton
                                      data-element-id="model-picker-preset-remove-button"
                                      type="button"
                                      variant="menu"
                                      rounded="lg"
                                      layout="rowCenter"
                                      transition="colors"
                                      box="square"
                                      className="focus-visible:outline-blue-600 md:p-1 md:rounded-md"
                                      data-tooltip-id="global"
                                      data-tooltip-content={i18n._({
                                        id: "BcUx6b" /* Remove preset */,
                                      })}
                                      onClick={(event) => {
                                        let id;
                                        event.stopPropagation();
                                        id = getModelPreset.id;
                                        setModelPresets(
                                          (previousModelPresets) =>
                                            (Array.isArray(previousModelPresets)
                                              ? previousModelPresets
                                              : []
                                            ).filter(
                                              (previousModelPreset) =>
                                                previousModelPreset.id !== id,
                                            ),
                                        );
                                      }}
                                      aria-label={i18n._({
                                        id: "BcUx6b" /* Remove preset */,
                                      })}
                                    >
                                      <CloseIcon className="w-4 h-4" />
                                    </IconButton>
                                  </div>
                                )}
                              </MenuItem>
                            ))}
                            <DividerBlock />
                          </div>
                        ) : null}
                        {items.length > 0 && !searchKeyword && (
                          <div>
                            <MenuSectionLabel>
                              <Trans id="LxJO-r" /* New Models */ />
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
                        {handleFilterByTitleSearch
                          .filter(
                            (item) => !selectedMultimodelIDs.includes(item.id),
                          )
                          .map((item) => _(item))}
                        {searchKeyword &&
                        handleFilterByTitleSearch.length === 0 ? (
                          <Stack
                            textSize="sm"
                            textAlign="center"
                            className="text-slate-600 dark:text-slate-400"
                            py="4"
                          >
                            <Trans
                              id="Yntv37"
                              /* No models found for "{searchKeyword}" */ values={{
                                searchKeyword,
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
                              <Trans
                                id="6mBsKp" /* No models available. Navigate to the 'Models' page to enable more. */
                              />
                            </Stack>
                          </MenuItem>
                        ) : getAllModels?.length === list?.length ? (
                          <Stack
                            textSize="sm"
                            textAlign="center"
                            className="text-slate-600 dark:text-slate-400"
                            py="2"
                          >
                            <Trans id="5oRr4Y" /* End of models list */ />
                          </Stack>
                        ) : null}
                      </Stack>
                    </Column>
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
                        if (isNewChat) {
                          onGlobalModelSettingsClick();
                        } else {
                          onModelSettingsClick();
                        }
                      }}
                    >
                      <span className="flex items-center justify-center w-[24px] h-[24px]">
                        <SettingsGearIcon className="w-5 h-5" />
                      </span>
                      {isNewChat ? (
                        <Stack truncate>
                          <Trans id="ILNnQb" /* Manage models */ />
                        </Stack>
                      ) : (
                        <Stack truncate>
                          <Trans id="JIuCwL" /* Change chat parameters */ />
                        </Stack>
                      )}
                    </Button>
                  </MenuItem>
                </Column>
              </MenuItems>
            </Transition>
          </>
        )}
      </Menu>
    );
  });
}
