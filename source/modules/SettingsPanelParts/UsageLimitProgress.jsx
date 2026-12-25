import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { InlineErrorMessage } from "../ui/InlineErrorMessage.jsx";
import { useCallback, useEffect, useState } from "react";
import { messageFWsBTs } from "../SettingsPanel.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { AdminLimitsProgressList } from "./AdminLimitsProgressList.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
export function UsageLimitProgress({ userID }) {
  const { data, loading, error, refresh } = (({ userID } = {}) => {
    const url = userID
      ? `/api/hosted/usage-limit-progress?userID=${encodeURIComponent(userID)}`
      : "/api/hosted-users/usage-limit-progress";
    const [state, setState] = useState(null);
    const [loading, setLoading] = useState(true);
    const [text, setText] = useState("");
    const refresh = useCallback(async () => {
      setLoading(true);
      setText("");
      try {
        const response = await fetch(url);
        if (!response.ok) {
          const responseData = await response.json().catch(() => ({}));
          setText(responseData.userMessage || i18n._(messageFWsBTs));
          return;
        }
        const responseData = await response.json();
        if (!Array.isArray(responseData?.entities))
          throw Error(i18n._(messageFWsBTs));
        setState(responseData);
      } catch (error) {
        setText(i18n._(messageFWsBTs));
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, [url]);
    useEffect(() => {
      refresh();
    }, [refresh]);
    return {
      data: state,
      loading,
      error: text,
      refresh,
    };
  })({
    userID,
  });
  const matches = data?.entities.length > 0;
  return (
    <Stack space="2">
      {error ? <InlineErrorMessage message={error} /> : null}
      {loading && !data ? (
        <CenteredRow my="10">
          <LoadingSpinner />
        </CenteredRow>
      ) : null}
      {data && matches ? (
        <AdminLimitsProgressList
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
          {userID ? (
            <Trans id="2DlS4f" /* No usage limits apply to this user. */ />
          ) : (
            <Trans id="4ciclj" /* No usage limits apply to your account. */ />
          )}
        </Stack>
      ) : null}
    </Stack>
  );
}
