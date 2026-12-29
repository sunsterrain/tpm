import type { ComponentProps, MouseEventHandler } from "react";

import type { Model } from "../../../shared/types";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { i18n } from "@lingui/core";
import { MinusIcon } from "../../../shared/icons/MinusIcon.tsx";

import { ModelSelectionIconButton } from "../ui/ModelSelectionIconButton.tsx";
import { ModelAndProviderIcons } from "../ModelAndProviderIcons.tsx";
import { ModelCapabilityIndicators } from "../ModelCapabilityIndicators.tsx";

import { ModelPresetNameEditor } from "./ModelPresetNameEditor.tsx";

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
        <div className="px-2">
          <ModelPresetNameEditor
            existingPreset={activePreset}
            onSave={onSavePreset}
            onRename={onRenamePreset}
          />
        </div>
      ) : null}
      {selectedModels.map((modelInfo) => (
        <div className="flex justify-between items-center gap-2" key={modelInfo.id}>
          <div
            className="flex items-center ps-2 justify-start gap-2 min-w-0 cursor-default"
            title={modelInfo.title}
            {...tooltip(modelInfo.title)}
          >
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="size6"
            />
            <p className="text-base truncate font-semibold leading-tight" title={modelInfo.title}>
              {modelInfo.title}
            </p>
          </div>
          <div className="flex items-center pe-2 gap-3">
            <ModelCapabilityIndicators modelInfo={modelInfo} />
            {selectedModels.length > 1 ? (
              <ModelSelectionIconButton
                data-element-id="model-picker-selected-model-remove-button"
                data-element-key={modelInfo.id}
                className="justify-center items-center"
                onClick={() => {
                  onRemove(modelInfo.id);
                }}
                aria-label={i18n._("Remove {0}", {
                  0: modelInfo.title,
                })}
              >
                <MinusIcon className="w-4 h-4" />
              </ModelSelectionIconButton>
            ) : null}
          </div>
        </div>
      ))}
    </SelectedModelList>
  );
}

function SelectedModelList(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col pt-2 pb-3 border-b border-slate-200 dark:border-slate-700 custom-scrollbar overflow-y-auto max-h-[150px] flex-none gap-2.5"
      {...props}
    />
  );
}
