import { CopyIcon } from "../icons/CopyIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { CopyIconApi as CopyIconApiImport } from "../icons/CopyIcon.jsx";
let CopyContentButtonApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  React = ReactImport,
  CopyIconApi = CopyIconApiImport;
CopyContentButtonApi = {
  f: function ({
    content,
    className,
    "data-element-id": a = "copy-content-button"
  }) {
    let {
        _: l
      } = (0, LinguiReact.z)(),
      [d, o] = (0, React.useState)(false),
      c = l(d ? {
        id: "PiH3UR"
      } : {
        id: "he3ygx"
      });
    return <button data-element-id={a} onClick={() => {
      navigator.clipboard.writeText(content), o(true), setTimeout(() => {
        o(false);
      }, 2e3);
    }} type={"button"} className={className || "justify-center items-center inline-flex focus-visible:outline-blue-600 aspect-square transition-colors p-2 rounded-lg dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/20 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-500"} aria-label={c} data-tooltip-id={"global"} data-tooltip-content={c}>
        {<CopyIcon className={"w-4 h-4"} />}
      </button>;
  }
};
export { CopyContentButtonApi };
export const CopyContentButton = CopyContentButtonApi.f;
