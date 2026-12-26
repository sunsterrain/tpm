import { useLingui } from "@lingui/react";
import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.jsx";
import { Trans } from "@lingui/react";
import { ResettableParameterField } from "./ResettableParameterField.jsx";
import { ModelParameterSelect } from "./ui/ModelParameterSelect.jsx";
const REASONING_EFFORT_OPTIONS = [
  {
    label: {
      id: "EdQY6l" /* None */,
    },
    value: "none",
  },
  {
    label: {
      id: "8GG-Pa" /* Minimal */,
    },
    value: "minimal",
  },
  {
    label: {
      id: "nTWWCZ" /* Low */,
    },
    value: "low",
  },
  {
    label: {
      id: "agPptk" /* Medium */,
    },
    value: "medium",
  },
  {
    label: {
      id: "yx_fMc" /* High */,
    },
    value: "high",
  },
  {
    label: {
      id: "3Ski8l" /* Extra High */,
    },
    value: "xhigh",
  },
  {
    label: {
      id: "CK1KXz" /* Max */,
    },
    value: "max",
  },
];

/** Reasoning effort, limited to the values the model supports. Hidden when it supports none we know. */
export function ReasoningEffortField({
  reasoningEffort,
  supportedValues,
  readOnly,
  onPatchModelParameters,
}) {
  const { i18n } = useLingui();
  const effortOptions = supportedValues
    ? REASONING_EFFORT_OPTIONS.filter((option) => supportedValues.includes(option.value))
    : REASONING_EFFORT_OPTIONS;
  if (!effortOptions.length) return null;
  const isSupported =
    !reasoningEffort || effortOptions.some((option) => option.value === reasoningEffort);
  return (
    <ResettableParameterField
      parameterName="reasoningEffort"
      elementIdPrefix="model-settings-reasoning-effort"
      labelMessageId="wdAQBn" /* Reasoning effort (reasoning models only): {0} */
      value={reasoningEffort}
      valueLabel={<CapitalizedText>{reasoningEffort}</CapitalizedText>}
      valueWhenEnabled={"medium"}
      readOnly={readOnly}
      onPatchModelParameters={onPatchModelParameters}
      hint={
        <Trans
          id="ZRNIoK" /* Constrains effort on reasoning for reasoning models. Reducing reasoning effort can result... */
        />
      }
    >
      <ModelParameterSelect
        data-element-id="model-settings-reasoning-effort-select"
        value={reasoningEffort}
        onChange={(event) =>
          onPatchModelParameters({
            reasoningEffort: event.target.value,
          })
        }
      >
        {isSupported ? null : (
          <option value={reasoningEffort}>
            {reasoningEffort} <Trans id="leFaL_" /* (Unsupported) */ />
          </option>
        )}
        {effortOptions.map((option) => (
          <option value={option.value} key={option.value}>
            {i18n._(option.label)}
          </option>
        ))}
      </ModelParameterSelect>
    </ResettableParameterField>
  );
}
