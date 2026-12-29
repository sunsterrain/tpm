import { PromptModelSelect } from "./PromptModelSelect.tsx";
import { useMemo, useState } from "react";
import { Trans } from "@lingui/react";

import { SelectHint } from "./ui/SelectHint.tsx";

interface SideChatModelFieldProps {
  modelOptions: any[];
  initialValues: { model: string };
  onUpdate: (event: string, fieldValue: string) => void;
}

export function SideChatModelField({
  modelOptions,
  initialValues,
  onUpdate,
}: SideChatModelFieldProps) {
  const [selectedModelID, setSelectedModelID] = useState(initialValues?.model || "");
  const modelTitlesByID = useMemo(
    () => Object.fromEntries(modelOptions.map((modelOption) => [modelOption.id, modelOption])),
    [modelOptions],
  );
  return (
    <div>
      <div className="text-slate-900 dark:text-white text-sm font-medium">
        <Trans id="Model for side chat (Ask...)" />
      </div>
      <SelectHint>
        <Trans
          id={
            'The model used when you select text in a chat and click "Ask...". By default, side chats use the current model of the chat. Changing the model inside a side chat window also updates this setting for future side chats.'
          }
        />
      </SelectHint>
      <PromptModelSelect
        elementId="settings-internal-prompts-side-chat-model-select"
        modelID={selectedModelID}
        modelTitlesByID={modelTitlesByID}
        modelOptions={modelOptions}
        onModelChange={(newModelID) => {
          setSelectedModelID(newModelID);
          onUpdate("model", newModelID);
        }}
        emptyLabel={<Trans id="Use current chat model" />}
      />
    </div>
  );
}
