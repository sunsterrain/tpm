import "../SettingsPanel.jsx";
import { chatTitlePrompt } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";
import { BlueSummary } from "../components/common/BlueSummary.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { BodyText } from "../components/common/BodyText.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
export function SettingsTitleGenerationModelSelect({
  modelOptions,
  initialValues,
  onUpdate,
}) {
  const { _ } = useLingui();
  const [state, setState] = useState(initialValues?.model || "");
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
          <Stack
            mt="1"
            className="text-slate-500 dark:text-slate-400"
            textSize="xs"
            fullWidth
          >
            <Trans
              id="_WLkpC" /* By default, the app will select an optimized model for title generation. You can override... */
            />
          </Stack>
          <SelectField
            data-element-id="settings-title-generation-model-select"
            variant="insetSelect"
            scale="selectTall"
            rounded="lg"
            layout="plain"
            className="mt-1"
            value={modelTitlesByID[state] ? state : ""}
            onChange={(event) => {
              setState(event.target.value);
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
          </SelectField>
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
          <TextAreaField
            data-element-id="settings-title-generation-prompt-textarea"
            type="text"
            variant="insetSelect"
            rounded="xl"
            layout="plain"
            fullWidth
            text="base"
            className="p-3 h-full"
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
