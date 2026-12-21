import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as DateFnsPackage from "date-fns";
const DateFnsImport = {
  f: DateFnsPackage["format"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import { StorageApi as StorageApiImport } from "./Storage.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import { LocalizedFileSizeFormatterApi as LocalizedFileSizeFormatterApiImport } from "./attachments/LocalizedFileSizeFormatter.jsx";
let StorageDebugApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiCore = LinguiCoreImport;
var React = ReactImport;
var DateFns = DateFnsImport;
LoadingSpinnerApiImport;
var ReactHotToast = ReactHotToastImport;
var StorageApi = StorageApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var LocalizedFileSizeFormatterApi = LocalizedFileSizeFormatterApiImport;
StorageDebugApi = {
  f: () => {
    let [e, d] = (0, React.useState)(null),
      [c, u] = (0, React.useState)(true),
      [m, f] = (0, React.useState)(null),
      [p, h] = (0, React.useState)(null),
      g = (0, React.useCallback)(async () => {
        try {
          let e, t, a;
          u(true);
          let s = (e = navigator.userAgent, t = LinguiCore.f._({
              id: "Ef7StM"
            }), a = "", e.includes("Firefox/") ? (t = "Firefox", a = e.match(/Firefox\/([\d.]+)/)?.[1] || "") : e.includes("Edg/") ? (t = "Edge", a = e.match(/Edg\/([\d.]+)/)?.[1] || "") : e.includes("Chrome/") ? (t = "Chrome", a = e.match(/Chrome\/([\d.]+)/)?.[1] || "") : e.includes("Safari/") && !e.includes("Chrome") && (t = "Safari", a = e.match(/Version\/([\d.]+)/)?.[1] || ""), {
              browser: t,
              version: a,
              platform: navigator.platform
            }),
            i = (() => {
              try {
                return localStorage.setItem("__test__", "__test__"), localStorage.removeItem("__test__"), true;
              } catch (error) {
                return false;
              }
            })(),
            l = await (0, StorageApi.y)();
          f({
            browser: `${s.browser} ${s.version}`,
            platform: s.platform,
            hostname: window.location.hostname,
            port: window.location.port,
            protocol: window.location.protocol,
            localStorageAvailable: i,
            indexedDBAvailable: l
          });
          let c = [];
          i && Object.keys(localStorage || {}).forEach(e => {
            let t = localStorage.getItem(e) || "",
              size = new Blob([t]).size,
              s = e.startsWith("CHAT_"),
              i = e.startsWith("BLOB_"),
              n = s ? (0, ChatUtilitiesApi.tryParseJson)(t) : null;
            c.push({
              key: e,
              sizeInBytes: size,
              isChatKey: s,
              isBlobKey: i,
              data: n,
              label: s ? n?.chatTitle || n?.title || LinguiCore.f._({
                id: "Ds-arr"
              }) : i ? LinguiCore.f._({
                id: "gsYOOC"
              }) : LinguiCore.f._({
                id: "6v3MGH"
              })
            });
          }), c.sort((e, t) => t.sizeInBytes - e.sizeInBytes);
          let m = (c = c.slice(0, 15)).reduce((e, t) => e + t.sizeInBytes, 0);
          d({
            localItems: c,
            totalLocalBytes: m
          });
        } catch (error) {
          console.error("Error analyzing storage:", error), d(null);
        } finally {
          u(false);
        }
      }, []),
      y = (0, React.useCallback)(async e => {
        if (!e) return;
        let date = new Date(),
          r = window.location.hostname ? `_${window.location.hostname}` : "",
          a = `${(0, DateFns.f)(date, "yyyyMMdd_HHmmss")}${r}_chat.json`,
          i = new Blob([JSON.stringify({
            data: {
              chats: [e]
            }
          })], {
            type: "application/json"
          }),
          n = URL.createObjectURL(i),
          o = document.createElement("a");
        o.setAttribute("href", n), o.setAttribute("download", a), document.body.appendChild(o), o.click(), o.remove(), URL.revokeObjectURL(n);
      }, []),
      x = (0, React.useCallback)(async e => {
        if (e?.key) try {
          h(true), localStorage.removeItem(e.key), ReactHotToast.c.success(LinguiCore.f._({
            id: "JDsqyg"
          })), await g();
        } catch (error) {
          console.error(error), ReactHotToast.c.error(LinguiCore.f._({
            id: "VGYec1"
          }));
        } finally {
          h(false);
        }
      }, [g]);
    if ((0, React.useEffect)(() => {
      g();
    }, [g]), c) return <div className={"flex items-center justify-center h-48"}>
          {<div className={"animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 dark:border-blue-400"} />}
        </div>;
    if (!e) return <div className={"p-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm rounded"}>
          {LinguiCore.f._({
        id: "3Smluc"
      })}
        </div>;
    let b = (0, LocalizedFileSizeFormatterApi.f)(e.totalLocalBytes),
      w = e.localItems.length;
    return <div className={"max-w-4xl mx-auto p-2 space-y-4"}>
        {[m ? <div className={"bg-gray-100 dark:bg-gray-800 rounded px-3 py-2 text-xs text-gray-600 dark:text-gray-300 flex flex-wrap gap-x-4 gap-y-1"}>
              {[<span>
                  {[<span className={"text-gray-400 dark:text-gray-500"}>
                      {LinguiCore.f._({
              id: "jCqIvz"
            })}
                    </span>, " ", m.browser]}
                </span>, <span>
                  {[<span className={"text-gray-400 dark:text-gray-500"}>
                      {LinguiCore.f._({
              id: "Ub5E2C"
            })}
                    </span>, " ", m.platform]}
                </span>, <span>
                  {[<span className={"text-gray-400 dark:text-gray-500"}>
                      {LinguiCore.f._({
              id: "zwE9Td"
            })}
                    </span>, " ", m.hostname, m.port ? `:${m.port}` : ""]}
                </span>, <span>
                  {[<span className={"text-gray-400 dark:text-gray-500"}>
                      {LinguiCore.f._({
              id: "eOtMnD"
            })}
                    </span>, " ", <span className={m.localStorageAvailable ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>
                      {m.localStorageAvailable ? "✓" : "✗"}
                    </span>]}
                </span>, <span>
                  {[<span className={"text-gray-400 dark:text-gray-500"}>
                      {LinguiCore.f._({
              id: "bV4ePT"
            })}
                    </span>, " ", <span className={m.indexedDBAvailable ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>
                      {m.indexedDBAvailable ? "✓" : "✗"}
                    </span>]}
                </span>]}
            </div> : null, <div className={"bg-white dark:bg-gray-900 rounded shadow-sm"}>
            {[<div className={"flex justify-between items-center px-3 py-2 bg-gray-50 dark:bg-gray-800 border-b dark:border-gray-700"}>
                {[<div>
                    {[<h2 className={"text-sm font-medium text-gray-700 dark:text-gray-200"}>
                        {LinguiCore.f._({
                id: "E1NZ-o"
              })}
                      </h2>, <p className={"text-xs text-gray-500 dark:text-gray-400"}>
                        {LinguiCore.f._({
                id: "AJZP4o",
                values: {
                  totalLocalSize: b
                }
              })}
                      </p>]}
                  </div>, <div className={"text-xs text-gray-500 dark:text-gray-400"}>
                    {LinguiCore.f._({
              id: "GFMj49",
              values: {
                localItemCount: w
              }
            })}
                  </div>]}
              </div>, <div className={"overflow-x-auto"}>
                {<table className={"w-full text-xs"}>
                    {[<thead>
                        {<tr className={"bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400"}>
                            {[<th className={"px-3 py-2 text-start font-medium"}>
                                {"#"}
                              </th>, <th className={"px-3 py-2 text-start font-medium"}>
                                {LinguiCore.f._({
                    id: "7sMeHQ"
                  })}
                              </th>, <th className={"px-3 py-2 text-start font-medium"}>
                                {LinguiCore.f._({
                    id: "Cj2Gtd"
                  })}
                              </th>, <th className={"px-3 py-2 text-start font-medium"}>
                                {LinguiCore.f._({
                    id: "7L01XJ"
                  })}
                              </th>]}
                          </tr>}
                      </thead>, <tbody data-element-id={"storage-report-item-list"} className={"divide-y divide-gray-100 dark:divide-gray-700"}>
                        {e.localItems.map((e, a) => <tr data-element-id={"storage-report-item"} data-element-key={e.key} className={"hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"} key={e.key}>
                            {[<td className={"px-3 py-2 text-gray-500 dark:text-gray-400"}>
                                {a + 1}
                              </td>, <td className={"px-3 py-2"}>
                                {[<div className={"font-medium text-gray-700 dark:text-gray-200 truncate max-w-[220px]"} title={e.key}>
                                    {e.key}
                                  </div>, <div className={"text-[11px] text-gray-400 truncate max-w-[220px]"}>
                                    {e.label}
                                  </div>]}
                              </td>, <td className={"px-3 py-2 text-gray-600 dark:text-gray-300"}>
                                {(0, LocalizedFileSizeFormatterApi.f)(e.sizeInBytes)}
                              </td>, <td className={"px-3 py-2"}>
                                {e.isChatKey || e.isBlobKey ? <div className={"flex flex-wrap gap-2"}>
                                    {[e.isChatKey ? <button data-element-id={"storage-report-export-chat-button"} type={"button"} className={"text-blue-600 hover:underline text-xs"} onClick={() => y(e.data)}>
                                          {LinguiCore.f._({
                        id: "GS-Mus"
                      })}
                                        </button> : null, <button data-element-id={"storage-report-delete-item-button"} type={"button"} className={"text-red-600 hover:underline text-xs"} disabled={p} onClick={() => x(e)}>
                                        {LinguiCore.f._({
                        id: "cnGeoo"
                      })}
                                      </button>]}
                                  </div> : <span className={"text-gray-400"}>{"—"}</span>}
                              </td>]}
                          </tr>)}
                      </tbody>]}
                  </table>}
              </div>]}
          </div>]}
      </div>;
  }
};
export { StorageDebugApi };
