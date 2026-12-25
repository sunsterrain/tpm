import { memo, useMemo, useState } from "react";
import { Column } from "../../../shared/ui/Column.jsx";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { useInstalledModels } from "../useInstalledModels.js";
import { ModelPickerChoices } from "./ModelPickerChoices.jsx";
import { ModelPickerMenu } from "./ModelPickerElements.jsx";
import { ModelPickerSettingsItem } from "./ModelPickerSettingsItem.jsx";
import { ModelPickerTrigger } from "./ModelPickerTrigger.jsx";
import { useDismissedNewModelIDs } from "../modelPreferences.js";
import {
  dismissModelID,
  getNewModels,
  uninstallModelID,
} from "../modelSelection.js";
import { SelectedModelsSection } from "./SelectedModelsSection.jsx";
import { useModelPresetList } from "./useModelPresetList.js";

const NO_MODEL_IDS = [];
const MAX_MODELS_WITHOUT_SEARCH = 7;
/** The composer's menu for choosing one model, several models, or a preset. */
export const ModelPicker = memo(function ModelPicker({
  fallbackModelIcon,
  allowChangeModel,
  isNewChat,
  onModelSettingsClick,
  onGlobalModelSettingsClick,
  selectedMultimodelIDs: selectedModelIDs = NO_MODEL_IDS,
  showMultiModelSelection = false,
  onModelsSelected,
}) {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [dismissedNewModelIDs, setDismissedNewModelIDs] =
    useDismissedNewModelIDs([]);
  const { allModels, setUserInstalledModelIDs } = useInstalledModels();
  const {
    presets,
    activePreset,
    saveSelectionAsPreset,
    renameActivePreset,
    deletePreset,
  } = useModelPresetList(selectedModelIDs);
  const installedModels = useMemo(
    () => allModels.filter((model) => model.installed),
    [allModels],
  );
  const newModels = useMemo(
    () => getNewModels(allModels, dismissedNewModelIDs),
    [allModels, dismissedNewModelIDs],
  );
  const selectedModels = useMemo(
    () => allModels.filter((model) => selectedModelIDs.includes(model.id)),
    [allModels, selectedModelIDs],
  );
  const isLongList = installedModels.length > MAX_MODELS_WITHOUT_SEARCH;
  const hasFixedHeight = isLongList && allowChangeModel;

  const selectModels = (modelIDs) => onModelsSelected?.(modelIDs);
  const dismissModel = (model) => {
    if (model.new) {
      setDismissedNewModelIDs((modelIDs) => dismissModelID(modelIDs, model.id));
    }
    if (model.installed) {
      setUserInstalledModelIDs((modelIDs) =>
        uninstallModelID(modelIDs, model.id),
      );
    }
  };

  return (
    <Dropdown position="fromSmall">
      {({ open }) => (
        <>
          <ModelPickerTrigger
            isOpen={open}
            selectedModels={selectedModels}
            fallbackModelIcon={fallbackModelIcon}
          />
          <PopTransition>
            <ModelPickerMenu
              data-element-id="model-picker-menu"
              modal={false}
              anchor="top start"
              width="dialog"
              height={hasFixedHeight ? "modelList" : undefined}
              fullHeightAuto={!hasFixedHeight}
            >
              <Column tone="strong" fullHeight gap="2">
                {selectedModels.length > 0 ? (
                  <SelectedModelsSection
                    selectedModels={selectedModels}
                    showPresetName={selectedModelIDs.length > 1}
                    activePreset={activePreset}
                    onSavePreset={saveSelectionAsPreset}
                    onRenamePreset={renameActivePreset}
                    onRemove={(modelID) =>
                      selectModels(
                        selectedModelIDs.filter(
                          (selectedID) => selectedID !== modelID,
                        ),
                      )
                    }
                  />
                ) : null}
                {allowChangeModel ? (
                  <ModelPickerChoices
                    allModels={allModels}
                    installedModels={installedModels}
                    newModels={newModels}
                    selectedModels={selectedModels}
                    selectedModelIDs={selectedModelIDs}
                    presets={presets}
                    showSearch={isLongList}
                    searchKeyword={searchKeyword}
                    onSearchKeywordChange={setSearchKeyword}
                    showMultiModelSelection={showMultiModelSelection}
                    onSelectModels={selectModels}
                    onDismissModel={dismissModel}
                    onDeletePreset={deletePreset}
                  />
                ) : null}
                <ModelPickerSettingsItem
                  isNewChat={isNewChat}
                  onClick={
                    isNewChat
                      ? onGlobalModelSettingsClick
                      : onModelSettingsClick
                  }
                />
              </Column>
            </ModelPickerMenu>
          </PopTransition>
        </>
      )}
    </Dropdown>
  );
});
