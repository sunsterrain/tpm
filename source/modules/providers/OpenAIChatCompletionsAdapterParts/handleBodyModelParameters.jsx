import { C } from "../OpenAIChatCompletionsAdapter.jsx";
import * as Lodash from "lodash";
export const handleBodyModelParameters = ({
  body,
  modelParameters,
  parameterDefinitions,
  parameterTransformers,
}) => {
  const items = C(parameterDefinitions);
  Object.entries(modelParameters).forEach(([key, modelParameter]) => {
    const found = items.find((item) => item.name === key);
    if (!found) return;
    const value4 = (
      parameterTransformers?.[found.transformer] ||
      (({ value: parameterDefinitionOption, parameterDefinition }) => {
        if (!parameterDefinition) return null;
        const { keyName, type } = parameterDefinition;
        if (type === "number") {
          const float = parseFloat(parameterDefinitionOption);
          if (!Number.isFinite(float)) return null;
          const { min, max } = parameterDefinition;
          return (min !== undefined && float < min) ||
            (max !== undefined && float > max)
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
      parameterDefinition: found,
    });
    if (value4) {
      if (Array.isArray(value4)) {
        value4.forEach((item) => {
          Lodash.default.set(body, item.keyName, item.value);
        });
      } else {
        Lodash.default.set(body, value4.keyName, value4.value);
      }
    }
  });
};
