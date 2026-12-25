import { useMemo, useState } from "react";
import { Trans } from "@lingui/react";
import { Box } from "../../shared/ui/Box.jsx";
import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.jsx";
import { SelectHint } from "../../shared/ui/layout/SelectHint.jsx";

export function SettingsInternalPromptsSideChatModelSelect({
  modelOptions,
  initialValues,
  onUpdate,
}) {
  const [inputText, setInputText] = useState(initialValues?.model || "");
  const modelTitlesByID = useMemo(
    () =>
      Object.fromEntries(
        modelOptions.map((modelOption) => [modelOption.id, modelOption]),
      ),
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
      <InsetSelectField
        data-element-id="settings-internal-prompts-side-chat-model-select"
        mt="1"
        value={modelTitlesByID[inputText] ? inputText : ""}
        onChange={(event) => {
          setInputText(event.target.value);
          onUpdate("model", event.target.value);
        }}
      >
        <option value={""}>
          <Trans id="j9bIiQ" /* Use current chat model */ />
        </option>
        {modelOptions.map((modelOption) => (
          <option value={modelOption.id} key={modelOption.id}>
            {modelOption.title}
          </option>
        ))}
      </InsetSelectField>
    </div>
  );
}
