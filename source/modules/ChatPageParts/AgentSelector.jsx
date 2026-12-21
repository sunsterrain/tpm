import { CheckIcon } from "../icons/CheckIcon.jsx";
import * as React from "react";
import { HeadlessuiReact2, ResolvedImageAndCharacterAvatarApi, Translation, ModelSelectorSection1, Locale, uV, CheckIconApi } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function AgentSelector({
  allAgents,
  selectedAgentID,
  setSelectedAgentID,
  disabled,
  size
}) {
  let [i, r] = (0, React.useState)(""),
    l = allAgents.find(e => e.id === selectedAgentID) || allAgents[0],
    o = (0, React.useMemo)(() => "" === i ? allAgents : allAgents.filter(e => e?.title?.toLowerCase().includes(i.toLowerCase())), [allAgents, i]);
  return <HeadlessuiReact2.x value={l} onChange={e => {
    e && (setSelectedAgentID(e?.id), r(""));
  }} onClose={() => r("")} disabled={disabled || 0 === allAgents.length}>
      {[<div data-element-id={"agent-select"} className={"flex relative w-full"}>
          {[<div className={"ps-0.5 absolute start-2 top-1/2 transform -translate-y-1/2 pointer-events-none"}>
              {l ? <ResolvedImageAndCharacterAvatarApi.f character={l} size={"size7"} /> : <ResolvedImageAndCharacterAvatarApi.f size={"size7"} />}
            </div>, <HeadlessuiReact2.G data-element-id={"agent-select-button"} disabled={disabled || 0 === allAgents.length} className={"absolute end-2 top-1/2 transform -translate-y-1/2 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500"}>
              {[<span className={"sr-only"}>
                  {<Translation.O id={"xJVrVC"} />}
                </span>, <ModelSelectorSection1.f className={"w-5 h-5"} />]}
            </HeadlessuiReact2.G>, <HeadlessuiReact2.c data-element-id={"agent-search-input"} disabled={disabled || 0 === allAgents.length} displayValue={e => e?.title || ""} onChange={e => r(e.target.value)} placeholder={0 === allAgents.length ? Locale.f._({
        id: "s97dY9"
      }) : Locale.f._({
        id: "-7s4fw"
      })} className={uV(l?.id === "" ? "italic" : "", "flex-grow disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl ps-[45px] pe-2 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 font-normal leading-normal", "small" === size ? "text-base sm:text-sm py-3" : "text-base py-2.5")} />]}
        </div>, <HeadlessuiReact2.W data-element-id={"agent-select-options"} anchor={{
      to: "bottom start",
      gap: 10
    }} className={"flex flex-col ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] rounded-xl bg-white shadow-lg focus:outline-none overflow-hidden p-2 absolute z-20 [--anchor-max-height:300px]"} modal={false} style={{
      width: "var(--input-width)"
    }}>
          {<div className={"overflow-auto custom-scrollbar"}>
              {[o.map(e => <HeadlessuiReact2.a data-element-id={"agents-picker-option"} data-element-key={e.id} className={"group text-slate-900 dark:text-white relative cursor-default select-none p-2 rounded-xl"} value={e} key={e.id}>
                    {({
            selected,
            focus
          }) => <ReactJsxRuntime.Fragment>
                        {[<span className={uV(focus ? "bg-slate-900/10 dark:bg-white/20" : "", "group-hover:bg-slate-900/10 group-active:bg-slate-900/20 dark:group-hover:bg-white/20 dark:group-active:bg-white/25 rounded-xl -z-0 w-full absolute inset-y-0 end-0 flex items-center pe-2")} />, <div className={"flex items-center gap-2"}>
                            {[<ResolvedImageAndCharacterAvatarApi.f character={e} size={"size7"} />, <span className={uV("" === e.id ? "italic" : "", selected ? "font-semibold" : "font-normal", "small" === size ? "text-base sm:text-sm" : "text-base", "block truncate antialiased text-slate-900 dark:text-white")}>
                                {e.title}
                              </span>]}
                          </div>, selected ? <span className={"text-blue-600 dark:text-blue-500 absolute inset-y-0 end-0 flex items-center pe-2"}>
                              {<CheckIcon className={"h-5 w-5"} aria-hidden={"true"} />}
                            </span> : null]}
                      </ReactJsxRuntime.Fragment>}
                  </HeadlessuiReact2.a>), 0 === o.length && "" !== i && <div className={uV("text-center antialiased cursor-default p-2 text-slate-600 dark:text-slate-400", "small" === size ? "text-base sm:text-sm" : "text-base")}>
                    {<Translation.O id={"28GBZq"} values={{
            query: i
          }} />}
                  </div>]}
            </div>}
        </HeadlessuiReact2.W>]}
    </HeadlessuiReact2.x>;
}
