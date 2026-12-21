import { JoinClassNames } from "./JoinClassNames.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  f: HeadlessuiReactPackage["Field"]
};
import * as HeadlessuiReactPackage2 from "@headlessui/react";
const HeadlessuiReactImport2 = {
  Q: HeadlessuiReactPackage2["Label"]
};
import * as HeadlessuiReactPackage3 from "@headlessui/react";
const HeadlessuiReactImport3 = {
  f: HeadlessuiReactPackage3["Switch"]
};
import { JoinClassNamesApi as JoinClassNamesApiImport } from "./JoinClassNames.jsx";
let ConfigurableToggleSwitchApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  HeadlessuiReact = HeadlessuiReactImport,
  HeadlessuiReact2 = HeadlessuiReactImport2,
  HeadlessuiReact3 = HeadlessuiReactImport3,
  JoinClassNamesApi = JoinClassNamesApiImport;
ConfigurableToggleSwitchApi = {
  f: function ({
    locked,
    label,
    labelOrder = "first",
    enabled,
    setEnabled,
    className,
    labelClassName = "text-sm font-normal",
    description,
    size = "medium",
    allowShrink = false,
    ariaLabel,
    ...x
  }) {
    return <HeadlessuiReact.f className={(0, JoinClassNames)(className, "flex items-center gap-x-2", allowShrink ? "min-w-0" : "flex-shrink-0")} style={{
      flexDirection: "first" === labelOrder ? "row" : "row-reverse"
    }} {...x}>
        {[label ? <HeadlessuiReact2.Q className={(0, JoinClassNames)(labelClassName, locked ? "opacity-50" : "", "flex flex-col gap-0.5 w-full text-slate-900 leading-5 dark:text-white", allowShrink ? "min-w-0 overflow-hidden" : "")}>
              {["string" == typeof label ? <span>{label}</span> : label, description ? "string" == typeof description ? <span className={"text-slate-600 text-sm font-normal dark:text-slate-400"}>
                      {description}
                    </span> : <div className={"text-slate-600 text-sm font-normal dark:text-slate-400"}>
                      {description}
                    </div> : null]}
            </HeadlessuiReact2.Q> : null, <HeadlessuiReact3.f dir={"ltr"} disabled={locked} checked={enabled} onChange={setEnabled} aria-label={ariaLabel} data-element-id={enabled ? "plugins-switch-enabled" : "plugins-switch-disabled"} className={(0, JoinClassNames)(locked ? "opacity-50" : "", enabled ? "bg-[color:var(--brand-color,#2563eb)] border-transparent" : "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600", "small" === size ? "h-6 w-10" : "h-8 w-12 ", "rtl:-scale-x-100 group cursor-default relative inline-flex items-center flex-shrink-0 rounded-full border transition-all duration-200 ease-in-out")}>
            {<span aria-hidden={"true"} style={{
          transform: enabled ? "translateX(19px)" : "translateX(3px)"
        }} className={(0, JoinClassNames)(enabled ? "bg-white" : "bg-slate-600 dark:bg-slate-400", "small" === size ? "h-4 w-4" : "h-6 w-6", "pointer-events-none inline-block transition-all transform rounded-full ring-0 duration-200 ease-in-out")} />}
          </HeadlessuiReact3.f>]}
      </HeadlessuiReact.f>;
  }
};
export { ConfigurableToggleSwitchApi };
export const ConfigurableToggleSwitch = ConfigurableToggleSwitchApi.f;
