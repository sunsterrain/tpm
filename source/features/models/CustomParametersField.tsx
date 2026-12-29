import type { SetStateAction } from "react";
import { Trans } from "@lingui/react";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { JsonEditorTextarea } from "../providers/JsonEditorTextarea.tsx";
import { ParameterField } from "./ui/ParameterField.tsx";
import { HintBlock } from "./ui/HintBlock.tsx";
import { labelClassName } from "./parameterLabelClass.ts";

interface CustomParametersFieldProps {
  extraModelParamsEnabled: boolean | undefined;
  extraModelParamsJSON: boolean;
  onPatchModelParameters: (
    args:
      | { extraModelParamsEnabled: SetStateAction<boolean> }
      | { extraModelParamsJSON: string | boolean },
  ) => void;
}

/** Extra JSON parameters added to every request, with a switch to turn them on. */
export function CustomParametersField({
  extraModelParamsEnabled,
  extraModelParamsJSON,
  onPatchModelParameters,
}: CustomParametersFieldProps) {
  return (
    <ParameterField
      labelClassName={labelClassName}
      label={<Trans id="Custom model parameters" />}
      action={
        <ConfigurableToggleSwitch
          data-element-id="model-settings-extra-params-toggle"
          size="small"
          enabled={extraModelParamsEnabled}
          setEnabled={(extraModelParamsEnabled) =>
            onPatchModelParameters({
              extraModelParamsEnabled,
            })
          }
        />
      }
      hint={
        <Trans id="Custom parameters are added to the request body of the API call. This setting may overrides some of the above settings if the parameter name matches. Please make sure that the model you are using supports the parameters you are adding." />
      }
    >
      {extraModelParamsEnabled ? (
        <div>
          <HintBlock>
            <Trans id="Enter a valid JSON object:" />
          </HintBlock>
          <JsonEditorTextarea
            jsonObjectOnly={true}
            defaultValue={extraModelParamsJSON || "{}"}
            onChange={(event) =>
              onPatchModelParameters({
                extraModelParamsJSON: event,
              })
            }
          />
        </div>
      ) : null}
    </ParameterField>
  );
}
