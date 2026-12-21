import * as React from "react";
import { LocalState } from "../LocalState.jsx";
import { defaultModelParameters as ChatUtilities_defaultModelParameters } from "../ChatUtilities.jsx";
let useDefaultModelParameters = LocalState("useDefaultModelParameters");
function DefaultModelParametersHook() {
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
export { DefaultModelParametersHook };
