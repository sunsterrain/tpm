import { Trans } from "@lingui/react";
import { ParameterSlider, ResettableParameterField } from "./ResettableParameterField.tsx";

interface TemperatureFieldProps {
  temperature: number | null | undefined;
  definition: any;
  readOnly: boolean | undefined;
  onPatchModelParameters: (args: Record<string, number>) => void;
}

export function TemperatureField({
  temperature,
  definition,
  readOnly,
  onPatchModelParameters,
}: TemperatureFieldProps) {
  return (
    <ResettableParameterField
      parameterName="temperature"
      elementIdPrefix="model-settings-temperature"
      labelMessageId="Temperature: {0}"
      value={temperature}
      valueWhenEnabled={1}
      readOnly={readOnly}
      onPatchModelParameters={onPatchModelParameters}
      hint={
        <Trans id="Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic." />
      }
    >
      <>
        <ParameterSlider
          parameterName="temperature"
          elementIdPrefix="model-settings-temperature"
          value={temperature}
          definition={definition}
          defaultMax={2}
          onPatchModelParameters={onPatchModelParameters}
        />
        <div className="flex justify-between items-center font-semibold text-slate-600 dark:text-slate-400">
          <div>
            <Trans id="Precise" />
          </div>
          <div>
            <Trans id="Neutral" />
          </div>
          <div>
            <Trans id="Creative" />
          </div>
        </div>
      </>
    </ResettableParameterField>
  );
}
