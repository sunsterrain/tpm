import { JoinClassNames } from "./JoinClassNames.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { JoinClassNamesApi as JoinClassNamesApiImport } from "./JoinClassNames.jsx";
let ThemedButtonApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  React = ReactImport,
  JoinClassNamesApi = JoinClassNamesApiImport;
let l = (0, React.forwardRef)(function ({
  children,
  theme = "blue",
  size = "default",
  className,
  as: _Viewi = "button",
  ...r
}, d) {
  let o = {
      transparent: "text-black/80 hover:text-black hover:bg-slate-200 dark:hover:bg-slate-700 focus-visible:outline-slate-900 dark:focus-visible:outline-white dark:text-white/80 dark:hover:text-white disabled:bg-transparent dark:disabled:bg-transparent",
      blue: "text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 focus-visible:outline-blue-600 dark:disabled:bg-neutral-700",
      red: "text-white bg-red-600 hover:bg-red-600/80 active:bg-red-600/75 focus-visible:outline-red-600 dark:disabled:bg-neutral-700",
      green: "text-white bg-green-600 hover:bg-green-600/80 active:bg-green-600/75 focus-visible:outline-green-600 dark:disabled:bg-neutral-700",
      slate: "text-white bg-slate-900 hover:bg-slate-900/80 active:bg-slate-900/75 focus-visible:outline-slate-900 dark:focus-visible:outline-white dark:bg-white dark:text-slate-800 dark:hover:bg-slate-200/80 dark:active:bg-slate-200/75 dark:disabled:bg-neutral-700",
      white: "focus-visible:outline-white bg-white text-slate-800 hover:bg-slate-200 active:bg-slate-300 disabled:bg-neutral-700",
      "light-slate": "dark:bg-white/10 dark:hover:bg-white/20 dark:active:bg-white/25 dark:text-white text-slate-900 bg-slate-900/10 hover:bg-slate-900/20 active:bg-slate-900/25",
      outline: "border dark:border-white/25 hover:bg-slate-900/5 active:bg-slate-900/10 dark:hover:bg-white/5 dark:active:bg-white/10 focus-visible:outline-slate-900 dark:focus-visible:outline-white dark:disabled:bg-neutral-700"
    },
    c = {
      default: "h-10 px-4 rounded-xl text-sm sm:text-base leading-normal",
      compact: "h-9 px-3.5 rounded-lg text-sm"
    };
  return <_Viewi ref={d} className={(0, JoinClassNames)(className, o[theme] ? o[theme] : o.blue, c[size] ? c[size] : c.default, "antialiased justify-center items-center gap-1.5 inline-flex text-center font-semibold disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:text-neutral-500 focus-visible:outline-offset-2 transition-colors")} type={"button"} {...r}>
      {children}
    </_Viewi>;
});
ThemedButtonApi = {
  f: l
};
export { ThemedButtonApi };
export const ThemedButton = ThemedButtonApi.f;
