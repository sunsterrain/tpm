import { PromptModelSelect } from "./PromptModelSelect.tsx";
import { ResettableInstructionField } from "./ResettableInstructionField.tsx";

import { chatTitlePrompt } from "../chat/generation/prompts.ts";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { BlueSummary } from "./ui/BlueSummary.tsx";

import { SelectHint } from "./ui/SelectHint.tsx";

interface TitleGenerationSettingsProps {
  modelOptions: any[];
  initialValues: { prompt: string; model: string };
  onUpdate: (event: string, fieldValue: string) => void;
}

export function TitleGenerationSettings({
  modelOptions,
  initialValues,
  onUpdate,
}: TitleGenerationSettingsProps) {
  const { _: translate } = useLingui();
  const [selectedModelID, setSelectedModelID] = useState(initialValues?.model || "");
  const [draftTitlePrompt, setDraftTitlePrompt] = useState(
    initialValues?.prompt || chatTitlePrompt,
  );
  const modelTitlesByID = useMemo(
    () => Object.fromEntries(modelOptions.map((modelOption) => [modelOption.id, modelOption])),
    [modelOptions],
  );
  return (
    <details>
      <BlueSummary>
        <Trans id="Advanced Settings" />
      </BlueSummary>
      <div>
        <div className="mt-2">
          <div className="text-sm text-slate-900 dark:text-white">
            <Trans id="Model for title generation" />
          </div>
          <SelectHint>
            <Trans id="By default, the app will select an optimized model for title generation. You can override this setting here." />
          </SelectHint>
          <PromptModelSelect
            elementId="settings-title-generation-model-select"
            modelID={selectedModelID}
            modelTitlesByID={modelTitlesByID}
            modelOptions={modelOptions}
            onModelChange={(newModelID) => {
              setSelectedModelID(newModelID);
              onUpdate("model", newModelID);
            }}
            emptyLabel={<Trans id="Auto" />}
          />
        </div>
        <ResettableInstructionField
          className="mt-4"
          fullHeight
          data-element-id="settings-title-generation-prompt-textarea"
          type="text"
          resetElementId="settings-title-generation-reset-button"
          value={draftTitlePrompt}
          defaultValue={chatTitlePrompt}
          onValueChange={(newPrompt) => {
            setDraftTitlePrompt(newPrompt);
            onUpdate("prompt", newPrompt);
          }}
          placeholder={translate("E.g., Provide a title in Spanish.")}
        />
      </div>
    </details>
  );
}
