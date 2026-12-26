import { ResettableParameterField } from "./ResettableParameterField.jsx";
import { ModelParameterField } from "./ui/ModelParameterField.jsx";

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
}) {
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
        value={value}
        min={definition?.min ?? 0}
        max={definition?.max}
        step={step}
        onChange={(event) => onPatchModelParameters({ [parameterName]: event.target.value })}
        placeholder={defaultValue}
      />
    </ResettableParameterField>
  );
}
