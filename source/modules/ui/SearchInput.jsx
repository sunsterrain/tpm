import { JoinClassNames } from "./JoinClassNames.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { ClockSearchAndUtilityIconsSection1 as ClockSearchAndUtilityIconsSection1Import } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { JoinClassNamesApi as JoinClassNamesApiImport } from "./JoinClassNames.jsx";
let SearchInputApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  ClockSearchAndUtilityIconsSection1 = ClockSearchAndUtilityIconsSection1Import,
  JoinClassNamesApi = JoinClassNamesApiImport;
SearchInputApi = {
  f: function ({
    containerClassName,
    value,
    onChange,
    onKeyDown,
    placeholder,
    ...a
  }) {
    return <div className={(0, JoinClassNames)("antialiased rounded-xl relative h-11 flex items-center", containerClassName)}>
        {[<ClockSearchAndUtilityIconsSection1.f aria-hidden={"true"} className={"h-5 w-5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400"} />, <input {...a} placeholder={placeholder} value={value} onChange={onChange} onKeyDown={onKeyDown} className={"disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 ps-10 pe-2 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full h-full border-none rounded-xl"} />]}
      </div>;
  }
};
export { SearchInputApi };
export const SearchInput = SearchInputApi.f;
