import { useLingui, Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { RangeSlider } from "../../shared/ui/RangeSlider.tsx";
import { defaultModelParameters } from "./modelDefaults.ts";
import { TotalRow } from "./ui/TotalRow.tsx";
import { ParameterField } from "./ui/ParameterField.tsx";
import type { ReactNode } from "react";

const labelClassName =
  "antialiased font-semibold flex items-center gap-x-2 sm:flex-nowrap flex-wrap";

interface ResettableParameterFieldProps {
  parameterName: string;
  elementIdPrefix: string;
  labelMessageId?: string;
  value: number | string | null | undefined;
  valueLabel?: ReactNode | bigint | Iterable<ReactNode> | Promise<ReactNode> | string[];
  valueWhenEnabled: number | string | undefined;
  readOnly?: boolean;
  hint?: ReactNode;
  onPatchModelParameters: (...args: any[]) => void;
  children: ReactNode;
}

/**
 * One model setting that stays on the provider's default (null) until the
 * user presses "Change". Its input, passed as children, shows only after that.
 */
export function ResettableParameterField({
  parameterName,
  elementIdPrefix,
  labelMessageId,
  value,
  valueLabel = value,
  valueWhenEnabled,
  readOnly,
  hint,
  onPatchModelParameters,
  children,
}: ResettableParameterFieldProps) {
  const { _ } = useLingui();
  const isDefault = value === null;

  const renderAction = () => {
    if (readOnly) {
      return null;
    }

    return (
      <LinkButton
        data-element-id={`${elementIdPrefix}-${isDefault ? "enable" : "reset"}-button`}
        onClick={() =>
          onPatchModelParameters({
            [parameterName]: isDefault
              ? valueWhenEnabled
              : (defaultModelParameters as any)[parameterName],
          })
        }
        variant="linkAuto"
        weight="semibold"
        scale="xs"
      >
        (
        {isDefault ? (
          <Trans id="o-XJ9D" /* Change */ />
        ) : (
          <Trans id="L-rMC9" /* Reset to default */ />
        )}
        )
      </LinkButton>
    );
  };

  return (
    <ParameterField
      labelClassName={labelClassName}
      label={
        <Trans
          id={labelMessageId!}
          values={{ 0: isDefault ? _({ id: "23umQ0" /* DEFAULT */ }) : valueLabel }}
        />
      }
      action={renderAction()}
      hint={hint}
    >
      {!isDefault && children}
    </ParameterField>
  );
}

interface ParameterSliderProps {
  parameterName: string;
  elementIdPrefix: string;
  value: number | null | undefined;
  definition: any;
  defaultMax: number;
  onPatchModelParameters: (event: Record<string, number>) => void;
}

/** Slider for a decimal model setting; the model's own limits win over the defaults. */
export function ParameterSlider({
  parameterName,
  elementIdPrefix,
  value,
  definition,
  defaultMax,
  onPatchModelParameters,
}: ParameterSliderProps) {
  return (
    <RangeSlider
      data-element-id={`${elementIdPrefix}-input`}
      type="range"
      plainLook
      cursor="pointer"
      className="transparent"
      value={value!}
      min={definition?.min ?? 0}
      max={definition?.max ?? defaultMax}
      step={0.01}
      onChange={(event) =>
        onPatchModelParameters({
          [parameterName]: parseFloat(event.target.value),
        })
      }
    />
  );
}

interface SliderParameterFieldProps {
  parameterName: "presencePenalty" | "frequencyPenalty" | "topP";
  elementIdPrefix: string;
  labelMessageId: string;
  value: number | null | undefined;
  valueWhenEnabled: number;
  readOnly: boolean | undefined;
  hint: ReactNode;
  definition: any;
  defaultMax: number;
  lowLabel: ReactNode;
  highLabel: ReactNode;
  onPatchModelParameters: (args: Record<string, number>) => void;
}

/** Resettable setting with a slider and a label at each end of it. */
export function SliderParameterField({
  parameterName,
  elementIdPrefix,
  labelMessageId,
  value,
  valueWhenEnabled,
  readOnly,
  hint,
  definition,
  defaultMax,
  lowLabel,
  highLabel,
  onPatchModelParameters,
}: SliderParameterFieldProps) {
  return (
    <ResettableParameterField
      parameterName={parameterName}
      elementIdPrefix={elementIdPrefix}
      labelMessageId={labelMessageId}
      value={value}
      valueWhenEnabled={valueWhenEnabled}
      readOnly={readOnly}
      hint={hint}
      onPatchModelParameters={onPatchModelParameters}
    >
      <ParameterSlider
        parameterName={parameterName}
        elementIdPrefix={elementIdPrefix}
        value={value}
        definition={definition}
        defaultMax={defaultMax}
        onPatchModelParameters={onPatchModelParameters}
      />
      <TotalRow label={lowLabel} message={highLabel} />
    </ResettableParameterField>
  );
}
