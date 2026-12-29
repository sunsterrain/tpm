import { useLingui, Trans } from "@lingui/react";
import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.tsx";
import { ResettableParameterField } from "./ResettableParameterField.tsx";
import { ModelParameterSelect } from "./ui/ModelParameterSelect.tsx";
const REASONING_EFFORT_OPTIONS = [
  {
    label: {
      id: "None",
    },
    value: "none",
  },
  {
    label: {
      id: "Minimal",
    },
    value: "minimal",
  },
  {
    label: {
      id: "Low",
    },
    value: "low",
  },
  {
    label: {
      id: "Medium",
    },
    value: "medium",
  },
  {
    label: {
      id: "High",
    },
    value: "high",
  },
  {
    label: {
      id: "Extra High",
    },
    value: "xhigh",
  },
  {
    label: {
      id: "Max",
    },
    value: "max",
  },
];

interface ReasoningEffortFieldProps {
  reasoningEffort: string | null | undefined;
  supportedValues: any[];
  readOnly: boolean | undefined;
  onPatchModelParameters: (args: { reasoningEffort: any }) => void;
}

/** Reasoning effort, limited to the values the model supports. Hidden when it supports none we know. */
export function ReasoningEffortField({
  reasoningEffort,
  supportedValues,
  readOnly,
  onPatchModelParameters,
}: ReasoningEffortFieldProps) {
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
      labelMessageId="Reasoning effort (reasoning models only): {0}"
      value={reasoningEffort}
      valueLabel={<CapitalizedText>{reasoningEffort}</CapitalizedText>}
      valueWhenEnabled={"medium"}
      readOnly={readOnly}
      onPatchModelParameters={onPatchModelParameters}
      hint={
        <Trans id="Constrains effort on reasoning for reasoning models. Reducing reasoning effort can result in faster responses and fewer tokens used on reasoning in a response. Low uses 25%, Medium uses 50%, and High uses 100% of max tokens for reasoning. None disables reasoning completely." />
      }
    >
      <ModelParameterSelect
        data-element-id="model-settings-reasoning-effort-select"
        value={reasoningEffort!}
        onChange={(event) =>
          onPatchModelParameters({
            reasoningEffort: event.target.value,
          })
        }
      >
        {isSupported ? null : (
          <option value={reasoningEffort}>
            {reasoningEffort} <Trans id="(Unsupported)" />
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
