import { C } from "../OpenAIChatCompletionsAdapter.jsx";
import * as Lodash from "lodash";
export const handleBodyModelParameters = ({
  body,
  modelParameters,
  parameterDefinitions,
  parameterTransformers,
}) => {
  let d = C(parameterDefinitions);
  Object.entries(modelParameters).forEach(([l, u]) => {
    let p = d.find((o) => o.name === l);
    if (!p) return;
    let m = (
      parameterTransformers?.[p.transformer] ||
      (({ value, parameterDefinition }) => {
        if (!parameterDefinition) return null;
        let { keyName, type } = parameterDefinition;
        if ("number" === type) {
          let u = parseFloat(value);
          if (!Number.isFinite(u)) return null;
          let { min, max } = parameterDefinition;
          return (void 0 !== min && u < min) || (void 0 !== max && u > max)
            ? null
            : {
                keyName,
                value: u,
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
      value: u,
      parameterDefinition: p,
    });
    m &&
      (Array.isArray(m)
        ? m.forEach((l) => {
            Lodash.default.set(body, l.keyName, l.value);
          })
        : Lodash.default.set(body, m.keyName, m.value));
  });
};
