import * as React from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
export function ReloadAfterDelay() {
  React.useEffect(() => {
    setTimeout(() => {
      window.location.reload();
    }, 1e4);
  }, []);
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      padding="4"
      className="min-h-screen bg-gray-50 flex-col"
      gap="6"
    >
      <div className="text-5xl text-gray-900 text-center">
        <Trans id="eNdQmV" />
      </div>
      <Stack weight="medium" className="text-gray-500" textAlign="center">
        <Trans id="ZbgGUE" />
        <br />
        <br />
        <Trans id="rKxkPC" />
        <br />
        <br />
        <Stack layout="row" align="center" justify="center">
          <LoadingSpinner />
        </Stack>
        <br />
        <br />
        <Trans id="miBXnR" />
      </Stack>
    </Stack>
  );
}
