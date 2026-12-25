import { ResettableInstructionField } from "./ResettableInstructionField.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../shared/constants/ApplicationConstants.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { BlueSummary } from "./ui/BlueSummary.jsx";

export function ContextSummarySettings({ initialValues, onUpdate }) {
  const { _ } = useLingui();
  const [prompt, setPrompt] = useState(initialValues?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT);
  return (
    <details>
      <BlueSummary>
        <Trans id="JiIKww" /* Advanced Settings */ />
      </BlueSummary>
      <ResettableInstructionField
        mt="2"
        data-element-id="settings-context-summary-prompt-textarea"
        type="text"
        fullHeight
        resetElementId="settings-context-summary-reset-button"
        value={prompt}
        defaultValue={CONTEXT_LIMIT_SUMMARY_PROMPT}
        onValueChange={(newPrompt) => {
          setPrompt(newPrompt);
          onUpdate("prompt", newPrompt);
        }}
        placeholder={_({
          id: "iHZkIX" /* E.g., Summarize the conversation in bullet points. */,
        })}
      />
    </details>
  );
}
