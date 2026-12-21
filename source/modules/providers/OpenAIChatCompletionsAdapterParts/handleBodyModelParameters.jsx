import { C } from "../OpenAIChatCompletionsAdapter.jsx";
import * as Lodash from "lodash";
export const handleBodyModelParameters = ({
  body,
  modelParameters,
  parameterDefinitions,
  parameterTransformers,
}) => {
  let items = C(parameterDefinitions);
  Object.entries(modelParameters).forEach(([value2, value3]) => {
    let found = items.find((item) => item.name === value2);
    if (!found) return;
    let value4 = (
      parameterTransformers?.[found.transformer] ||
      (({ value, parameterDefinition }) => {
        if (!parameterDefinition) return null;
        let { keyName, type } = parameterDefinition;
        if ("number" === type) {
          let float = parseFloat(value);
          if (!Number.isFinite(float)) return null;
          let { min, max } = parameterDefinition;
          return (void 0 !== min && float < min) ||
            (void 0 !== max && float > max)
            ? null
            : {
                keyName,
                value: float,
              };
        }
        if ("enum" === type) {
          let { options } = parameterDefinition;
          if (!Array.isArray(options) || !options.includes(value)) return null;
        }
        return {
          keyName,
          value,
        };
      })
    )({
      value: value3,
      parameterDefinition: found,
    });
    value4 &&
      (Array.isArray(value4)
        ? value4.forEach((item) => {
            Lodash.default.set(body, item.keyName, item.value);
          })
        : Lodash.default.set(body, value4.keyName, value4.value));
  });
};
