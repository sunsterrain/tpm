import { useMemo } from "react";
import { defaultModelParameters as ChatUtilities_defaultModelParameters } from "./modelDefaults.js";
import { useDefaultModelParameters } from "./modelPreferences.js";

export function useDefaultModelParameterSettings() {
  const [defaultModelParameters, setDefaultModelParameters] =
    useDefaultModelParameters(ChatUtilities_defaultModelParameters);
  return {
    defaultModelParameters: useMemo(
      () => ({
        ...ChatUtilities_defaultModelParameters,
        ...defaultModelParameters,
      }),
      [defaultModelParameters],
    ),
    setDefaultModelParameters,
  };
}
