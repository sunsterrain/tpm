import { HostedUserProviderApi, SessionApi, HeadlessuiReact5, HeadlessuiReact3, Translation } from "../ChatPage.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { InitialSync } from "./InitialSync.jsx";
export function FirstSyncScreenView({
  open
}) {
  let {
      user,
      logout
    } = (0, HostedUserProviderApi.y)(),
    {
      syncStatus
    } = (0, SessionApi.S)(),
    n = "error" === syncStatus,
    i = user?.email,
    spanRef = (0, React.useRef)(null);
  return (0, React.useEffect)(() => {
    if (!open) return;
    let t = [...document.body.children].find(e => e.contains(spanRef.current));
    if (t && !t.inert) return t.inert = true, () => {
      t.inert = false;
    };
  }, [open]), (0, React.useEffect)(() => {
    if (!open) return;
    let t = e => {
      (e.ctrlKey || e.metaKey || e.altKey) && e.stopImmediatePropagation();
    };
    return window.addEventListener("keydown", t, true), () => {
      window.removeEventListener("keydown", t, true);
    };
  }, [open]), <ReactJsxRuntime.Fragment>
        {[<span ref={spanRef} hidden={true} />, <HeadlessuiReact5.I show={open} as={React.Fragment}>
            {<HeadlessuiReact3.N as={"div"} className={"relative z-[60]"} onClose={() => {}}>
                {[<HeadlessuiReact5.p as={React.Fragment} leave={"transition-opacity duration-300 ease-in"} leaveFrom={"opacity-100"} leaveTo={"opacity-0"}>
                    {<div className={"fixed inset-0 bg-white dark:bg-gray-950 sm:bg-gray-50 sm:dark:bg-gray-900"} />}
                  </HeadlessuiReact5.p>, <div className={"fixed inset-0 overflow-y-auto"}>
                    {<div className={"flex min-h-full items-center justify-center p-4 sm:p-6"}>
                        {<HeadlessuiReact5.p as={React.Fragment} enter={"transition duration-300 ease-out"} enterFrom={"opacity-0 translate-y-2"} enterTo={"opacity-100 translate-y-0"} leave={"transition-opacity duration-200 ease-in"} leaveFrom={"opacity-100"} leaveTo={"opacity-0"}>
                            {<HeadlessuiReact3.X data-element-id={"first-sync-screen"} className={"w-full max-w-md rounded-2xl bg-white px-6 py-8 dark:bg-gray-950 sm:px-8 sm:py-10 sm:shadow-sm sm:ring-1 sm:ring-black/5 sm:dark:bg-gray-950/50 sm:dark:ring-white/10"}>
                                {<InitialSync active={open} failedHint={<Translation.O id={"UGe6Kl"} />} footer={i || n ? <div className={"mt-8 border-t border-gray-100 pt-4 text-center text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400"}>
                                          {[i ? <Translation.O id={"fLuooo"} values={{
                    signedInEmail: i
                  }} /> : null, i && n ? " · " : null, n ? <button data-element-id={"org-first-sync-logout-button"} type={"button"} onClick={logout} className={"font-medium text-blue-600 hover:underline dark:text-blue-400"}>
                                                {<Translation.O id={"FgAxTj"} />}
                                              </button> : null]}
                                        </div> : null} />}
                              </HeadlessuiReact3.X>}
                          </HeadlessuiReact5.p>}
                      </div>}
                  </div>]}
              </HeadlessuiReact3.N>}
          </HeadlessuiReact5.I>]}
      </ReactJsxRuntime.Fragment>;
}
