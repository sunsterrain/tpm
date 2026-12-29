import { Trans } from "@lingui/react";
import { ParameterSlider, ResettableParameterField } from "./ResettableParameterField.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";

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
      labelMessageId="r6Q6b1" /* Temperature: {0} */
      value={temperature}
      valueWhenEnabled={1}
      readOnly={readOnly}
      onPatchModelParameters={onPatchModelParameters}
      hint={
        <Trans
          id="ScdGLq" /* Higher values like 0.8 will make the output more random, while lower values like 0.2 will... */
        />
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
        <SplitRow weight="semibold" tone="body">
          <div>
            <Trans id="6LWacs" /* Precise */ />
          </div>
          <div>
            <Trans id="proQUv" /* Neutral */ />
          </div>
          <div>
            <Trans id="0xD_Jm" /* Creative */ />
          </div>
        </SplitRow>
      </>
    </ResettableParameterField>
  );
}
