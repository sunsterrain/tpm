import { RadialIndicatorIcon } from "../icons/RadialIndicatorIcon.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { iA, JoinClassNamesApi, Locale, Translation, RadialIndicatorIconApi, HeadlessuiReact, ClockSearchAndUtilityIconsSection3, HeadlessuiReact5, CountIconView } from "../ChatPage.jsx";
import { EffortView } from "./EffortView.jsx";
import * as React from "react";
export function ToggleThinkingButtonView2({
  thinkingOptions,
  supportedReasoningEfforts,
  onUpdateThinkingOptions,
  onTrack
}) {
  let n = thinkingOptions?.enabled,
    i = thinkingOptions?.reasoningEffort,
    r = Array.isArray(supportedReasoningEfforts) ? iA.filter(e => supportedReasoningEfforts.includes(e.value)) : iA,
    l = r.some(e => e.value === i);
  return n ? <button onClick={() => {
    onUpdateThinkingOptions(null), onTrack?.();
  }} data-element-id={"toggle-thinking-button"} className={(0, JoinClassNames)("relative focus-visible:outline-blue-600 h-9 rounded-lg justify-center items-center gap-1.5 inline-flex disabled:text-neutral-400 dark:disabled:text-neutral-500", "bg-blue-200 dark:bg-blue-800 text-blue-600 dark:text-blue-200 hover:bg-blue-300 active:bg-blue-400 hover:bg-blue-300/80 active:bg-blue-400/80 w-9")} data-tooltip-content={Locale.f._({
    id: "mQepIa"
  })} data-tooltip-id={"global"} aria-pressed={true} aria-label={Locale.f._({
    id: "aXYSXE"
  })}>
      {[<span className={"sr-only"}>{<Translation.O id={"mQepIa"} />}</span>, <RadialIndicatorIcon className={"w-5 h-5 flex-shrink-0"} />, <EffortView effort={l ? i : null} />]}
    </button> : <HeadlessuiReact.k as={React.Fragment}>
      {[<HeadlessuiReact.b data-element-id={"toggle-thinking-button"} className={(0, JoinClassNames)("relative focus-visible:outline-blue-600 h-9 rounded-lg justify-center items-center gap-1.5 inline-flex disabled:text-neutral-400 dark:disabled:text-neutral-500", "text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 w-9")} data-tooltip-content={Locale.f._({
      id: "9B5tBr"
    })} data-tooltip-id={"global"} aria-pressed={false} aria-label={Locale.f._({
      id: "aXYSXE"
    })}>
          {[<span className={"sr-only"}>
              {<Translation.O id={"9B5tBr"} />}
            </span>, <ClockSearchAndUtilityIconsSection3.f className={"w-5 h-5 flex-shrink-0"} />]}
        </HeadlessuiReact.b>, <HeadlessuiReact5.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
          {<HeadlessuiReact.e data-element-id={"model-settings-thinking-effort-menu"} anchor={"bottom start"} className={"z-[70] rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-1 ring-slate-200 dark:ring-white/[15%] p-2 focus:outline-none"}>
              {[<div className={"px-2 py-1.5 mb-1"}>
                  {<span className={"font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide"}>
                      {<Translation.O id={"UTt_Ta"} />}
                    </span>}
                </div>, r.map(e => <HeadlessuiReact.d key={e.value}>
                    {<button data-element-id={"model-settings-thinking-effort-menu-item"} data-element-key={e.value} onClick={() => {
            onUpdateThinkingOptions({
              enabled: true,
              reasoningEffort: e.value
            }), onTrack?.();
          }} className={(0, JoinClassNames)("cursor-default group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm", "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white")}>
                        {[<CountIconView count={e.arrowCount} icon={e.icon} />, <span>{e.label()}</span>]}
                      </button>}
                  </HeadlessuiReact.d>)]}
            </HeadlessuiReact.e>}
        </HeadlessuiReact5.I>]}
    </HeadlessuiReact.k>;
}
