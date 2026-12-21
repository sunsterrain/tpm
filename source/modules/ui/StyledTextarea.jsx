import { JoinClassNames } from "./JoinClassNames.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { JoinClassNamesApi as JoinClassNamesApiImport } from "./JoinClassNames.jsx";
let StyledTextareaApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  JoinClassNamesApi = JoinClassNamesApiImport;
StyledTextareaApi = {
  f: function ({
    className,
    ...n
  }) {
    return <textarea className={(0, JoinClassNames)("bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl w-full", className)} {...n} />;
  }
};
export { StyledTextareaApi };
export const StyledTextarea = StyledTextareaApi.f;
