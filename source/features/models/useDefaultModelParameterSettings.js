import { useMemo } from "react";
import { defaultModelParameters as builtInModelParameters } from "./modelDefaults.js";
import { useDefaultModelParameters } from "./modelPreferences.js";

export function useDefaultModelParameterSettings() {
  const [defaultModelParameters, setDefaultModelParameters] =
    useDefaultModelParameters(builtInModelParameters);
  return {
    defaultModelParameters: useMemo(
      () => ({
        ...builtInModelParameters,
        ...defaultModelParameters,
      }),
      [defaultModelParameters],
    ),
    setDefaultModelParameters,
  };
}
