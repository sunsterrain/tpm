import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  f: HeadlessuiReactPackage["Switch"]
};
let LabeledToggleSwitchApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReactImport;
var HeadlessuiReact = HeadlessuiReactImport;
function n(...e) {
  return e.filter(Boolean).join(" ");
}
LabeledToggleSwitchApi = {
  f: function ({
    locked,
    label: label2,
    description,
    enabled,
    setEnabled,
    small,
    "data-element-id": d,
    "data-element-key": c
  }) {
    return <div data-element-id={d} data-element-key={c} className={"flex items-center justify-start"}>
        {<label className={"inline-flex items-center justify-start flex-shrink-0 w-full"}>
            {[<HeadlessuiReact.f dir={"ltr"} disabled={locked} checked={enabled} onChange={setEnabled} data-element-id={enabled ? "plugins-switch-enabled" : "plugins-switch-disabled"} className={n(locked ? "opacity-50" : "", enabled ? "bg-blue-600" : "custom-plugins-switch-disabled-state bg-gray-200  dark:bg-zinc-700", small ? "h-4 w-7" : "h-6 w-11", "rtl:-scale-x-100 cursor-default relative inline-flex flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2")}>
                {<span aria-hidden={"true"} className={n(enabled ? small ? "translate-x-3" : "translate-x-5" : "translate-x-0", small ? "h-3 w-3" : "h-5 w-5", "pointer-events-none inline-block transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out")} />}
              </HeadlessuiReact.f>, label2 ? <div className={"w-full"}>
                  {[<div className={"ms-2"}>{label2}</div>, <div className={"ms-2 text-gray-500 text-xs w-full"}>
                      {description}
                    </div>]}
                </div> : null]}
          </label>}
      </div>;
  }
};
export { LabeledToggleSwitchApi };
export const LabeledToggleSwitch = LabeledToggleSwitchApi.f;
