import { useEffect } from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
export function ReloadAfterDelay() {
  useEffect(() => {
    setTimeout(() => {
      window.location.reload();
    }, 1e4);
  }, []);
  return (
    <Column
      align="center"
      justify="center"
      gap="6"
      padding="4"
      className="min-h-screen bg-gray-50"
    >
      <div className="text-5xl text-gray-900 text-center">
        <Trans id="eNdQmV" /* Sorry... */ />
      </div>
      <Stack weight="medium" className="text-gray-500" textAlign="center">
        <Trans
          id="ZbgGUE" /* The server is experiencing a temporary problem. */
        />
        <br />
        <br />
        <Trans
          id="rKxkPC" /* This page will automatically refresh shortly. */
        />
        <br />
        <br />
        <CenteredRow>
          <LoadingSpinner />
        </CenteredRow>
        <br />
        <br />
        <Trans
          id="miBXnR" /* If this takes too long, please try to quit the app completely and reopen again or contact... */
        />
      </Stack>
    </Column>
  );
}
