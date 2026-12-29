import { ResettableInstructionField } from "./ResettableInstructionField.tsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../../shared/constants/ApplicationConstants.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { BlueSummary } from "./ui/BlueSummary.tsx";

interface ContextSummarySettingsProps {
  initialValues: { enabled: boolean; prompt: string };
  onUpdate: (event: string, fieldValue: string) => void;
}

export function ContextSummarySettings({ initialValues, onUpdate }: ContextSummarySettingsProps) {
  const { _: translate } = useLingui();
  const [prompt, setPrompt] = useState(initialValues?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT);
  return (
    <details>
      <BlueSummary>
        <Trans id="Advanced Settings" />
      </BlueSummary>
      <ResettableInstructionField
        className="mt-2"
        fullHeight
        data-element-id="settings-context-summary-prompt-textarea"
        type="text"
        resetElementId="settings-context-summary-reset-button"
        value={prompt}
        defaultValue={CONTEXT_LIMIT_SUMMARY_PROMPT}
        onValueChange={(newPrompt) => {
          setPrompt(newPrompt);
          onUpdate("prompt", newPrompt);
        }}
        placeholder={translate("E.g., Summarize the conversation in bullet points.")}
      />
    </details>
  );
}
