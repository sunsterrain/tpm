import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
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
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
let ConfirmationButtonApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  React = ReactImport,
  LoadingSpinnerApi = LoadingSpinnerApiImport;
ConfirmationButtonApi = {
  f: function ({
    type = "button",
    onConfirmed,
    children,
    className,
    disabled,
    defaultText,
    confirmText,
    loading,
    ...x
  } = {}) {
    let {
        _: m
      } = (0, LinguiReact.z)(),
      h = confirmText || (() => <span data-tooltip-id={"global"} data-tooltip-content={m({
        id: "GdhD7H"
      })} className={"hover:underline font-semibold"}>
            {<LinguiReact.O id={"Aqw8Kb"} />}
          </span>),
      [b, g] = (0, React.useState)(false),
      p = (0, React.useRef)(null);
    return (0, React.useEffect)(() => (b && (clearTimeout(p.current), p.current = setTimeout(() => {
      g(false);
    }, 2e3)), () => clearTimeout(p.current)), [b]), <button type={type} disabled={disabled} onClick={e => {
      e.stopPropagation(), disabled || (b ? (onConfirmed && onConfirmed(), g(false)) : g(true));
    }} className={className} {...x}>
          {[b ? h({
        disabled,
        loading
      }) : children || (defaultText || (() => m({
        id: "cnGeoo"
      })))({
        disabled,
        loading
      }), loading && <LoadingSpinner />]}
        </button>;
  }
};
export { ConfirmationButtonApi };
export const ConfirmationButton = ConfirmationButtonApi.f;
