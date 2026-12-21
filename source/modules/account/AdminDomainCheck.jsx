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
let AdminDomainCheckApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport;
ReactImport, AdminDomainCheckApi = {
  f: function ({
    domain
  }) {
    return <button data-element-id={"admin-domain-check-button"} onClick={t => {
      let n = `https://instantdomainsearch.com/?q=${domain}`,
        screenX = t.screenX,
        screenY = t.screenY;
      window.open(n, "_blank", `width=600,height=500,left=${screenX},top=${screenY}`);
    }} className={"rounded-full border border-gray-500 px-2 py-0 text-xs my-0 ms-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all max-w-[24px] group-hover:max-w-[100px] overflow-hidden"}>
          {[<span className={"hidden group-hover:inline-block whitespace-nowrap"}>
              {<LinguiReact.O id={"1gDRRp"} />}
            </span>, <span className={"text-gray-500 group-hover:hidden whitespace-nowrap"}>
              {"?"}
            </span>]}
        </button>;
  }
};
export { AdminDomainCheckApi };
