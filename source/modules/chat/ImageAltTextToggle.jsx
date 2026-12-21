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
import { ReactIconsPairApi as ReactIconsPairApiImport } from "../icons/ReactIconsPair.jsx";
import { IsHttpUrlApi as IsHttpUrlApiImport } from "../state/IsHttpUrl.jsx";
let ImageAltTextToggleApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  React = ReactImport,
  ReactIconsPairApi = ReactIconsPairApiImport,
  IsHttpUrlApi = IsHttpUrlApiImport;
ImageAltTextToggleApi = {
  f: function ({
    ...t
  }) {
    let [n, i] = (0, React.useState)(false),
      imgRef = (0, React.useRef)(null),
      [o, d] = (0, React.useState)(false);
    return <span className={"block relative"}>
        {[t.alt ? <ReactJsxRuntime.Fragment>
              {[n ? <span className={"absolute block inset-0 text-white p-4 bg-black/90 overflow-auto p-4 text-sm z-10"}>
                    {t.alt}
                  </span> : null, <button data-element-id={"image-alt-text-toggle-button"} onClick={() => i(!n)} className={"bg-gray-500/50 text-white font-semibold text-xs px-2 py-1 rounded-md absolute start-2 bottom-2 hover:bg-gray-500 active:bg-gray-600 transition-colors z-20"}>
                  {<LinguiReact.O id={"u2HO_d"} />}
                </button>]}
            </ReactJsxRuntime.Fragment> : null, o ? <a data-element-id={"image-open-link"} href={(0, IsHttpUrlApi.f)(t.src) ? t.src : void 0} target={"_blank"} rel={"noopener noreferrer"} className={"px-4 py-8 my-4 text-xs text-gray-500 font-medium rounded-md bg-black/5 text-center flex items-center justify-center gap-1 flex-wrap hover:bg-black/10 active:bg-black/20 transition-colors cursor-pointer"}>
              {[<ReactIconsPairApi.f className={"w-4 h-4 text-red-500"} />, <span>{<LinguiReact.O id={"nL-HHD"} />}</span>]}
            </a> : <img ref={imgRef} onError={() => {
        d(true);
      }} className={(t.className || "") + " error-fallback-gray"} {...t} />]}
      </span>;
  }
};
export { ImageAltTextToggleApi };
