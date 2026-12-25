import { ContextLimitField } from "./ContextLimitField.jsx";
import { GeminiSafetySettings } from "./GeminiSafetySettings.jsx";
import { PromptCachingField } from "./PromptCachingField.jsx";

import { labelClassName } from "./parameterLabelClass.js";

import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo } from "react";

import { getToolNames } from "../providers/openai/OpenAIChatCompletionsAdapter.js";
import { JsonEditorTextarea } from "../providers/JsonEditorTextarea.jsx";

import { SplitRow } from "../../shared/ui/SplitRow.jsx";

import { HintBlock } from "./ui/HintBlock.jsx";

import { CapitalizedText } from "../../shared/ui/common/CapitalizedText.jsx";
import {
  ParameterSlider,
  ResettableParameterField,
  SliderParameterField,
} from "./ResettableParameterField.jsx";
import { ParameterField } from "./ui/ParameterField.jsx";

import { ModelParameterField } from "./ui/ModelParameterField.jsx";
import { ModelParameterSelect } from "./ui/ModelParameterSelect.jsx";

const REASONING_EFFORT_OPTIONS = [
  {
    label: {
      id: "EdQY6l" /* None */,
    },
    value: "none",
  },
  {
    label: {
      id: "8GG-Pa" /* Minimal */,
    },
    value: "minimal",
  },
  {
    label: {
      id: "nTWWCZ" /* Low */,
    },
    value: "low",
  },
  {
    label: {
      id: "agPptk" /* Medium */,
    },
    value: "medium",
  },
  {
    label: {
      id: "yx_fMc" /* High */,
    },
    value: "high",
  },
  {
    label: {
      id: "3Ski8l" /* Extra High */,
    },
    value: "xhigh",
  },
  {
    label: {
      id: "CK1KXz" /* Max */,
    },
    value: "max",
  },
];

export function ModelParametersEditor({
  modelParameters = {},
  onPatchModelParameters = () => {},
  supportedParameters = [],
  allowCustomParams = false,
  readOnly,
}) {
  const { i18n, _ } = useLingui();
  const {
    temperature,
    presencePenalty,
    frequencyPenalty,
    topP,
    topK,
    maxTokens,
    safetySettings,
    reasoningEffort,
    promptCachingEnabled,
    contextLimit,
    extraModelParamsEnabled,
    extraModelParamsJSON,
    imageSize,
  } = modelParameters;
  const toolNameSet = useMemo(
    () => new Set(getToolNames(supportedParameters)),
    [supportedParameters],
  );
  const parameterDefinitionsByName = useMemo(
    () =>
      Object.fromEntries(
        supportedParameters
          .filter((supportedParameter) => typeof supportedParameter == "object")
          .map((supportedParameter) => [supportedParameter.name, supportedParameter]),
      ),
    [supportedParameters],
  );
  const reasoningEffortOptions = useMemo(
    () =>
      parameterDefinitionsByName.reasoningEffort?.options
        ? REASONING_EFFORT_OPTIONS.filter((item) =>
            parameterDefinitionsByName.reasoningEffort.options.includes(item.value),
          )
        : REASONING_EFFORT_OPTIONS,
    [parameterDefinitionsByName],
  );
  const isMissing =
    !reasoningEffort ||
    reasoningEffortOptions.some(
      (reasoningEffortOption) => reasoningEffortOption.value === reasoningEffort,
    );
  return (
    <fieldset disabled={readOnly} className="space-y-4">
      {toolNameSet.has("contextLimit") && (
        <ContextLimitField
          contextLimit={contextLimit}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
        />
      )}
      {toolNameSet.has("temperature") && (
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
              definition={parameterDefinitionsByName.temperature}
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
      )}
      {toolNameSet.has("presencePenalty") && (
        <SliderParameterField
          parameterName="presencePenalty"
          elementIdPrefix="model-settings-presence-penalty"
          labelMessageId="DtKN3n" /* Presence penalty: {0} */
          value={presencePenalty}
          valueWhenEnabled={0}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans
              id="ED63fq" /* How much to penalize new tokens based on whether they appear in the text so far. Increases... */
            />
          }
          definition={parameterDefinitionsByName.presencePenalty}
          defaultMax={2}
          lowLabel={<Trans id="kJygHz" /* Balanced */ />}
          highLabel={<Trans id="9ElpTL" /* Open-minded */ />}
        />
      )}
      {toolNameSet.has("frequencyPenalty") && (
        <SliderParameterField
          parameterName="frequencyPenalty"
          elementIdPrefix="model-settings-frequency-penalty"
          labelMessageId="CHoLVk" /* Frequency penalty: {0} */
          value={frequencyPenalty}
          valueWhenEnabled={0}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans
              id="lIWqIu" /* How much to penalize new tokens based on their existing frequency in the text so far. Decr... */
            />
          }
          definition={parameterDefinitionsByName.frequencyPenalty}
          defaultMax={2}
          lowLabel={<Trans id="kJygHz" /* Balanced */ />}
          highLabel={<Trans id="ypjVz9" /* Less Repetition */ />}
        />
      )}
      {toolNameSet.has("topP") && (
        <SliderParameterField
          parameterName="topP"
          elementIdPrefix="model-settings-top-p"
          labelMessageId="fvdi5P" /* Top P: {0} */
          value={topP}
          valueWhenEnabled={1}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans
              id="p1aRIt" /* An alternative to sampling with temperature, called nucleus sampling, where the model cons... */
            />
          }
          definition={parameterDefinitionsByName.topP}
          defaultMax={1}
          lowLabel={<Trans id="6LWacs" /* Precise */ />}
          highLabel={<Trans id="0xD_Jm" /* Creative */ />}
        />
      )}
      {toolNameSet.has("topK") && (
        <ResettableParameterField
          parameterName="topK"
          elementIdPrefix="model-settings-top-k"
          labelMessageId="VhAZmC" /* Top K: {0} */
          value={topK}
          valueWhenEnabled={"5"}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans
              id="FjIVLO" /* Only sample from the top K options for each subsequent token. Used to remove "long tail" l... */
            />
          }
        >
          <ModelParameterField
            data-element-id="model-settings-top-k-input"
            type="number"
            value={topK}
            min={parameterDefinitionsByName.topK?.min ?? 0}
            max={parameterDefinitionsByName.topK?.max}
            step={1}
            onChange={(event) =>
              onPatchModelParameters({
                topK: event.target.value,
              })
            }
            placeholder="5"
          />
        </ResettableParameterField>
      )}
      {toolNameSet.has("maxTokens") && (
        <ResettableParameterField
          parameterName="maxTokens"
          elementIdPrefix="model-settings-max-tokens"
          labelMessageId="YUSYqz" /* Max tokens: {0} */
          value={maxTokens}
          valueWhenEnabled={"1000"}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans id="LSy-DK" /* The maximum number of tokens to generate before stopping. */ />
          }
        >
          <ModelParameterField
            data-element-id="model-settings-max-tokens-input"
            type="number"
            value={maxTokens}
            min={parameterDefinitionsByName.maxTokens?.min ?? 0}
            max={parameterDefinitionsByName.maxTokens?.max}
            onChange={(event) =>
              onPatchModelParameters({
                maxTokens: event.target.value,
              })
            }
            placeholder="1000"
          />
        </ResettableParameterField>
      )}
      {toolNameSet.has("safetySettings") && (
        <GeminiSafetySettings
          safetySettings={safetySettings}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
        />
      )}
      {toolNameSet.has("promptCachingEnabled") && (
        <PromptCachingField
          promptCachingEnabled={promptCachingEnabled}
          onPatchModelParameters={onPatchModelParameters}
        />
      )}
      {toolNameSet.has("reasoningEffort") && reasoningEffortOptions.length ? (
        <ResettableParameterField
          parameterName="reasoningEffort"
          elementIdPrefix="model-settings-reasoning-effort"
          labelMessageId="wdAQBn" /* Reasoning effort (reasoning models only): {0} */
          value={reasoningEffort}
          valueLabel={<CapitalizedText>{reasoningEffort}</CapitalizedText>}
          valueWhenEnabled={"medium"}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans
              id="ZRNIoK" /* Constrains effort on reasoning for reasoning models. Reducing reasoning effort can result... */
            />
          }
        >
          <ModelParameterSelect
            data-element-id="model-settings-reasoning-effort-select"
            value={reasoningEffort}
            onChange={(event) =>
              onPatchModelParameters({
                reasoningEffort: event.target.value,
              })
            }
          >
            {isMissing ? null : (
              <option value={reasoningEffort}>
                {reasoningEffort} <Trans id="leFaL_" /* (Unsupported) */ />
              </option>
            )}
            {reasoningEffortOptions.map((reasoningEffortOption) => (
              <option value={reasoningEffortOption.value} key={reasoningEffortOption.value}>
                {i18n._(reasoningEffortOption.label)}
              </option>
            ))}
          </ModelParameterSelect>
        </ResettableParameterField>
      ) : null}
      {toolNameSet.has("imageSize") && (
        <ResettableParameterField
          parameterName="imageSize"
          elementIdPrefix="model-settings-image-size"
          labelMessageId="eKU-46" /* Image resolution: {0} */
          value={imageSize}
          valueWhenEnabled={"1K"}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans
              id="nT5uCQ" /* The resolution of generated images. Higher resolutions produce more detailed images but ma... */
            />
          }
        >
          <ModelParameterSelect
            data-element-id="model-settings-image-size-select"
            value={imageSize}
            onChange={(event) =>
              onPatchModelParameters({
                imageSize: event.target.value,
              })
            }
          >
            {(parameterDefinitionsByName.imageSize?.options || ["1K", "2K", "4K"]).map(
              (imageSizeOption) => (
                <option value={imageSizeOption} key={imageSizeOption}>
                  {imageSizeOption}
                </option>
              ),
            )}
          </ModelParameterSelect>
        </ResettableParameterField>
      )}
      {allowCustomParams ? (
        <ParameterField
          labelClassName={labelClassName}
          label={<Trans id="3NliSw" /* Custom model parameters */ />}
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
            <Trans
              id="C_OtZE" /* Custom parameters are added to the request body of the API call. This setting may override... */
            />
          }
        >
          {extraModelParamsEnabled ? (
            <div>
              <HintBlock>
                <Trans id="lNYNhx" /* Enter a valid JSON object: */ />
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
      ) : null}
    </fieldset>
  );
}
