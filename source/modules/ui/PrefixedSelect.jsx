import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let PrefixedSelectApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
PrefixedSelectApi = {
  f: function ({
    id: e,
    value,
    onChange,
    disabled,
    prefix,
    options = [],
    className = "",
    containerClassName = "",
    ...d
  }) {
    let c = prefix ? `${prefix}: ` : "";
    return c ? <label className={(0, ChatUtilitiesApi.joinClassNames)("relative inline-flex w-full min-w-0 grow items-center overflow-hidden bg-slate-100 dark:bg-white/10 rounded-xl h-11 focus-within:ring-2 focus-within:ring-blue-600", containerClassName)}>
        {[<span className={"shrink-0 ps-4 text-base text-slate-500 dark:text-slate-400 whitespace-nowrap pointer-events-none"}>
            {c}
          </span>, <select className={(0, ChatUtilitiesApi.joinClassNames)("bg-transparent text-slate-900 dark:text-white text-base border-none rounded-xl h-full w-0 min-w-0 flex-1 truncate appearance-none ps-1 pe-8 focus:outline-none focus:ring-0", className)} id={e} value={value} onChange={onChange} disabled={disabled} {...d}>
            {options.map((e, r) => <option value={e.value} key={e.value + "-" + r}>
                {e.label}
              </option>)}
          </select>]}
      </label> : <div className={(0, ChatUtilitiesApi.joinClassNames)("relative w-full min-w-0 grow", containerClassName)}>
        {<select className={(0, ChatUtilitiesApi.joinClassNames)("bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 focus:ring-blue-600 focus:ring-2 border-none rounded-xl h-11 w-full min-w-0 truncate appearance-none px-4 pe-8", className)} id={e} value={value} onChange={onChange} disabled={disabled} {...d}>
            {options.map((e, r) => <option value={e.value} key={e.value + "-" + r}>
                {e.label}
              </option>)}
          </select>}
      </div>;
  }
};
export { PrefixedSelectApi };
export const PrefixedSelect = PrefixedSelectApi.f;
