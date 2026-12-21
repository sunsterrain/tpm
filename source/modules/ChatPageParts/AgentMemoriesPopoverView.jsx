import { BookIcon } from "../icons/BookIcon.jsx";
import * as React from "react";
import { MemoryCommandRuntimeSection4, HeadlessuiReact4, BookIconApi, Translation, Locale, MemoryDetailDialogApi } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function AgentMemoriesPopoverView({
  memories = [],
  showCount = false
}) {
  let [memory, setMemory] = (0, React.useState)(null),
    n = (0, React.useMemo)(() => memories.map(e => ({
      memory: e,
      metadata: (0, MemoryCommandRuntimeSection4.i)(e)
    })), [memories]);
  return <ReactJsxRuntime.Fragment>
      {[<HeadlessuiReact4.V data-element-id={"agent-memories-popover"} className={"relative inline-flex"}>
          {[showCount ? <HeadlessuiReact4.J data-element-id={"agent-memories-count-button"} className={"text-xs flex items-center antialiased font-semibold gap-1 -mx-1.5 -my-0.5 px-1.5 py-0.5 rounded-md transition-colors text-slate-900 sm:hover:bg-slate-900/10 active:bg-slate-900/[15%] focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-white sm:dark:hover:bg-white/10 dark:active:bg-white/[15%]"}>
                {[<BookIcon className={"h-3.5 w-3.5"} />, <span>
                    {<Translation.O id={"xcx021"} values={{
            0: n.length
          }} />}
                  </span>]}
              </HeadlessuiReact4.J> : <HeadlessuiReact4.J data-element-id={"agent-memories-button"} aria-label={Locale.f._({
        id: "QCEzof"
      })} data-tooltip-id={"global"} data-tooltip-content={Locale.f._({
        id: "QCEzof"
      })} className={"inline-flex items-center justify-center rounded-md p-1 text-slate-400 hover:bg-slate-900/10 hover:text-slate-600 focus-visible:outline-offset-2 focus-visible:outline-slate-500 dark:text-slate-500 dark:hover:bg-white/15 dark:hover:text-slate-300"}>
                {<BookIcon className={"h-4 w-4"} />}
              </HeadlessuiReact4.J>, <HeadlessuiReact4.P data-element-id={"agent-memories-panel"} anchor={"bottom"} className={"z-[60] w-[280px] rounded-xl bg-white p-2 text-sm shadow-lg ring-1 ring-slate-200 [--anchor-gap:8px] focus:outline-none dark:bg-[--main-dark-popup-color] dark:ring-white/[15%]"}>
              {[<p className={"flex items-center gap-1 px-2 pt-1 text-xs font-medium tracking-tight text-slate-500 dark:text-slate-400"}>
                  {[<span>{<Translation.O id={"QCEzof"} />}</span>, n.length > 0 ? <span className={"text-slate-400 dark:text-slate-500"}>
                        {["(", n.length, ")"]}
                      </span> : null]}
                </p>, 0 === n.length ? <p className={"px-2 py-6 text-center text-sm italic text-slate-500 dark:text-slate-400"}>
                    {<Translation.O id={"bzsFGp"} />}
                  </p> : <ul data-element-id={"agent-memories-list"} className={"custom-scrollbar mt-2 max-h-[7.5rem] overflow-y-auto"}>
                    {n.map(({
            memory: e,
            metadata
          }) => <li data-element-id={"agent-memories-item"} data-element-key={e.id} key={e.id}>
                        {<button data-element-id={"agent-memories-item-button"} type={"button"} title={metadata.title} onClick={() => setMemory(e)} className={"block w-full cursor-pointer truncate rounded-md px-2 py-1 text-start text-xs leading-4 text-slate-700 hover:bg-slate-900/10 dark:text-slate-300 dark:hover:bg-white/10"}>
                            {metadata.title}
                          </button>}
                      </li>)}
                  </ul>]}
            </HeadlessuiReact4.P>]}
        </HeadlessuiReact4.V>, <MemoryDetailDialogApi.f memory={memory} open={!!memory} setOpen={e => {
      e || setMemory(null);
    }} />]}
    </ReactJsxRuntime.Fragment>;
}
