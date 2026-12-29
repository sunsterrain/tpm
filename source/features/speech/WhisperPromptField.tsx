import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { HintedField } from "./ui/HintedField.tsx";
import type { ReactNode } from "react";

interface WhisperPromptFieldProps {
  label: ReactNode;
  elementId: string;
  guideElementId: string;
  guideUrl: string;
  value: string | number | string[];
  onChangeValue: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
}

/** Prompt sent along with a recording, with a link to the provider's guide. */
export function WhisperPromptField({
  label,
  elementId,
  guideElementId,
  guideUrl,
  value,
  onChangeValue,
}: WhisperPromptFieldProps) {
  return (
    <HintedField
      label={label}
      data-element-id={elementId}
      placeholder={i18n._("Enter your prompt here...")}
      value={value}
      onChange={(event) => onChangeValue(event.target.value)}
    >
      <Trans
        id="* Find more information about the prompt <0>here</0>"
        components={{
          0: (
            <a
              data-element-id={guideElementId}
              href={guideUrl}
              className="hover:underline text-blue-500"
              target="_blank"
            />
          ),
        }}
      />
    </HintedField>
  );
}
