import { JoinClassNames } from "./JoinClassNames.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import { JoinClassNamesApi as JoinClassNamesApiImport } from "./JoinClassNames.jsx";
let LabeledCheckboxApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  JoinClassNamesApi = JoinClassNamesApiImport;
LabeledCheckboxApi = {
  f: function ({
    checked,
    onChange,
    label: label2,
    description,
    disabled,
    labelClassName,
    containerClassName,
    "data-element-id": o,
    "data-element-key": c,
    ...u
  }) {
    return <label data-element-id={o} data-element-key={c} className={(0, JoinClassNames)("flex items-center gap-x-2", containerClassName)}>
        {[<input data-element-id={checked ? "checkbox-checked" : "checkbox-unchecked"} type={"checkbox"} checked={checked} className={"w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"} disabled={disabled} onChange={onChange} {...u} />, label2 ? <span className={(0, JoinClassNames)(labelClassName, "font-semibold text-slate-900 dark:text-white", description ? "flex flex-col gap-0.5" : "")}>
              {[label2, description ? <span className={"text-slate-600 text-sm font-normal dark:text-slate-400"}>
                    {description}
                  </span> : null]}
            </span> : null]}
      </label>;
  }
};
export { LabeledCheckboxApi };
export const LabeledCheckbox = LabeledCheckboxApi.f;
