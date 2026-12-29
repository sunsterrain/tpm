import { memo, useMemo, useState } from "react";
import { Column } from "../../../shared/ui/Column.tsx";
import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { useInstalledModels } from "../useInstalledModels.ts";
import { ModelPickerChoices } from "./ModelPickerChoices.tsx";
import { ModelPickerMenu } from "./ModelPickerElements.tsx";
import { ModelPickerSettingsItem } from "./ModelPickerSettingsItem.tsx";
import { ModelPickerTrigger } from "./ModelPickerTrigger.tsx";
import { useDismissedNewModelIDs } from "../modelPreferences.ts";
import { dismissModelID, getNewModels, uninstallModelID } from "../modelSelection.ts";
import { SelectedModelsSection } from "./SelectedModelsSection.tsx";
import { useModelPresetList } from "./useModelPresetList.ts";
import type { Model } from "../../../shared/types";

const NO_MODEL_IDS: any[] = [];
const MAX_MODELS_WITHOUT_SEARCH = 7;
interface ModelPickerProps {
  fallbackModelIcon: any;
  allowChangeModel: boolean;
  isNewChat: boolean;
  onModelSettingsClick: () => void;
  onGlobalModelSettingsClick: () => void;
  selectedModelIDs?: string[];
  showMultiModelSelection?: boolean;
  onModelsSelected: ((...args: any[]) => void) | null | undefined;
  disabled?: boolean;
}

/** The composer's menu for choosing one model, several models, or a preset. */
export const ModelPicker = memo(function ModelPicker({
  fallbackModelIcon,
  allowChangeModel,
  isNewChat,
  onModelSettingsClick,
  onGlobalModelSettingsClick,
  selectedModelIDs = NO_MODEL_IDS,
  showMultiModelSelection = false,
  onModelsSelected,
}: ModelPickerProps) {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [dismissedNewModelIDs, setDismissedNewModelIDs] = useDismissedNewModelIDs([]);
  const { allModels, setUserInstalledModelIDs } = useInstalledModels();
  const { presets, activePreset, saveSelectionAsPreset, renameActivePreset, deletePreset } =
    useModelPresetList(selectedModelIDs);
  const installedModels = useMemo(() => allModels.filter((model) => model.installed), [allModels]);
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

  const selectModels = (modelIDs: string[]) => onModelsSelected?.(modelIDs);
  const dismissModel = (model: Model) => {
    if (model.new) {
      setDismissedNewModelIDs((modelIDs: string[]) => dismissModelID(modelIDs, model.id));
    }
    if (model.installed) {
      setUserInstalledModelIDs((modelIDs: string[]) => uninstallModelID(modelIDs, model.id));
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
                        selectedModelIDs.filter((selectedID: string) => selectedID !== modelID),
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
                  onClick={isNewChat ? onGlobalModelSettingsClick : onModelSettingsClick}
                />
              </Column>
            </ModelPickerMenu>
          </PopTransition>
        </>
      )}
    </Dropdown>
  );
});
