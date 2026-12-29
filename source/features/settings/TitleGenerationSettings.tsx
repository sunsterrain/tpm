import { PromptModelSelect } from "./PromptModelSelect.tsx";
import { ResettableInstructionField } from "./ResettableInstructionField.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { chatTitlePrompt } from "../chat/generation/prompts.ts";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { BlueSummary } from "./ui/BlueSummary.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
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
  const { _ } = useLingui();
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
        <Trans id="JiIKww" /* Advanced Settings */ />
      </BlueSummary>
      <div>
        <Stack mt="2">
          <Text as="div" scale="sm" tone="strong">
            <Trans id="IYfgnQ" /* Model for title generation */ />
          </Text>
          <SelectHint>
            <Trans
              id="_WLkpC" /* By default, the app will select an optimized model for title generation. You can override... */
            />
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
            emptyLabel={<Trans id="R9Khdg" /* Auto */ />}
          />
        </Stack>
        <ResettableInstructionField
          mt="4"
          data-element-id="settings-title-generation-prompt-textarea"
          type="text"
          fullHeight
          resetElementId="settings-title-generation-reset-button"
          value={draftTitlePrompt}
          defaultValue={chatTitlePrompt}
          onValueChange={(newPrompt) => {
            setDraftTitlePrompt(newPrompt);
            onUpdate("prompt", newPrompt);
          }}
          placeholder={_({
            id: "RZceWA" /* E.g., Provide a title in Spanish. */,
          })}
        />
      </div>
    </details>
  );
}
