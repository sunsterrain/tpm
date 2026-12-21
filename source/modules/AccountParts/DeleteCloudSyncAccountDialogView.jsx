import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { LinguiReact, ChatUtilitiesApi, JsCookie, ApiErrorTranslationsApi, eT, ReactHotToast, LinguiCore, SentryBrowser, DialogApi, AccountView, LoadingSpinnerApi } from "../Account.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function DeleteCloudSyncAccountDialogView({
  open,
  setOpen,
  cloudUser
}) {
  let {
      i18n
    } = (0, LinguiReact.z)(),
    [n, d] = (0, React.useState)(false),
    [o, c] = (0, React.useState)(null),
    [u, x] = (0, React.useState)(""),
    m = (0, React.useMemo)(() => cloudUser?.email || cloudUser?.externalUserID || "", [cloudUser?.email, cloudUser?.externalUserID]);
  (0, React.useEffect)(() => {
    open && (x(""), c(null), d(false));
  }, [open]);
  let h = async () => {
    d(true), c("");
    try {
      let e = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/cloud/account", {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
        },
        method: "DELETE"
      });
      if (e.status >= 400) {
        let t = await e.json();
        c((0, ApiErrorTranslationsApi.f)({
          i18n,
          message: t.userMessage
        }) || i18n._(eT)), d(false);
        return;
      }
      if (!e.ok) {
        c(i18n._(eT)), d(false);
        return;
      }
      JsCookie.f.remove("typingmindcloud_token"), window.dispatchEvent(new Event("typingmindcloud_token_changed")), ReactHotToast.U.success(LinguiCore.f._({
        id: "P5e3Xu"
      })), d(false), setOpen(false);
    } catch (error) {
      c(i18n._(eT)), d(false), console.error(error), SentryBrowser.y(error);
    }
  };
  return <DialogApi.f data-element-id={"delete-cloud-sync-account-dialog"} wide={true} open={open} setOpen={setOpen} showCloseButton={false}>
      {[<div className={"mx-auto flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-red-100 text-center"}>
          {<AccountView aria-hidden={"true"} className={"h-8 w-8 text-red-600"} />}
        </div>, <h2 className={"mt-3 mb-6 text-lg font-bold leading-6 text-red-600 text-center"}>
          {<LinguiReact.O id={"jNPtQ7"} />}
        </h2>, <div className={"space-y-3 text-base text-center"}>
          {[<p>{<LinguiReact.O id={"ac6fgS"} />}</p>, <p className={"font-bold"}>{<LinguiReact.O id={"_3UNhI"} />}</p>, <p>{<LinguiReact.O id={"2xOCJW"} />}</p>]}
        </div>, <div className={"mt-6 space-y-2 text-center"}>
          {[<p>
              {<LinguiReact.O id={"uFBYYg"} values={{
          confirmationValue: m
        }} />}
            </p>, <input data-element-id={"delete-cloud-sync-account-confirm-input"} disabled={n} type={"text"} className={"max-w-[400px] mx-auto relative block w-full rounded-md border-0 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:py-1.5 sm:text-sm sm:leading-6 min-h-[36px] max-h-[500px] resize-none dark:bg-zinc-600 dark:text-white dark:ring-gray-500 dark:focus:ring-blue-500"} value={u} onChange={e => {
        x(e.target.value);
      }} />]}
        </div>, o ? <p className={"my-6 text-sm text-red-500 text-center"}>{[" ", o]}</p> : null, <div className={"mt-8 text-center gap-2 flex items-center justify-center flex-col"}>
          {[<button data-element-id={"delete-cloud-sync-account-confirm-button"} onClick={h} disabled={n || !m || u !== m} className={(0, ChatUtilitiesApi.joinClassNames)("inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-default transition-colors whitespace-nowrap space-x-2", "bg-red-600 hover:bg-red-700 focus:ring-red-500")}>
              {n ? <ReactJsxRuntime.Fragment>
                  {[<LoadingSpinner />, <span>{<LinguiReact.O id={"cnGeoo"} />}</span>]}
                </ReactJsxRuntime.Fragment> : <span>{<LinguiReact.O id={"GBtlRy"} />}</span>}
            </button>, <button data-element-id={"delete-cloud-sync-account-cancel-button"} onClick={() => setOpen(false)} disabled={n} className={"inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors whitespace-nowrap space-x-1 dark:text-gray-200 disabled:text-white"}>
              {<LinguiReact.O id={"dEgA5A"} />}
            </button>]}
        </div>]}
    </DialogApi.f>;
}
