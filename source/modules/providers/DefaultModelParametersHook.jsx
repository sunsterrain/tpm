import * as React from "react";
import { createPersistedState } from "../LocalState.jsx";
import { defaultModelParameters as ChatUtilities_defaultModelParameters } from "../ChatUtilities.jsx";
let useDefaultModelParameters = createPersistedState(
  "useDefaultModelParameters",
);
function useDefaultModelParameterSettings() {
  let [defaultModelParameters, setDefaultModelParameters] =
    useDefaultModelParameters(ChatUtilities_defaultModelParameters);
  return {
    defaultModelParameters: React.useMemo(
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
