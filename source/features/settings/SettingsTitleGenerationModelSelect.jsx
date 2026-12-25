import { chatTitlePrompt } from "../chat/generation/prompts.js";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { BlueSummary } from "../../shared/ui/common/BlueSummary.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { BodyText } from "../../shared/ui/common/BodyText.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.jsx";
import { InsetTextArea } from "../../shared/ui/fields/InsetTextArea.jsx";
import { SelectHint } from "../../shared/ui/layout/SelectHint.jsx";

export function SettingsTitleGenerationModelSelect({
  modelOptions,
  initialValues,
  onUpdate,
}) {
  const { _ } = useLingui();
  const [inputText, setInputText] = useState(initialValues?.model || "");
  const [chatTitlePrompt2, setChatTitlePrompt2] = useState(
    initialValues?.prompt || chatTitlePrompt,
  );
  const modelTitlesByID = useMemo(
    () =>
      Object.fromEntries(
        modelOptions.map((modelOption) => [modelOption.id, modelOption]),
      ),
    [modelOptions],
  );
  return (
    <details>
      <BlueSummary>
        <Trans id="JiIKww" /* Advanced Settings */ />
      </BlueSummary>
      <div>
        <Stack mt="2">
          <BodyText>
            <Trans id="IYfgnQ" /* Model for title generation */ />
          </BodyText>
          <SelectHint>
            <Trans
              id="_WLkpC" /* By default, the app will select an optimized model for title generation. You can override... */
            />
          </SelectHint>
          <InsetSelectField
            data-element-id="settings-title-generation-model-select"
            mt="1"
            value={modelTitlesByID[inputText] ? inputText : ""}
            onChange={(event) => {
              setInputText(event.target.value);
              onUpdate("model", event.target.value);
            }}
          >
            <option value={""}>
              <Trans id="R9Khdg" /* Auto */ />
            </option>
            {modelOptions.map((modelOption) => (
              <option value={modelOption.id} key={modelOption.id}>
                {modelOption.title}
              </option>
            ))}
          </InsetSelectField>
        </Stack>
        <Stack mt="4" fullWidth space="1">
          <Stack textSize="sm" spaceX="1">
            <span>
              <Trans id="p7xApR" /* Instruction */ />
            </span>
            {chatTitlePrompt2 !== chatTitlePrompt ? (
              <LinkButton
                data-element-id="settings-title-generation-reset-button"
                onClick={() => {
                  setChatTitlePrompt2(chatTitlePrompt);
                  onUpdate("prompt", chatTitlePrompt);
                }}
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            ) : null}
          </Stack>
          <InsetTextArea
            data-element-id="settings-title-generation-prompt-textarea"
            type="text"
            fullHeight
            value={chatTitlePrompt2}
            onChange={(event) => {
              setChatTitlePrompt2(event.target.value);
              onUpdate("prompt", event.target.value);
            }}
            placeholder={_({
              id: "RZceWA" /* E.g., Provide a title in Spanish. */,
            })}
          />
        </Stack>
      </div>
    </details>
  );
}
