import { useMemo } from "react";
import { createPersistedState } from "../LocalState.jsx";
import { defaultModelParameters as ChatUtilities_defaultModelParameters } from "../ChatUtilities.jsx";
const useDefaultModelParameters = createPersistedState(
  "useDefaultModelParameters",
);
function useDefaultModelParameterSettings() {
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
export { useDefaultModelParameterSettings };
