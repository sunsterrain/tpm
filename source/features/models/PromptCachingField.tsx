import { ParameterField } from "./ui/ParameterField.tsx";
import { labelClassName } from "./parameterLabelClass.ts";
import { Trans } from "@lingui/react";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Text } from "../../shared/ui/Text.tsx";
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
      label={<Trans id="g0_9nA" /* Prompt caching */ />}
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
        <Trans
          id="eVwtTb" /* Enables caching of prompts to reduce token usage in long conversations. Initial setup requ... */
        />
      }
    >
      {promptCachingEnabled ? (
        <Column gap="2">
          <Text as="div" scale="xs" tone="body">
            <Trans
              id="4D6PdY" /* The extended caching option comes with a higher cost compared to the standard option, but... */
            />
          </Text>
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
              <Trans id="TJBHlP" /* Standard */ />
            </option>
            <option value="extended">
              <Trans id="HtEG00" /* Extended */ />
            </option>
          </ModelParameterSelect>
        </Column>
      ) : null}
    </ParameterField>
  );
}
