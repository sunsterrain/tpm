import { CheckIcon } from "../icons/CheckIcon.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as HeadlessuiReactPackage from "@headlessui/react";
const HeadlessuiReactImport = {
  x: HeadlessuiReactPackage["Combobox"],
  G: HeadlessuiReactPackage["ComboboxButton"],
  c: HeadlessuiReactPackage["ComboboxInput"],
  a: HeadlessuiReactPackage["ComboboxOption"],
  W: HeadlessuiReactPackage["ComboboxOptions"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { ModelAndProviderIconsApi as ModelAndProviderIconsApiImport } from "./ModelAndProviderIcons.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { CheckIconApi as CheckIconApiImport } from "../icons/CheckIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let ModelSelectorSection1;
let ModelSelectorApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  HeadlessuiReact = HeadlessuiReactImport,
  LinguiReact = LinguiReactImport,
  ModelAndProviderIconsApi = ModelAndProviderIconsApiImport,
  React = ReactImport,
  CheckIconApi = CheckIconApiImport;
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...o
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...o}>
      {<g fill={"currentColor"}>
          {[<polyline points={"12.5 6.25 9 2.75 5.5 6.25"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />, <polyline points={"12.5 11.75 9 15.25 5.5 11.75"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />]}
        </g>}
    </svg>;
}
ModelSelectorSection1 = {
  f: WidthHeightView
};
var ChatUtilitiesApi = ChatUtilitiesApiImport;
function u(...e) {
  return e.filter(Boolean).join(" ");
}
ModelSelectorApi = {
  f: function ({
    model,
    setModel,
    allModels,
    disabled,
    size = "medium",
    inputClassName
  }) {
    let {
        _: m
      } = (0, LinguiReact.z)(),
      v = allModels.find(t => t.id === model) || allModels[0],
      [g, b] = (0, React.useState)(""),
      x = (0, React.useMemo)(() => (0, ChatUtilitiesApi.Qg)(allModels, g), [g, allModels]);
    return <HeadlessuiReact.x value={v} onChange={e => {
      e && (setModel(e.id), b(""));
    }} onClose={() => b("")} disabled={disabled || 0 === allModels.length}>
        {[<div data-element-id={"model-select"} className={"flex relative w-full"}>
            {[<div className={"ps-0.5 absolute start-2 top-1/2 transform -translate-y-1/2 pointer-events-none"}>
                {v ? <ModelAndProviderIconsApi.f model={v.id} defaultURL={v.iconUrl} size={"rounded-small"} /> : <ModelAndProviderIconsApi.f size={"rounded-small"} />}
              </div>, <HeadlessuiReact.G data-element-id={"model-select-button"} disabled={disabled || 0 === allModels.length} className={"absolute end-2 top-1/2 transform -translate-y-1/2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500"}>
                {[<span className={"sr-only"}>{<LinguiReact.O id={"9cUjxN"} />}</span>, <WidthHeightView className={"w-5 h-5"} />]}
              </HeadlessuiReact.G>, <HeadlessuiReact.c data-element-id={"model-search-input"} disabled={disabled || 0 === allModels.length} displayValue={e => e?.title || ""} onChange={e => b(e.target.value)} placeholder={m(0 === allModels.length ? {
          id: "aKhyhj"
        } : {
          id: "cxgWdM"
        })} className={u("w-full flex-grow disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl ps-[45px] pe-8 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 font-normal leading-normal", "small" === size ? "text-base sm:text-sm py-3" : "text-base py-2.5", inputClassName)} />]}
          </div>, <HeadlessuiReact.W data-element-id={"model-select-options"} anchor={{
        to: "bottom start",
        gap: 10
      }} className={"flex flex-col ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none overflow-hidden p-2 absolute z-[210] [--anchor-max-height:388px]"} modal={false} style={{
        width: "var(--input-width)"
      }}>
            {<div className={"overflow-auto custom-scrollbar"}>
                {[x.map(e => <HeadlessuiReact.a data-element-id={"model-picker-model-item"} data-element-key={e.id} className={"text-slate-900 dark:text-white relative cursor-default select-none p-2 rounded-xl"} value={e} key={e.id}>
                      {({
              selected,
              focus
            }) => <ReactJsxRuntime.Fragment>
                          {[<span className={u(focus ? "bg-slate-900/10 dark:bg-white/20" : "", "group-hover:bg-slate-900/10 group-active:bg-slate-900/20 dark:group-hover:bg-white/20 dark:group-active:bg-white/25 rounded-xl -z-0 w-full absolute inset-y-0 end-0 flex items-center pe-2")} />, <div className={"flex items-center gap-2"}>
                              {[<ModelAndProviderIconsApi.f model={e.id} defaultURL={e.iconUrl} size={"rounded-small"} />, <span className={u(selected ? "font-semibold" : "font-normal", "small" === size ? "text-base sm:text-sm" : "text-base", "block truncate antialiased text-slate-900 dark:text-white")}>
                                  {e.title}
                                </span>]}
                            </div>, selected ? <span className={"text-blue-600 dark:text-blue-500 absolute inset-y-0 end-0 flex items-center pe-2"}>
                                {<CheckIcon className={"h-5 w-5"} aria-hidden={"true"} />}
                              </span> : null]}
                        </ReactJsxRuntime.Fragment>}
                    </HeadlessuiReact.a>), 0 === x.length && "" !== g && <div className={"text-center antialiased cursor-default p-2 text-slate-600 dark:text-slate-400"}>
                      {[<LinguiReact.O id={"ensdru"} />, ' "', g, '"']}
                    </div>]}
              </div>}
          </HeadlessuiReact.W>]}
      </HeadlessuiReact.x>;
  }
};
export { ModelSelectorApi, ModelSelectorSection1 };
