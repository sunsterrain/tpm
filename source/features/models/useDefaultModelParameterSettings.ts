import { useMemo } from "react";
import { defaultModelParameters as builtInModelParameters } from "./modelDefaults.ts";
import { useDefaultModelParameters } from "./modelPreferences.ts";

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
