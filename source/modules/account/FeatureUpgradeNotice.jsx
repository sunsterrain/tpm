import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
let FeatureUpgradeNoticeApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport;
FeatureUpgradeNoticeApi = {
  f: function ({
    name
  }) {
    let {
      _: n
    } = (0, LinguiReact.z)();
    return <div className={"font-semibold bg-white dark:bg-zinc-900 text-red-600 dark:text-red-400 rounded-md py-2 px-4 text-xs border border-red-500"}>
        {[<LinguiReact.O id={"IIlsZb"} values={{
        0: name || n({
          id: "FHVG-T"
        })
      }} />, ".", " ", <button data-element-id={"feature-not-available-buy-button"} onClick={() => document.getElementById("nav-buy-button").click()} className={"underline"}>
            {<LinguiReact.O id={"HPC6Gz"} />}
          </button>, "."]}
      </div>;
  }
};
export { FeatureUpgradeNoticeApi };
