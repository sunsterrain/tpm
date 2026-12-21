import * as React from "react";
import { LocalState_f } from "../LocalState.jsx";
import { defaultModelParameters as ChatUtilities_defaultModelParameters } from "../ChatUtilities.jsx";
let useDefaultModelParameters = LocalState_f("useDefaultModelParameters");
function DefaultModelParametersHook_f() {
  let [defaultModelParameters, setDefaultModelParameters] = useDefaultModelParameters(ChatUtilities_defaultModelParameters);
  return {
    defaultModelParameters: React.useMemo(() => ({
      ...ChatUtilities_defaultModelParameters,
      ...defaultModelParameters
    }), [defaultModelParameters]),
    setDefaultModelParameters
  };
}
export { DefaultModelParametersHook_f };
