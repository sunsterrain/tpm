import { EyeIcon } from "../icons/EyeIcon.jsx";
import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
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
import { EyeIconApi as EyeIconApiImport } from "../icons/EyeIcon.jsx";
import { EyeOffIconApi as EyeOffIconApiImport } from "../icons/EyeOffIcon.jsx";
import { TrashIconApi as TrashIconApiImport } from "../icons/TrashIcon.jsx";
import { ToolboxApi as ToolboxApiImport } from "../Toolbox.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let SecretInputApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  React = ReactImport,
  EyeIconApi = EyeIconApiImport,
  EyeOffIconApi = EyeOffIconApiImport,
  TrashIconApi = TrashIconApiImport,
  ToolboxApi = ToolboxApiImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport;
let u = "-my-1 p-1 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-50",
  d = "text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 disabled:opacity-50";
SecretInputApi = {
  f: function ({
    value,
    onChange,
    type = "password",
    placeholder,
    className,
    required,
    disabled,
    ...w
  }) {
    let {
        _: g
      } = (0, LinguiReact.z)(),
      [v, b] = (0, React.useState)(false),
      [y, k] = (0, React.useState)(null),
      j = (0, ToolboxApi.v)(value),
      C = null !== y && y.lastSentValue === value,
      S = "password" === type && !!value && !j;
    return j && !C ? <div data-element-id={w["data-element-id"]} className={(0, ChatUtilitiesApi.joinClassNames)(className, "flex items-center gap-3")}>
        {[<span className={"grow truncate"}>{["••••••••", (0, ToolboxApi.a)(value)]}</span>, <button data-element-id={"secret-input-change-button"} type={"button"} className={d} onClick={() => k({
        storedValue: value,
        lastSentValue: value
      })} disabled={disabled}>
            {<LinguiReact.O id={"o-XJ9D"} />}
          </button>, required ? null : <button data-element-id={"secret-input-remove-button"} type={"button"} className={u} onClick={() => onChange("")} disabled={disabled} aria-label={g({
        id: "y2FLm7"
      })} data-tooltip-id={"global"} data-tooltip-content={g({
        id: "y2FLm7"
      })}>
              {<TrashIcon width={"16px"} height={"16px"} />}
            </button>]}
      </div> : <div data-element-id={"secret-input-field-panel"} data-element-key={w["data-element-id"]} className={"relative w-full"} dir={"ltr"}>
        {[<input {...w} autoFocus={C} type={S && v ? "text" : type} autoComplete={"new-password"} data-1p-ignore={true} data-lpignore={"true"} className={(0, ChatUtilitiesApi.joinClassNames)(className, C ? "pe-28" : S ? "pe-12" : "")} placeholder={placeholder} required={!j && required} disabled={disabled} value={j ? "" : value || ""} onChange={e => (e => {
        if (!C) return void onChange(e);
        let t = e || y.storedValue;
        k({
          ...y,
          lastSentValue: t
        }), onChange(t);
      })(e.target.value)} />, <div className={"absolute inset-y-0 end-4 flex items-center gap-2"}>
            {[S ? <button data-element-id={"secret-input-reveal-button"} type={"button"} className={u} onClick={() => b(!v)} data-tooltip-id={"global"} data-tooltip-content={g(v ? {
          id: "vLyv1R"
        } : {
          id: "8vETh9"
        })}>
                  {v ? <EyeOffIcon width={"16px"} height={"16px"} /> : <EyeIcon width={"16px"} height={"16px"} />}
                </button> : null, C ? <button data-element-id={"secret-input-cancel-button"} type={"button"} className={d} onClick={() => {
          k(null), onChange(y.storedValue);
        }} disabled={disabled}>
                  {<LinguiReact.O id={"dEgA5A"} />}
                </button> : null]}
          </div>]}
      </div>;
  }
};
export { SecretInputApi };
export const SecretInput = SecretInputApi.f;
