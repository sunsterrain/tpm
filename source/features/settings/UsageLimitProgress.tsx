import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { InlineErrorMessage } from "../../shared/ui/InlineErrorMessage.tsx";
import { useCallback, useEffect, useState } from "react";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { AdminLimitsProgressList } from "./AdminLimitsProgressList.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function NoUsageLimitsNote(props: StackProps) {
  return <Stack py="8" textAlign="center" textSize="sm" tone="bodyLight" {...props} />;
}

function useUsageLimitProgress({ userID }: { userID?: string | number | boolean } = {}) {
  const url = userID
    ? `/api/hosted/usage-limit-progress?userID=${encodeURIComponent(userID)}`
    : "/api/hosted-users/usage-limit-progress";
  const [responseData, setResponseData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const response = await fetch(url);
      if (!response.ok) {
        const responseData = await response.json().catch(() => ({}));
        setErrorMessage(responseData.userMessage || i18n._(somethingWentWrongMessage as any));
        return;
      }
      const responseData = await response.json();
      if (!Array.isArray(responseData?.entities))
        throw Error(i18n._(somethingWentWrongMessage as any));
      setResponseData(responseData);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage as any));
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [url]);
  useEffect(() => {
    refresh();
  }, [refresh]);
  return {
    data: responseData,
    loading,
    error: errorMessage,
    refresh,
  };
}

export function UsageLimitProgress({ userID }: { userID?: string | number | boolean }) {
  const { data, loading, error, refresh } = useUsageLimitProgress({
    userID,
  });
  const hasEntities = data?.entities.length > 0;
  return (
    <Stack space="2">
      {error ? <InlineErrorMessage message={error} /> : null}
      {loading && !data ? (
        <CenteredRow my="10">
          <LoadingSpinner />
        </CenteredRow>
      ) : null}
      {data && hasEntities ? (
        <AdminLimitsProgressList entities={data.entities} loading={loading} onRefresh={refresh} />
      ) : null}
      {data && !hasEntities ? (
        <NoUsageLimitsNote>
          {userID ? (
            <Trans id="2DlS4f" /* No usage limits apply to this user. */ />
          ) : (
            <Trans id="4ciclj" /* No usage limits apply to your account. */ />
          )}
        </NoUsageLimitsNote>
      ) : null}
    </Stack>
  );
}
