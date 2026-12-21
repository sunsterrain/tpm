import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
let StyledTextInputApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
StyledTextInputApi = {
  f: function (e) {
    return <input type={"text"} className={"bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full"} {...e} />;
  }
};
export { StyledTextInputApi };
export const StyledTextInput = StyledTextInputApi.f;
