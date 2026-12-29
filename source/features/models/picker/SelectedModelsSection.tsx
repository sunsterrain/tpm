import type { Model } from "../../../shared/types";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { i18n } from "@lingui/core";
import { MinusIcon } from "../../../shared/icons/MinusIcon.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { ModelSelectionIconButton } from "../ui/ModelSelectionIconButton.tsx";
import { ModelAndProviderIcons } from "../ModelAndProviderIcons.tsx";
import { ModelCapabilityIndicators } from "../ModelCapabilityIndicators.tsx";
import { SelectedModelList, SelectedModelRow, SelectedModelTitle } from "./ModelPickerElements.tsx";
import { ModelPresetNameEditor } from "./ModelPresetNameEditor.tsx";
import type { MouseEventHandler } from "react";

interface SelectedModelsSectionProps {
  selectedModels: Model[];
  showPresetName: boolean;
  activePreset: any;
  onSavePreset: MouseEventHandler<HTMLButtonElement>;
  onRenamePreset: (name: string) => void;
  onRemove: (modelID: string) => void;
}

export function SelectedModelsSection({
  selectedModels,
  showPresetName,
  activePreset,
  onSavePreset,
  onRenamePreset,
  onRemove,
}: SelectedModelsSectionProps) {
  return (
    <SelectedModelList>
      {showPresetName ? (
        <Stack px="2">
          <ModelPresetNameEditor
            existingPreset={activePreset}
            onSave={onSavePreset}
            onRename={onRenamePreset}
          />
        </Stack>
      ) : null}
      {selectedModels.map((modelInfo) => (
        <SplitRow gap="2" key={modelInfo.id}>
          <SelectedModelRow title={modelInfo.title} {...tooltip(modelInfo.title)}>
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="size6"
            />
            <SelectedModelTitle title={modelInfo.title}>{modelInfo.title}</SelectedModelTitle>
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
                <MinusIcon size="4" />
              </ModelSelectionIconButton>
            ) : null}
          </Row>
        </SplitRow>
      ))}
    </SelectedModelList>
  );
}
