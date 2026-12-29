import { ResettableParameterField } from "./ResettableParameterField.tsx";
import { ModelParameterField } from "./ui/ModelParameterField.tsx";
import type { ComponentProps } from "react";

type NumberParameterFieldProps = Omit<
  WithDefaults<
    ComponentProps<typeof ResettableParameterField>,
    | "parameterName"
    | "elementIdPrefix"
    | "value"
    | "valueWhenEnabled"
    | "onPatchModelParameters"
    | "children"
  >,
  | "parameterName"
  | "elementIdPrefix"
  | "value"
  | "defaultValue"
  | "definition"
  | "step"
  | "onPatchModelParameters"
> & {
  parameterName: "topK" | "maxTokens";
  elementIdPrefix: string;
  value: number | null | undefined;
  defaultValue: string;
  definition: any;
  step?: number;
  onPatchModelParameters: (args: Record<string, any>) => void;
};

/** A resettable model parameter that is typed in as a number. */
export function NumberParameterField({
  parameterName,
  elementIdPrefix,
  value,
  defaultValue,
  definition,
  step,
  onPatchModelParameters,
  ...fieldProps
}: NumberParameterFieldProps) {
  return (
    <ResettableParameterField
      parameterName={parameterName}
      elementIdPrefix={elementIdPrefix}
      value={value}
      valueWhenEnabled={defaultValue}
      onPatchModelParameters={onPatchModelParameters}
      {...fieldProps}
    >
      <ModelParameterField
        data-element-id={`${elementIdPrefix}-input`}
        type="number"
        value={value!}
        min={definition?.min ?? 0}
        max={definition?.max}
        step={step}
        onChange={(event) => onPatchModelParameters({ [parameterName]: event.target.value })}
        placeholder={defaultValue}
      />
    </ResettableParameterField>
  );
}
