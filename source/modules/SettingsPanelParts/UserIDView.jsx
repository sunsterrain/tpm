import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { InlineErrorMessage } from "../ui/InlineErrorMessage.jsx";
import * as React from "react";
import { tS } from "../SettingsPanel.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { AdminLimitsProgressListView } from "./AdminLimitsProgressListView.jsx";
export function UserIDView({ userID }) {
  let { data, loading, error, refresh } = (({ userID: e } = {}) => {
      let t = e
          ? `/api/hosted/usage-limit-progress?userID=${encodeURIComponent(e)}`
          : "/api/hosted-users/usage-limit-progress",
        [s, l] = React.useState(null),
        [i, n] = React.useState(true),
        [r, d] = React.useState(""),
        o = React.useCallback(async () => {
          n(true);
          d("");
          try {
            let e = await fetch(t);
            if (!e.ok) {
              let t = await e.json().catch(() => ({}));
              d(t.userMessage || i18n._(tS));
              return;
            }
            let s = await e.json();
            if (!Array.isArray(s?.entities)) throw Error(i18n._(tS));
            l(s);
          } catch (e) {
            d(i18n._(tS));
            console.error(e);
          } finally {
            n(false);
          }
        }, [t]);
      React.useEffect(() => {
        o();
      }, [o]);
      return {
        data: s,
        loading: i,
        error: r,
        refresh: o,
      };
    })({
      userID,
    }),
    d = data?.entities.length > 0;
  return (
    <div className="space-y-2">
      {error ? <InlineErrorMessage message={error} /> : null}
      {loading && !data ? (
        <div className="my-10 flex items-center justify-center">
          <LoadingSpinner />
        </div>
      ) : null}
      {data && d ? (
        <AdminLimitsProgressListView
          entities={data.entities}
          loading={loading}
          onRefresh={refresh}
        />
      ) : null}
      {data && !d ? (
        <div className="py-8 text-center text-sm text-slate-600 dark:text-slate-300">
          {userID ? <Trans id="2DlS4f" /> : <Trans id="4ciclj" />}
        </div>
      ) : null}
    </div>
  );
}
