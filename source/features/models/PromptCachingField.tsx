import { ParameterField } from "./ui/ParameterField.tsx";
import { labelClassName } from "./parameterLabelClass.ts";
import { Trans } from "@lingui/react";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";

import { ModelParameterSelect } from "./ui/ModelParameterSelect.tsx";

interface PromptCachingFieldProps {
  promptCachingEnabled: any;
  onPatchModelParameters: (...args: any[]) => void;
}

export function PromptCachingField({
  promptCachingEnabled,
  onPatchModelParameters,
}: PromptCachingFieldProps) {
  return (
    <ParameterField
      labelClassName={labelClassName}
      label={<Trans id="Prompt caching" />}
      action={
        <ConfigurableToggleSwitch
          data-element-id="model-settings-prompt-caching-toggle"
          size="small"
          enabled={!!promptCachingEnabled}
          setEnabled={(promptCachingEnabled) =>
            onPatchModelParameters({
              promptCachingEnabled,
            })
          }
        />
      }
      hint={
        <Trans id="Enables caching of prompts to reduce token usage in long conversations. Initial setup requires extra tokens but provides significant savings later. Model support and minimum token requirements vary by provider." />
      }
    >
      {promptCachingEnabled ? (
        <div className="flex flex-col gap-2">
          <div className="text-xs text-slate-600 dark:text-slate-400">
            <Trans id="The extended caching option comes with a higher cost compared to the standard option, but it offers an extended caching duration. If the provider does not support extended caching, the system will default to the standard option." />
          </div>
          <ModelParameterSelect
            data-element-id="promt-caching-select"
            value={promptCachingEnabled === "extended" ? "extended" : "standard"}
            onChange={(event) =>
              onPatchModelParameters({
                promptCachingEnabled: event.target.value,
              })
            }
          >
            <option value="standard">
              <Trans id="Standard" />
            </option>
            <option value="extended">
              <Trans id="Extended" />
            </option>
          </ModelParameterSelect>
        </div>
      ) : null}
    </ParameterField>
  );
}
