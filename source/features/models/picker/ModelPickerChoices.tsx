import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { useMemo, type Dispatch, type SetStateAction } from "react";

import { DividerBlock } from "../../../shared/ui/common/DividerBlock.tsx";
import { MenuSectionLabel } from "../ui/MenuSectionLabel.tsx";
import { MenuEmptyNote } from "../../../shared/ui/layout/MenuEmptyNote.tsx";
import { MenuScrollSection } from "../../../shared/ui/layout/MenuScrollSection.tsx";
import { filterByTitleSearch } from "../../../shared/utils/text.ts";
import { ModelMenuItem } from "./ModelMenuItem.tsx";
import { ModelPickerSearchInput } from "./ModelPickerSearchInput.tsx";
import { ModelPresetList } from "./ModelPresetList.tsx";
import type { Model } from "../../../shared/types";
import { HelpText } from "../../../shared/ui/HelpText.tsx";

interface ModelPickerChoicesProps {
  allModels: Model[];
  installedModels: Model[];
  newModels: Model[];
  selectedModels: Model[];
  selectedModelIDs: string[];
  presets: any[];
  showSearch: boolean;
  searchKeyword: string;
  onSearchKeywordChange: Dispatch<SetStateAction<string>>;
  showMultiModelSelection: boolean;
  onSelectModels: (modelIDs: string[]) => void;
  onDismissModel: (model: Model) => void;
  onDeletePreset: (presetID: string) => void;
}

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
}: ModelPickerChoicesProps) {
  const filteredModels = useMemo(
    () => filterByTitleSearch(installedModels, searchKeyword),
    [installedModels, searchKeyword],
  );
  const itemProps = {
    isMultiModelActive: selectedModelIDs.length > 1,
    onSelect: (modelID: string) => onSelectModels([modelID]),
    onAddToSelection: showMultiModelSelection
      ? (modelID: string) => onSelectModels([...selectedModelIDs, modelID])
      : undefined,
  };
  return (
    <MenuScrollSection className="gap-2">
      {showSearch ? (
        <div className="flex-none">
          <ModelPickerSearchInput searchKeyword={searchKeyword} onChange={onSearchKeywordChange} />
        </div>
      ) : null}
      <div className="overflow-y-auto custom-scrollbar flex-1">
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
              <Trans id="New Models" />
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
          <HelpText as="div" className="py-4 text-center">
            <Trans
              id={'No models found for "{searchKeyword}"'}
              values={{
                searchKeyword,
              }}
            />
          </HelpText>
        ) : null}
        {installedModels.length === 0 ? (
          <MenuItem disabled={true} key="no-models">
            <MenuEmptyNote data-element-id="model-picker-no-models-item" onClick={() => {}}>
              <Trans id="No models available. Navigate to the 'Models' page to enable more." />
            </MenuEmptyNote>
          </MenuItem>
        ) : selectedModels.length === installedModels.length ? (
          <MenuEmptyNote>
            <Trans id="End of models list" />
          </MenuEmptyNote>
        ) : null}
      </div>
    </MenuScrollSection>
  );
}
