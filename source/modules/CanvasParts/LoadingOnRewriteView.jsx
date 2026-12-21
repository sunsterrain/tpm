import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ChatUtilitiesApi, ChatStorageSection10, LinguiReact, HeadlessuiReact, LinguiCore, ChevronDownIconApi, HeadlessuiReact2 } from "../Canvas.jsx";
import * as React from "react";
export const LoadingOnRewriteView = ({
  loading,
  onRewrite,
  onEnterCustomPrompt,
  actions,
  variant = "default"
}) => {
  let s = "black" === variant;
  return <ReactJsxRuntime.Fragment>
        {<fieldset className={(0, ChatUtilitiesApi.joinClassNames)("flex h-7 shrink-0 rounded-md border disabled:opacity-50", s ? "border-slate-900 bg-slate-900 text-white shadow-sm dark:border-white/20" : "border-gray-200 bg-white text-gray-700 dark:border-gray-500 dark:bg-zinc-900 dark:text-gray-200")} disabled={loading}>
            {[<button type={"button"} onMouseDown={e => e.preventDefault()} onClick={() => onRewrite()} className={(0, ChatUtilitiesApi.joinClassNames)("relative flex items-center gap-1.5 whitespace-nowrap rounded-s-md px-2 text-xs font-medium focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600", s ? "enabled:hover:bg-white/10" : "enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700")}>
                {[<ChatStorageSection10.f className={"h-3.5 w-3.5"} aria-hidden={"true"} />, <LinguiReact.O id={"HLaotW"} />]}
              </button>, <HeadlessuiReact.k as={"div"} className={"relative flex text-start ms-auto z-10"}>
                {[<HeadlessuiReact.b disabled={loading} aria-label={LinguiCore.f._({
          id: "2-YHv5"
        })} className={(0, ChatUtilitiesApi.joinClassNames)("relative flex w-6 items-center justify-center rounded-e-md border-s focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600", s ? "border-white/20 enabled:hover:bg-white/10 data-[open]:bg-white/10" : "border-gray-200 dark:border-gray-500 enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-100 dark:data-[open]:bg-zinc-700")}>
                    {<ChevronDownIcon aria-hidden={"true"} className={"h-3 w-3"} />}
                  </HeadlessuiReact.b>, <HeadlessuiReact2.I as={React.Fragment} enter={"transition ease-out duration-100"} enterFrom={"transform opacity-0 scale-95"} enterTo={"transform opacity-100 scale-100"} leave={"transition ease-in duration-75"} leaveFrom={"transform opacity-100 scale-100"} leaveTo={"transform opacity-0 scale-95"}>
                    {<HeadlessuiReact.e modal={false} portal={true} anchor={"bottom end"} className={"z-[80] mt-1 w-52 origin-top-right overflow-hidden rounded-md bg-white p-1 dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"}>
                        {<div>
                            {[actions.map(e => <HeadlessuiReact.d key={e.prompt}>
                                  {<button onClick={() => {
                  onRewrite(e.prompt);
                }} className={(0, ChatUtilitiesApi.joinClassNames)("flex w-full items-center justify-between rounded px-2 py-1.5 text-sm font-normal cursor-pointer gap-2", "data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700", "whitespace-nowrap text-start")}>
                                      {<span>{e.label}</span>}
                                    </button>}
                                </HeadlessuiReact.d>), <div className={"my-1 border-t border-gray-200 dark:border-gray-700"} />, <HeadlessuiReact.d>
                                {<button onClick={() => {
                  onEnterCustomPrompt();
                }} className={(0, ChatUtilitiesApi.joinClassNames)("flex w-full items-center justify-between rounded px-2 py-1.5 text-sm font-normal cursor-pointer gap-2", "data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700", "whitespace-nowrap text-start")}>
                                    {<span>{<LinguiReact.O id={"9oAIYm"} />}</span>}
                                  </button>}
                              </HeadlessuiReact.d>]}
                          </div>}
                      </HeadlessuiReact.e>}
                  </HeadlessuiReact2.I>]}
              </HeadlessuiReact.k>]}
          </fieldset>}
      </ReactJsxRuntime.Fragment>;
};
