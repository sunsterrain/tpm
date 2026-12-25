import "../SettingsPanel.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { BlueSummary } from "../components/common/BlueSummary.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
export function SettingsContextSummaryResetButton({ initialValues, onUpdate }) {
  const { _ } = useLingui();
  const [prompt, setPrompt] = useState(
    initialValues?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT,
  );
  return (
    <details>
      <BlueSummary>
        <Trans id="JiIKww" /* Advanced Settings */ />
      </BlueSummary>
      <Stack mt="2" fullWidth space="1">
        <Stack textSize="sm" spaceX="1">
          <span>
            <Trans id="p7xApR" /* Instruction */ />
          </span>
          {prompt !== CONTEXT_LIMIT_SUMMARY_PROMPT ? (
            <LinkButton
              data-element-id="settings-context-summary-reset-button"
              onClick={() => {
                setPrompt(CONTEXT_LIMIT_SUMMARY_PROMPT);
                onUpdate("prompt", CONTEXT_LIMIT_SUMMARY_PROMPT);
              }}
              scale="xs"
            >
              (<Trans id="L-rMC9" /* Reset to default */ />)
            </LinkButton>
          ) : null}
        </Stack>
        <TextAreaField
          data-element-id="settings-context-summary-prompt-textarea"
          type="text"
          variant="insetSelect"
          rounded="xl"
          layout="plain"
          fullWidth
          text="base"
          fullHeight
          p="3"
          value={prompt}
          onChange={(event) => {
            setPrompt(event.target.value);
            onUpdate("prompt", event.target.value);
          }}
          placeholder={_({
            id: "iHZkIX" /* E.g., Summarize the conversation in bullet points. */,
          })}
        />
      </Stack>
    </details>
  );
}
