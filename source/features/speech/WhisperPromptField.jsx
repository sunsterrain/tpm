import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { HintedField } from "./ui/HintedField.jsx";

/** Prompt sent along with a recording, with a link to the provider's guide. */
export function WhisperPromptField({
  label,
  elementId,
  guideElementId,
  guideUrl,
  value,
  onChangeValue,
}) {
  return (
    <HintedField
      label={label}
      data-element-id={elementId}
      placeholder={i18n._({ id: "ZMHXQC" /* Enter your prompt here... */ })}
      value={value}
      onChange={(event) => onChangeValue(event.target.value)}
    >
      <Trans
        id="PyaHIt"
        /* * Find more information about the prompt <0>here</0> */ components={{
          0: (
            <TextLink
              data-element-id={guideElementId}
              href={guideUrl}
              variant="link"
              target="_blank"
            />
          ),
        }}
      />
    </HintedField>
  );
}
