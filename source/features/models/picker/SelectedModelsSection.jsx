import { i18n } from "@lingui/core";
import { MinusIcon } from "../../../shared/icons/MinusIcon.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { ModelSelectionIconButton } from "../../../shared/ui/icons/ModelSelectionIconButton.jsx";
import { ModelAndProviderIcons } from "../ModelAndProviderIcons.jsx";
import { ModelCapabilityIndicators } from "../ModelCapabilityIndicators.jsx";
import {
  SelectedModelList,
  SelectedModelRow,
  SelectedModelTitle,
} from "./ModelPickerElements.jsx";
import { ModelSettingsPresetNameInput } from "./ModelSettingsPresetNameInput.jsx";

export function SelectedModelsSection({
  selectedModels,
  showPresetName,
  activePreset,
  onSavePreset,
  onRenamePreset,
  onRemove,
}) {
  return (
    <SelectedModelList>
      {showPresetName ? (
        <Stack px="2">
          <ModelSettingsPresetNameInput
            existingPreset={activePreset}
            onSave={onSavePreset}
            onRename={onRenamePreset}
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
                  onRemove(modelInfo.id);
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
  );
}
