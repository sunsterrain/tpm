import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { InlineErrorMessage } from "../ui/InlineErrorMessage.jsx";
import * as React from "react";
import { messageFWsBTs } from "../SettingsPanel.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { AdminLimitsProgressListView } from "./AdminLimitsProgressListView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
export function UserIDView({ userID }) {
  let { data, loading, error, refresh } = (({ userID: userID2 } = {}) => {
      let url = userID2
          ? `/api/hosted/usage-limit-progress?userID=${encodeURIComponent(userID2)}`
          : "/api/hosted-users/usage-limit-progress",
        [state, setState] = React.useState(null),
        [flag, setFlag] = React.useState(true),
        [text, setText] = React.useState(""),
        callback = React.useCallback(async () => {
          setFlag(true);
          setText("");
          try {
            let response = await fetch(url);
            if (!response.ok) {
              let value = await response.json().catch(() => ({}));
              setText(value.userMessage || i18n._(messageFWsBTs));
              return;
            }
            let data2 = await response.json();
            if (!Array.isArray(data2?.entities))
              throw Error(i18n._(messageFWsBTs));
            setState(data2);
          } catch (error2) {
            setText(i18n._(messageFWsBTs));
            console.error(error2);
          } finally {
            setFlag(false);
          }
        }, [url]);
      React.useEffect(() => {
        callback();
      }, [callback]);
      return {
        data: state,
        loading: flag,
        error: text,
        refresh: callback,
      };
    })({
      userID,
    }),
    matches = data?.entities.length > 0;
  return (
    <Stack space="2">
      {error ? <InlineErrorMessage message={error} /> : null}
      {loading && !data ? (
        <CenteredRow my="10">
          <LoadingSpinner />
        </CenteredRow>
      ) : null}
      {data && matches ? (
        <AdminLimitsProgressListView
          entities={data.entities}
          loading={loading}
          onRefresh={refresh}
        />
      ) : null}
      {data && !matches ? (
        <Stack
          py="8"
          textAlign="center"
          textSize="sm"
          className="text-slate-600 dark:text-slate-300"
        >
          {userID ? <Trans id="2DlS4f" /> : <Trans id="4ciclj" />}
        </Stack>
      ) : null}
    </Stack>
  );
}
