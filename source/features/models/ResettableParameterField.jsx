import { useLingui, Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { RangeSlider } from "../../shared/ui/RangeSlider.jsx";
import { defaultModelParameters } from "./modelDefaults.ts";
import { TotalRow } from "./ui/TotalRow.jsx";
import { ParameterField } from "./ui/ParameterField.jsx";

const labelClassName =
  "antialiased font-semibold flex items-center gap-x-2 sm:flex-nowrap flex-wrap";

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
}) {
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
            [parameterName]: isDefault ? valueWhenEnabled : defaultModelParameters[parameterName],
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
          id={labelMessageId}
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

/** Slider for a decimal model setting; the model's own limits win over the defaults. */
export function ParameterSlider({
  parameterName,
  elementIdPrefix,
  value,
  definition,
  defaultMax,
  onPatchModelParameters,
}) {
  return (
    <RangeSlider
      data-element-id={`${elementIdPrefix}-input`}
      type="range"
      plainLook
      cursor="pointer"
      className="transparent"
      value={value}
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
}) {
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
