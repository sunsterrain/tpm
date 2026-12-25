import "../SettingsPanel.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
export function SettingsFinalizeResponseResetButton({
  initialValues,
  onUpdate,
}) {
  const { _ } = useLingui();
  const [prompt, setPrompt] = useState(
    initialValues?.prompt || FINALIZE_RESPONSES_PROMPT,
  );
  return (
    <Stack fullWidth space="1">
      <Stack textSize="sm" spaceX="1">
        <span>
          <Trans id="p7xApR" /* Instruction */ />
        </span>
        {prompt !== FINALIZE_RESPONSES_PROMPT ? (
          <LinkButton
            data-element-id="settings-finalize-response-reset-button"
            onClick={() => {
              setPrompt(FINALIZE_RESPONSES_PROMPT);
              onUpdate("prompt", FINALIZE_RESPONSES_PROMPT);
            }}
            scale="xs"
          >
            (<Trans id="L-rMC9" /* Reset to default */ />)
          </LinkButton>
        ) : null}
      </Stack>
      <TextAreaField
        data-element-id="finalize-prompt-settings-input"
        rows={3}
        variant="insetSelect"
        rounded="xl"
        layout="plain"
        fullWidth
        text="base"
        className="p-3"
        value={prompt}
        onChange={(event) => {
          setPrompt(event.target.value);
          onUpdate("prompt", event.target.value);
        }}
        placeholder={_({
          id: "RswDuF" /* E.g., Combine the best parts of each response into one answer. */,
        })}
      />
    </Stack>
  );
}
