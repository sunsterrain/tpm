import { mergeByName } from "./openai/OpenAIChatCompletionsAdapter.ts";
import * as Lodash from "lodash";

export const applyModelParameters = ({
  body,
  modelParameters,
  parameterDefinitions,
  parameterTransformers,
}: {
  body: Record<string, any>;
  modelParameters: any;
  parameterDefinitions: any[];
  parameterTransformers?: any;
}) => {
  const definitions = mergeByName(parameterDefinitions);
  Object.entries(modelParameters).forEach(([key, modelParameter]) => {
    const matchingParameter = definitions.find((item) => item.name === key);
    if (!matchingParameter) return;
    const transformedParameter = (
      parameterTransformers?.[matchingParameter.transformer] ||
      (({
        value: parameterDefinitionOption,
        parameterDefinition,
      }: {
        value: string;
        parameterDefinition: any;
      }) => {
        if (!parameterDefinition) return null;
        const { keyName, type } = parameterDefinition;
        if (type === "number") {
          const float = parseFloat(parameterDefinitionOption);
          if (!Number.isFinite(float)) return null;
          const { min, max } = parameterDefinition;
          return (min !== undefined && float < min) || (max !== undefined && float > max)
            ? null
            : {
                keyName,
                value: float,
              };
        }
        if (type === "enum") {
          const { options: parameterDefinitionOptions } = parameterDefinition;
          if (
            !Array.isArray(parameterDefinitionOptions) ||
            !parameterDefinitionOptions.includes(parameterDefinitionOption)
          )
            return null;
        }
        return {
          keyName,
          value: parameterDefinitionOption,
        };
      })
    )({
      value: modelParameter,
      parameterDefinition: matchingParameter,
    });
    if (transformedParameter) {
      if (Array.isArray(transformedParameter)) {
        transformedParameter.forEach((item) => {
          Lodash.default.set(body, item.keyName, item.value);
        });
      } else {
        Lodash.default.set(body, transformedParameter.keyName, transformedParameter.value);
      }
    }
  });
};
