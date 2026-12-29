import { ContextLimitField } from "./ContextLimitField.tsx";
import { GeminiSafetySettings } from "./GeminiSafetySettings.tsx";
import { PromptCachingField } from "./PromptCachingField.tsx";

import { Trans } from "@lingui/react";
import { useMemo } from "react";
import { TemperatureField } from "./TemperatureField.tsx";
import { NumberParameterField } from "./NumberParameterField.tsx";
import { ReasoningEffortField } from "./ReasoningEffortField.tsx";
import { ImageSizeField } from "./ImageSizeField.tsx";
import { CustomParametersField } from "./CustomParametersField.tsx";

import { getToolNames } from "../providers/openai/OpenAIChatCompletionsAdapter.ts";

import { SliderParameterField } from "./ResettableParameterField.tsx";

interface ModelParametersEditorProps {
  modelParameters?: any;
  onPatchModelParameters?: (...args: any[]) => void;
  supportedParameters?: any[] | undefined;
  allowCustomParams?: boolean;
  readOnly?: boolean;
}

export function ModelParametersEditor({
  modelParameters = {},
  onPatchModelParameters = () => {},
  supportedParameters = [],
  allowCustomParams = false,
  readOnly,
}: ModelParametersEditorProps) {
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
  const supportedNames = useMemo(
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
  return (
    <fieldset disabled={readOnly} className="space-y-4">
      {supportedNames.has("contextLimit") && (
        <ContextLimitField
          contextLimit={contextLimit}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
        />
      )}
      {supportedNames.has("temperature") && (
        <TemperatureField
          temperature={temperature}
          definition={parameterDefinitionsByName.temperature}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
        />
      )}
      {supportedNames.has("presencePenalty") && (
        <SliderParameterField
          parameterName="presencePenalty"
          elementIdPrefix="model-settings-presence-penalty"
          labelMessageId="Presence penalty: {0}"
          value={presencePenalty}
          valueWhenEnabled={0}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans id="How much to penalize new tokens based on whether they appear in the text so far. Increases the model's likelihood to talk about new topics." />
          }
          definition={parameterDefinitionsByName.presencePenalty}
          defaultMax={2}
          lowLabel={<Trans id="Balanced" />}
          highLabel={<Trans id="Open-minded" />}
        />
      )}
      {supportedNames.has("frequencyPenalty") && (
        <SliderParameterField
          parameterName="frequencyPenalty"
          elementIdPrefix="model-settings-frequency-penalty"
          labelMessageId="Frequency penalty: {0}"
          value={frequencyPenalty}
          valueWhenEnabled={0}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans id="How much to penalize new tokens based on their existing frequency in the text so far. Decreases the model's likelihood to repeat the same line verbatim." />
          }
          definition={parameterDefinitionsByName.frequencyPenalty}
          defaultMax={2}
          lowLabel={<Trans id="Balanced" />}
          highLabel={<Trans id="Less Repetition" />}
        />
      )}
      {supportedNames.has("topP") && (
        <SliderParameterField
          parameterName="topP"
          elementIdPrefix="model-settings-top-p"
          labelMessageId="Top P: {0}"
          value={topP}
          valueWhenEnabled={1}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans id="An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered." />
          }
          definition={parameterDefinitionsByName.topP}
          defaultMax={1}
          lowLabel={<Trans id="Precise" />}
          highLabel={<Trans id="Creative" />}
        />
      )}
      {supportedNames.has("topK") && (
        <NumberParameterField
          parameterName="topK"
          elementIdPrefix="model-settings-top-k"
          labelMessageId="Top K: {0}"
          value={topK}
          defaultValue="5"
          definition={parameterDefinitionsByName.topK}
          step={1}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans
              id={
                'Only sample from the top K options for each subsequent token. Used to remove "long tail" low probability responses. Min: 0'
              }
            />
          }
        />
      )}
      {supportedNames.has("maxTokens") && (
        <NumberParameterField
          parameterName="maxTokens"
          elementIdPrefix="model-settings-max-tokens"
          labelMessageId="Max tokens: {0}"
          value={maxTokens}
          defaultValue="1000"
          definition={parameterDefinitionsByName.maxTokens}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={<Trans id="The maximum number of tokens to generate before stopping." />}
        />
      )}
      {supportedNames.has("safetySettings") && (
        <GeminiSafetySettings
          safetySettings={safetySettings}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
        />
      )}
      {supportedNames.has("promptCachingEnabled") && (
        <PromptCachingField
          promptCachingEnabled={promptCachingEnabled}
          onPatchModelParameters={onPatchModelParameters}
        />
      )}
      {supportedNames.has("reasoningEffort") && (
        <ReasoningEffortField
          reasoningEffort={reasoningEffort}
          supportedValues={parameterDefinitionsByName.reasoningEffort?.options}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
        />
      )}
      {supportedNames.has("imageSize") && (
        <ImageSizeField
          imageSize={imageSize}
          supportedSizes={parameterDefinitionsByName.imageSize?.options || undefined}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
        />
      )}
      {allowCustomParams ? (
        <CustomParametersField
          extraModelParamsEnabled={extraModelParamsEnabled}
          extraModelParamsJSON={extraModelParamsJSON}
          onPatchModelParameters={onPatchModelParameters}
        />
      ) : null}
    </fieldset>
  );
}
