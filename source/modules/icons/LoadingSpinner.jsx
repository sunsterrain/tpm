import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let LoadingSpinnerApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
LoadingSpinnerApi = {
  f: function (e) {
    return <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} width={20} height={20} {...e} className={(0, ChatUtilitiesApi.joinClassNames)("animate-spin", e.className)}>
        {[<circle className={"opacity-25"} cx={"12"} cy={"12"} r={"10"} stroke={"currentColor"} strokeWidth={"4"} />, <path className={"opacity-75"} fill={"currentColor"} d={"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"} />]}
      </svg>;
  }
};
export { LoadingSpinnerApi };
export const LoadingSpinner = LoadingSpinnerApi.f;
