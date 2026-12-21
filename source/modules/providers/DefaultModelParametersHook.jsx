import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let DefaultModelParametersHookApi;
var React = ReactImport,
  LocalStateApi = LocalStateApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
let useDefaultModelParameters = (0, LocalStateApi.f)("useDefaultModelParameters");
DefaultModelParametersHookApi = {
  f: function () {
    let [defaultModelParameters, setDefaultModelParameters] = useDefaultModelParameters(ChatUtilitiesApi.defaultModelParameters);
    return {
      defaultModelParameters: (0, React.useMemo)(() => ({
        ...ChatUtilitiesApi.defaultModelParameters,
        ...defaultModelParameters
      }), [defaultModelParameters]),
      setDefaultModelParameters
    };
  }
};
export { DefaultModelParametersHookApi };
