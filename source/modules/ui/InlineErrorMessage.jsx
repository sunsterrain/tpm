import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { AlertCircleIconApi as AlertCircleIconApiImport } from "../icons/AlertCircleIcon.jsx";
let InlineErrorMessageApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  AlertCircleIconApi = AlertCircleIconApiImport;
InlineErrorMessageApi = {
  f: function ({
    message
  }) {
    return <div className={"flex items-start gap-2 rounded-lg border border-red-200 dark:border-red-700/50 bg-red-50 dark:bg-red-900/30 px-3 py-2 text-sm text-red-700 dark:text-red-300"}>
        {[<AlertCircleIcon className={"w-4 h-4 mt-0.5 shrink-0"} />, <p className={"whitespace-pre-wrap break-words"}>{message}</p>]}
      </div>;
  }
};
export { InlineErrorMessageApi };
export const InlineErrorMessage = InlineErrorMessageApi.f;
