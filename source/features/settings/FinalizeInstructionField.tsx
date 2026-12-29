import { ResettableInstructionField } from "./ResettableInstructionField.tsx";
import { FINALIZE_RESPONSES_PROMPT } from "../../shared/constants/ApplicationConstants.ts";
import { useLingui } from "@lingui/react";
import { useState } from "react";

interface FinalizeInstructionFieldProps {
  initialValues: { prompt: string };
  onUpdate: (event: string, fieldValue: string) => void;
}

export function FinalizeInstructionField({
  initialValues,
  onUpdate,
}: FinalizeInstructionFieldProps) {
  const { _ } = useLingui();
  const [prompt, setPrompt] = useState(initialValues?.prompt || FINALIZE_RESPONSES_PROMPT);
  return (
    <ResettableInstructionField
      data-element-id="finalize-prompt-settings-input"
      rows={3}
      resetElementId="settings-finalize-response-reset-button"
      value={prompt}
      defaultValue={FINALIZE_RESPONSES_PROMPT}
      onValueChange={(newPrompt) => {
        setPrompt(newPrompt);
        onUpdate("prompt", newPrompt);
      }}
      placeholder={_({
        id: "RswDuF" /* E.g., Combine the best parts of each response into one answer. */,
      })}
    />
  );
}
