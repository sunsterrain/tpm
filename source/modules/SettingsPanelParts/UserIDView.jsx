import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { InlineErrorMessage } from "../ui/InlineErrorMessage.jsx";
import * as React from "react";
import { LinguiCore, tS, InlineErrorMessageApi, LoadingSpinnerApi, LinguiReact } from "../SettingsPanel.jsx";
import { AdminLimitsProgressListView } from "./AdminLimitsProgressListView.jsx";
export function UserIDView({
  userID
}) {
  let {
      data,
      loading,
      error,
      refresh
    } = (({
      userID: e
    } = {}) => {
      let t = e ? `/api/hosted/usage-limit-progress?userID=${encodeURIComponent(e)}` : "/api/hosted-users/usage-limit-progress",
        [s, l] = (0, React.useState)(null),
        [i, n] = (0, React.useState)(true),
        [r, d] = (0, React.useState)(""),
        o = (0, React.useCallback)(async () => {
          n(true), d("");
          try {
            let e = await fetch(t);
            if (!e.ok) {
              let t = await e.json().catch(() => ({}));
              d(t.userMessage || LinguiCore.f._(tS));
              return;
            }
            let s = await e.json();
            if (!Array.isArray(s?.entities)) throw Error(LinguiCore.f._(tS));
            l(s);
          } catch (e) {
            d(LinguiCore.f._(tS)), console.error(e);
          } finally {
            n(false);
          }
        }, [t]);
      return (0, React.useEffect)(() => {
        o();
      }, [o]), {
        data: s,
        loading: i,
        error: r,
        refresh: o
      };
    })({
      userID
    }),
    d = data?.entities.length > 0;
  return <div className={"space-y-2"}>
      {[error ? <InlineErrorMessage message={error} /> : null, loading && !data ? <div className={"my-10 flex items-center justify-center"}>
            {<LoadingSpinner />}
          </div> : null, data && d ? <AdminLimitsProgressListView entities={data.entities} loading={loading} onRefresh={refresh} /> : null, data && !d ? <div className={"py-8 text-center text-sm text-slate-600 dark:text-slate-300"}>
            {userID ? <LinguiReact.O id={"2DlS4f"} /> : <LinguiReact.O id={"4ciclj"} />}
          </div> : null]}
    </div>;
}
