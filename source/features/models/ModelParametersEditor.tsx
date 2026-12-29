import { Box } from "../../shared/ui/Box.tsx";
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
    <Box as="fieldset" disabled={readOnly} space="4">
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
      {supportedNames.has("frequencyPenalty") && (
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
      {supportedNames.has("topP") && (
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
      {supportedNames.has("topK") && (
        <NumberParameterField
          parameterName="topK"
          elementIdPrefix="model-settings-top-k"
          labelMessageId="VhAZmC" /* Top K: {0} */
          value={topK}
          defaultValue="5"
          definition={parameterDefinitionsByName.topK}
          step={1}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans
              id="FjIVLO" /* Only sample from the top K options for each subsequent token. Used to remove "long tail" l... */
            />
          }
        />
      )}
      {supportedNames.has("maxTokens") && (
        <NumberParameterField
          parameterName="maxTokens"
          elementIdPrefix="model-settings-max-tokens"
          labelMessageId="YUSYqz" /* Max tokens: {0} */
          value={maxTokens}
          defaultValue="1000"
          definition={parameterDefinitionsByName.maxTokens}
          readOnly={readOnly}
          onPatchModelParameters={onPatchModelParameters}
          hint={
            <Trans id="LSy-DK" /* The maximum number of tokens to generate before stopping. */ />
          }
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
    </Box>
  );
}
