import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import * as React from "react";
import { ChatRuntimeContextApi, LinguiReact, StorageDebugApi, LocalizedFileSizeFormatterApi, ChevronRightIconApi } from "../SettingsPanel.jsx";
export function StorageStatsReportToggleButtonView() {
  let [e, a] = (0, React.useState)(null),
    [l, i] = (0, React.useState)(null),
    [n, r] = (0, React.useState)(null),
    [d, o] = (0, React.useState)(false),
    c = (0, ChatRuntimeContextApi.s)();
  return (0, React.useEffect)(() => {
    (async () => {
      let e = await navigator?.storage?.estimate?.();
      e && i(e);
    })();
  }, []), (0, React.useEffect)(() => {
    var e = 0;
    for (var t in localStorage) localStorage.hasOwnProperty(t) && (e += localStorage.getItem(t)?.length || 0, t.substring(0, 5));
    var s = 5242880 - e;
    a({
      usagePercentage: (e / 5242880 * 100).toFixed(2),
      usedSpace: e,
      totalSpace: 5242880,
      availableSpace: s
    });
  }, []), <div>
        {[<h3 className={"text-xl font-bold"}>{<LinguiReact.O id={"RlyAC4"} />}</h3>, <div className={"text-xs my-2"}>{<LinguiReact.O id={"9jrTB-"} />}</div>, e ? <div className={"my-4 text-xs"}>
              {[<div className={"font-semibold text-sm"}>
                  {[<LinguiReact.O id={"0ivkbP"} />, " ", <button data-element-id={"storage-stats-report-toggle-button"} className={"text-blue-500 hover:underline"} onClick={() => {
          r(e => !e);
        }}>
                      {<LinguiReact.O id={"in4V91"} />}
                    </button>]}
                </div>, n ? <StorageDebugApi.f /> : null, <div>
                  {[<div className={"my-2 h-4 w-full bg-green-500 rounded-lg overflow-hidden relative"}>
                      {<div style={{
            width: `${e.usedSpace / e.totalSpace * 100}%`
          }} className={"h-4 w-full bg-red-500 absolute top-0 start-0 bottom-0"} />}
                    </div>, <div className={"flex items-center justify-between "}>
                      {[<div>
                          {[<LinguiReact.O id={"2iTmdZ"} />, " ", <b>
                              {(e.usedSpace / 1024 / 1024).toFixed(2) + " MB"}
                            </b>, " (", e.usagePercentage, "%)"]}
                        </div>, <div>
                          {[<LinguiReact.O id={"ml4bvW"} />, " ", <b>
                              {(e.totalSpace / 1024 / 1024).toFixed(2) + " MB"}
                            </b>, " "]}
                        </div>]}
                    </div>]}
                </div>]}
            </div> : null, l ? <div className={"my-4 text-xs"}>
              {[<div className={"font-semibold text-sm"}>
                  {<LinguiReact.O id={"2tuzFd"} />}
                </div>, <div>
                  {[<div className={"my-2 h-4 w-full bg-green-500 rounded-lg overflow-hidden relative"}>
                      {<div style={{
            width: `${l.usage / l.quota * 100}%`
          }} className={"h-4 w-full bg-red-500 absolute top-0 start-0 bottom-0"} />}
                    </div>, <div className={"flex items-center justify-between "}>
                      {[<div>
                          {[<LinguiReact.O id={"bV4ePT"} />, " ", <b>
                              {(0, LocalizedFileSizeFormatterApi.f)(l?.usageDetails?.indexedDB || l?.usage || 0)}
                            </b>, " "]}
                        </div>, <div>
                          {[<LinguiReact.O id={"ml4bvW"} />, " ", <b>{(0, LocalizedFileSizeFormatterApi.f)(l.quota || 0)}</b>, " "]}
                        </div>]}
                    </div>]}
                </div>]}
            </div> : null, c.serverHostConfig?.managed ? null : <div className={"text-xs my-2 text-red-500"}>
              {<LinguiReact.O id={"vbl882"} components={{
        0: <a data-element-id={"storage-stats-data-loss-help-link"} target={"_blank"} className={"text-blue-500 hover:underline"} href={"https://docs.typingmind.com/troubleshooting/your-chat-data-is-lost-causes-and-solutions"} />
      }} />}
            </div>, <div className={"mt-6 border-t border-gray-200 dark:border-zinc-700 pt-4"}>
            {[<button data-element-id={"storage-stats-debug-pages-button"} type={"button"} className={"flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"} onClick={() => o(e => !e)}>
                {[<ChevronRightIcon width={16} height={16} className={`me-1 transition-transform ${d ? "rotate-90 rtl:-rotate-90" : ""}`} />, <LinguiReact.O id={"7lIehl"} />]}
              </button>, d ? <div className={"mt-2 ms-5 text-sm"}>
                  {<a data-element-id={"storage-stats-debug-storage-link"} href={"/debug/storage"} target={"_blank"} className={"text-blue-500 hover:underline"}>
                      {<LinguiReact.O id={"AAcIPu"} />}
                    </a>}
                </div> : null]}
          </div>]}
      </div>;
}
