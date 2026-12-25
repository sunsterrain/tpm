import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../shared/constants/ApplicationConstants.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { BlueSummary } from "../../shared/ui/common/BlueSummary.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { InsetTextArea } from "../../shared/ui/fields/InsetTextArea.jsx";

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
        <InsetTextArea
          data-element-id="settings-context-summary-prompt-textarea"
          type="text"
          fullHeight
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
