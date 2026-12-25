import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { useMemo } from "react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { DividerBlock } from "../../../shared/ui/common/DividerBlock.jsx";
import { MenuSectionLabel } from "../../../shared/ui/common/MenuSectionLabel.jsx";
import { MenuEmptyNote } from "../../../shared/ui/layout/MenuEmptyNote.jsx";
import { MenuScrollSection } from "../../../shared/ui/layout/MenuScrollSection.jsx";
import { filterByTitleSearch } from "../../../shared/utils/text.js";
import { ModelMenuItem } from "./ModelMenuItem.jsx";
import { ModelPickerSearchInput } from "./ModelPickerSearchInput.jsx";
import { ModelPresetList } from "./ModelPresetList.jsx";

export function ModelPickerChoices({
  allModels,
  installedModels,
  newModels,
  selectedModels,
  selectedModelIDs,
  presets,
  showSearch,
  searchKeyword,
  onSearchKeywordChange,
  showMultiModelSelection,
  onSelectModels,
  onDismissModel,
  onDeletePreset,
}) {
  const filteredModels = useMemo(
    () => filterByTitleSearch(installedModels, searchKeyword),
    [installedModels, searchKeyword],
  );
  const itemProps = {
    isMultiModelActive: selectedModelIDs.length > 1,
    onSelect: (modelID) => onSelectModels([modelID]),
    onAddToSelection: showMultiModelSelection
      ? (modelID) => onSelectModels([...selectedModelIDs, modelID])
      : undefined,
  };
  return (
    <MenuScrollSection gap="2">
      {showSearch ? (
        <div className="flex-none">
          <ModelPickerSearchInput
            searchKeyword={searchKeyword}
            onChange={onSearchKeywordChange}
          />
        </div>
      ) : null}
      <Stack overflow="yAuto" scrollbar grow>
        {!searchKeyword && presets.length > 0 ? (
          <ModelPresetList
            presets={presets}
            allModels={allModels}
            onSelect={onSelectModels}
            onDelete={onDeletePreset}
          />
        ) : null}
        {newModels.length > 0 && !searchKeyword && (
          <div>
            <MenuSectionLabel>
              <Trans id="LxJO-r" /* New Models */ />
            </MenuSectionLabel>
            {newModels.map((newModel) => (
              <ModelMenuItem
                key={newModel.id}
                modelInfo={newModel}
                showNewBadge
                onDismiss={onDismissModel}
                {...itemProps}
              />
            ))}
            <DividerBlock />
          </div>
        )}
        {filteredModels
          .filter((item) => !selectedModelIDs.includes(item.id))
          .map((item) => (
            <ModelMenuItem key={item.id} modelInfo={item} {...itemProps} />
          ))}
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
        ) : selectedModels.length === installedModels.length ? (
          <MenuEmptyNote>
            <Trans id="5oRr4Y" /* End of models list */ />
          </MenuEmptyNote>
        ) : null}
      </Stack>
    </MenuScrollSection>
  );
}
