import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { MinusIcon } from "../icons/MinusIcon.jsx";

import { CloseIcon } from "../icons/CloseIcon.jsx";
import { memo, useMemo, useState } from "react";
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
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { ModelSettingsPresetNameInput } from "./ModelSettingsPresetNameInput.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";

import { MenuSectionLabel } from "../components/common/MenuSectionLabel.jsx";
import { DividerBlock } from "../components/common/DividerBlock.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";

import { PopTransition } from "../components/ui/PopTransition.jsx";
import { GrowingLabelRow } from "../components/layout/GrowingLabelRow.jsx";
import { HeaderMenuTrigger } from "../components/buttons/HeaderMenuTrigger.jsx";
import { MenuChevronDown } from "../components/icons/MenuChevronDown.jsx";
import { MenuChoiceRow } from "../components/layout/MenuChoiceRow.jsx";
import { MenuEmptyNote } from "../components/layout/MenuEmptyNote.jsx";
import { MenuScrollSection } from "../components/layout/MenuScrollSection.jsx";
import { ModelSelectionIconButton } from "../components/icons/ModelSelectionIconButton.jsx";
import {
  ModelPickerDismissModelButton,
  ModelPickerMenu,
  ModelPickerModelSettingsButton,
  ModelPickerPresetRemoveButton,
  ModelSettingsIconSlot,
  PickerButtonLabel,
  SelectedModelList,
  SelectedModelRow,
  SelectedModelTitle,
} from "./ModelPickerElements.jsx";
export const ModelPicker = memo(function ModelPicker({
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
  const installedModels = useMemo(
    () => allModels.filter((model) => model.installed),
    [allModels],
  );
  const newModels = useMemo(
    () =>
      allModels.filter(
        (model) =>
          model.new &&
          !model.installed &&
          !dismissedNewModelIDs.includes(model.id),
      ),
    [allModels, dismissedNewModelIDs],
  );
  const [searchKeyword, setSearchKeyword] = useState("");
  const presetList = useMemo(
    () => (Array.isArray(modelPresets) ? modelPresets : []),
    [modelPresets],
  );
  const existingPreset = useMemo(() => {
    const selectedIDs = new Set(selectedMultimodelIDs);
    return selectedIDs.size <= 1
      ? null
      : presetList.find((preset) => {
          const modelIDs = Array.isArray(preset?.modelIDs)
            ? preset.modelIDs
            : [];
          return (
            modelIDs.length === selectedIDs.size &&
            modelIDs.every((modelID) => selectedIDs.has(modelID))
          );
        });
  }, [presetList, selectedMultimodelIDs]);
  const handleSave = () => {
    const uniqueModelIDs = Array.from(new Set(selectedMultimodelIDs));
    if (!(uniqueModelIDs.length <= 1)) {
      setModelPresets((previousModelPresets) => {
        const presets = Array.isArray(previousModelPresets)
          ? previousModelPresets
          : [];
        const nextPresetNumber = presets.length + 1;
        return [
          ...presets,
          {
            id: `preset_${Date.now()}`,
            name: i18n._({
              id: "eew1Oi" /* Preset {nextPresetNumber} */,
              values: {
                nextPresetNumber,
              },
            }),
            modelIDs: uniqueModelIDs,
          },
        ];
      });
    }
  };
  const filteredModels = useMemo(
    () => filterByTitleSearch(installedModels, searchKeyword),
    [installedModels, searchKeyword],
  );
  const selectedModels = useMemo(
    () => allModels.filter((model) => selectedMultimodelIDs.includes(model.id)),
    [allModels, selectedMultimodelIDs],
  );
  const renderModelItem = (modelInfo, { showNewBadge, showDismiss } = {}) => (
    <MenuItem key={modelInfo.id}>
      <MenuChoiceRow
        data-element-id="model-picker-menu-item"
        data-element-key={modelInfo.id}
        onClick={() => {
          onModelsSelected?.([modelInfo.id]);
        }}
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
              <Text scale="xs" weight="semibold" tone="successLight">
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
              <ModelPickerDismissModelButton
                data-element-id="model-picker-dismiss-model-button"
                aria-label={i18n._({
                  id: "LHvIwl" /* Dismiss {0} */,
                  values: {
                    0: modelInfo.title,
                  },
                })}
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
                    setUserInstalledModelIDs((previousUserInstalledModelIDs) =>
                      previousUserInstalledModelIDs.filter(
                        (previousUserInstalledModelID) =>
                          previousUserInstalledModelID !== modelInfo.id,
                      ),
                    );
                  }
                }}
              >
                <CloseIcon className="w-4 h-4" />
              </ModelPickerDismissModelButton>
              <div className="[@media(hover:none)]:hidden pointer-fine:group-hover:hidden peer-focus:hidden">
                <ModelCapabilityIndicators modelInfo={modelInfo} />
              </div>
            </Row>
          ) : (
            <ModelCapabilityIndicators modelInfo={modelInfo} />
          )}
          {showMultiModelSelection ? (
            <ModelSelectionIconButton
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
              layout="inlineCenter"
              onClick={(event) => {
                event.stopPropagation();
                onModelsSelected?.([...selectedMultimodelIDs, modelInfo.id]);
              }}
            >
              <PlusIcon className="w-4 h-4" />
            </ModelSelectionIconButton>
          ) : null}
        </CenteredRow>
      </MenuChoiceRow>
    </MenuItem>
  );
  return (
    <Dropdown position="fromSmall">
      {({ open }) => (
        <>
          <HeaderMenuTrigger
            data-element-id="model-picker-menu-button"
            aria-label={i18n._({
              id: "tZk12G" /* Choose model */,
            })}
            variant={open ? "highlighted" : "toolbar"}
          >
            {selectedModels.length <= 1 ? (
              <>
                <ModelAndProviderIcons
                  size="size6"
                  model={selectedModels[0]?.id}
                  defaultURL={selectedModels[0]?.iconUrl || fallbackModelIcon}
                />
                {selectedModels[0]?.title ? (
                  <PickerButtonLabel>
                    {selectedModels[0].title}
                  </PickerButtonLabel>
                ) : null}
                <MenuChevronDown />
              </>
            ) : (
              <CenteredRow ps="4" gapX="1.5">
                {selectedModels.slice(0, 3).map((selectedModel) => (
                  <div className="-ms-4" key={selectedModel.id}>
                    <ModelAndProviderIcons
                      size="size6"
                      model={selectedModel.id}
                      defaultURL={selectedModel.iconUrl || fallbackModelIcon}
                    />
                  </div>
                ))}
                {selectedModels.length > 3 ? (
                  <Text weight="normal" scale="sm">
                    +{selectedModels.length - 3}
                  </Text>
                ) : null}
                <MenuChevronDown />
              </CenteredRow>
            )}
          </HeaderMenuTrigger>
          <PopTransition>
            <ModelPickerMenu
              data-element-id="model-picker-menu"
              modal={false}
              anchor="top start"
              width="dialog"
              height={
                installedModels.length > 7 && allowChangeModel
                  ? "modelList"
                  : undefined
              }
              fullHeightAuto={!(installedModels.length > 7 && allowChangeModel)}
            >
              <Column tone="strong" fullHeight gap="2">
                {selectedModels?.length > 0 ? (
                  <SelectedModelList>
                    {selectedMultimodelIDs.length > 1 ? (
                      <Stack px="2">
                        <ModelSettingsPresetNameInput
                          existingPreset={existingPreset}
                          onSave={handleSave}
                          onRename={(event) => {
                            let id;
                            let trimmedName;
                            if (existingPreset) {
                              id = existingPreset.id;
                              trimmedName = event.trim();
                              if (trimmedName) {
                                setModelPresets((previousModelPresets) =>
                                  (Array.isArray(previousModelPresets)
                                    ? previousModelPresets
                                    : []
                                  ).map((previousModelPreset) =>
                                    previousModelPreset.id === id
                                      ? {
                                          ...previousModelPreset,
                                          name: trimmedName,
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
                    {selectedModels.map((modelInfo) => (
                      <SplitRow gap="2" key={modelInfo.id}>
                        <SelectedModelRow
                          title={modelInfo.title}
                          data-tooltip-id="global"
                          data-tooltip-content={modelInfo.title}
                        >
                          <ModelAndProviderIcons
                            model={modelInfo.id}
                            defaultURL={modelInfo.iconUrl}
                            size="size6"
                          />
                          <SelectedModelTitle title={modelInfo.title}>
                            {modelInfo.title}
                          </SelectedModelTitle>
                        </SelectedModelRow>
                        <Row pe="2" gap="3">
                          <ModelCapabilityIndicators modelInfo={modelInfo} />
                          {selectedModels.length > 1 ? (
                            <ModelSelectionIconButton
                              data-element-id="model-picker-selected-model-remove-button"
                              data-element-key={modelInfo.id}
                              justify="center"
                              className="items-center"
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
                            </ModelSelectionIconButton>
                          ) : null}
                        </Row>
                      </SplitRow>
                    ))}
                  </SelectedModelList>
                ) : null}
                {allowChangeModel ? (
                  <MenuScrollSection gap="2">
                    {installedModels?.length > 7 ? (
                      <div className="flex-none">
                        <ModelPickerSearchInput
                          searchKeyword={searchKeyword}
                          onChange={setSearchKeyword}
                        />
                      </div>
                    ) : null}
                    <Stack overflow="yAuto" scrollbar grow>
                      {!searchKeyword && presetList.length > 0 ? (
                        <div>
                          <MenuSectionLabel>
                            <Trans id="cE194A" /* Model presets */ />
                          </MenuSectionLabel>
                          {presetList.map((preset) => (
                            <MenuItem key={preset.id}>
                              {({ close }) => (
                                <MenuChoiceRow
                                  data-element-id="model-picker-preset-item"
                                  data-element-key={preset.id}
                                  onClick={() => {
                                    onModelsSelected?.(preset.modelIDs);
                                    close();
                                  }}
                                >
                                  <GrowingLabelRow textAlign="start">
                                    <Row fixedSize>
                                      {(preset.modelIDs || [])
                                        .map((modelID) =>
                                          allModels.find(
                                            (model) => model.id === modelID,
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
                                            className={index > 0 ? "-ms-2" : ""}
                                            key={modelInfo.id}
                                          >
                                            <ModelAndProviderIcons
                                              model={modelInfo.id}
                                              defaultURL={modelInfo.iconUrl}
                                              size="size6"
                                            />
                                          </span>
                                        ))}
                                      {preset.modelIDs?.length > 8 ? (
                                        <Text scale="xs" tone="body" ms="1">
                                          +{preset.modelIDs.length - 8}
                                        </Text>
                                      ) : null}
                                    </Row>
                                    <Text truncate layout="start">
                                      {preset.name}
                                    </Text>
                                  </GrowingLabelRow>
                                  <ModelPickerPresetRemoveButton
                                    data-element-id="model-picker-preset-remove-button"
                                    type="button"
                                    data-tooltip-id="global"
                                    data-tooltip-content={i18n._({
                                      id: "BcUx6b" /* Remove preset */,
                                    })}
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      const id = preset.id;
                                      setModelPresets((previousModelPresets) =>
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
                                  </ModelPickerPresetRemoveButton>
                                </MenuChoiceRow>
                              )}
                            </MenuItem>
                          ))}
                          <DividerBlock />
                        </div>
                      ) : null}
                      {newModels.length > 0 && !searchKeyword && (
                        <div>
                          <MenuSectionLabel>
                            <Trans id="LxJO-r" /* New Models */ />
                          </MenuSectionLabel>
                          {newModels.map((newModel) =>
                            renderModelItem(newModel, {
                              showNewBadge: true,
                              showDismiss: true,
                            }),
                          )}
                          <DividerBlock />
                        </div>
                      )}
                      {filteredModels
                        .filter(
                          (item) => !selectedMultimodelIDs.includes(item.id),
                        )
                        .map((item) => renderModelItem(item))}
                      {searchKeyword && filteredModels.length === 0 ? (
                        <MenuEmptyNote py="4">
                          <Trans
                            id="Yntv37"
                            /* No models found for "{searchKeyword}" */ values={{
                              searchKeyword,
                            }}
                          />
                        </MenuEmptyNote>
                      ) : null}
                      {installedModels.length === 0 ? (
                        <MenuItem disabled={true} key="no-models">
                          <MenuEmptyNote
                            data-element-id="model-picker-no-models-item"
                            onClick={() => {}}
                          >
                            <Trans
                              id="6mBsKp" /* No models available. Navigate to the 'Models' page to enable more. */
                            />
                          </MenuEmptyNote>
                        </MenuItem>
                      ) : selectedModels?.length === installedModels?.length ? (
                        <MenuEmptyNote>
                          <Trans id="5oRr4Y" /* End of models list */ />
                        </MenuEmptyNote>
                      ) : null}
                    </Stack>
                  </MenuScrollSection>
                ) : null}
                <MenuItem>
                  <ModelPickerModelSettingsButton
                    data-element-id="model-picker-model-settings-button"
                    onClick={() => {
                      if (isNewChat) {
                        onGlobalModelSettingsClick();
                      } else {
                        onModelSettingsClick();
                      }
                    }}
                  >
                    <ModelSettingsIconSlot>
                      <SettingsGearIcon className="w-5 h-5" />
                    </ModelSettingsIconSlot>
                    {isNewChat ? (
                      <Stack truncate>
                        <Trans id="ILNnQb" /* Manage models */ />
                      </Stack>
                    ) : (
                      <Stack truncate>
                        <Trans id="JIuCwL" /* Change chat parameters */ />
                      </Stack>
                    )}
                  </ModelPickerModelSettingsButton>
                </MenuItem>
              </Column>
            </ModelPickerMenu>
          </PopTransition>
        </>
      )}
    </Dropdown>
  );
});
