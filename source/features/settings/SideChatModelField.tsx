import { PromptModelSelect } from "./PromptModelSelect.tsx";
import { useMemo, useState } from "react";
import { Trans } from "@lingui/react";
import { Box } from "../../shared/ui/Box.tsx";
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
      <Box tone="strong" textSize="sm" weight="medium">
        <Trans id="GT89Hv" /* Model for side chat (Ask...) */ />
      </Box>
      <SelectHint>
        <Trans
          id="jkzfTH" /* The model used when you select text in a chat and click "Ask...". By default, side chats u... */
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
        emptyLabel={<Trans id="j9bIiQ" /* Use current chat model */ />}
      />
    </div>
  );
}
