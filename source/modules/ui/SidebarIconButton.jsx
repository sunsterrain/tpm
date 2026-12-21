import { JoinClassNames } from "./JoinClassNames.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { SidebarThemeHookApi as SidebarThemeHookApiImport } from "../state/SidebarThemeHook.jsx";
import { JoinClassNamesApi as JoinClassNamesApiImport } from "./JoinClassNames.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
let SidebarIconButtonApi;
let SidebarIconButtonSection1;
var ReactJsxRuntime = ReactJsxRuntimeImport;
ReactImport, SidebarIconButtonApi = {
  f: function (e) {
    let r = e.fill || "currentColor",
      n = e.secondaryfill || r,
      l = e.width || "1em",
      o = e.height || "1em";
    return <svg height={o} width={l} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...e}>
          {<g fill={r}>
              {[<circle cx={"9"} cy={"9"} fill={"none"} r={"7.25"} stroke={r} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <polyline fill={"none"} points={"5.75 9.25 8 11.75 12.25 6.25"} stroke={n} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
            </g>}
        </svg>;
  }
};
var SidebarThemeHookApi = SidebarThemeHookApiImport,
  JoinClassNamesApi = JoinClassNamesApiImport,
  ApplicationConstantsApi = ApplicationConstantsApiImport;
SidebarIconButtonSection1 = {
  f: function ({
    icon: _Viewe,
    className,
    onClick,
    size = "small",
    tooltipContent,
    iconClassName,
    followSidebarTheme = true,
    ...c
  }) {
    let [f] = (0, SidebarThemeHookApi.f)(ApplicationConstantsApi.$);
    return <button {...tooltipContent && {
      "data-tooltip-id": "global",
      "data-tooltip-content": tooltipContent
    }} {...c} onClick={onClick} className={(0, JoinClassNames)(followSidebarTheme && "always-dark" === f ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400" : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500", "small" === size ? "p-2 md:p-1 rounded-lg md:rounded-md" : "extra-medium" === size ? "p-2.5 rounded-xl" : "p-2 rounded-lg", className, "cursor-default justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors")}>
        {<_Viewe className={(0, JoinClassNames)(iconClassName, "extra-medium" === size ? "w-6 h-6" : "small" === size ? "w-5 h-5 md:w-4 md:h-4" : "w-5 h-5")} />}
      </button>;
  }
};
export { SidebarIconButtonSection1, SidebarIconButtonApi };
export const SidebarIconButton = SidebarIconButtonApi.f;
