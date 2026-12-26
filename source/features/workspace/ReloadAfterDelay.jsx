import { Box } from "../../shared/ui/Box.jsx";
import { useEffect } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { FullScreenMessage } from "./ui/FullScreenMessage.jsx";

export function ReloadAfterDelay() {
  useEffect(() => {
    setTimeout(() => {
      window.location.reload();
    }, 10_000);
  }, []);
  return (
    <FullScreenMessage gap="6" fill="grayFaint">
      <Box textSize="5xl" textAlign="center" className="text-gray-900">
        <Trans id="eNdQmV" /* Sorry... */ />
      </Box>
      <Stack weight="medium" tone="captionGray" textAlign="center">
        <Trans id="ZbgGUE" /* The server is experiencing a temporary problem. */ />
        <br />
        <br />
        <Trans id="rKxkPC" /* This page will automatically refresh shortly. */ />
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
    </FullScreenMessage>
  );
}
