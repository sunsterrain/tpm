import { useEffect } from "react";

import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { FullScreenMessage } from "./ui/FullScreenMessage.tsx";

export function ReloadAfterDelay() {
  useEffect(() => {
    setTimeout(() => {
      window.location.reload();
    }, 10_000);
  }, []);
  return (
    <FullScreenMessage className="gap-6 bg-gray-50">
      <div className="text-5xl text-center text-gray-900">
        <Trans id="Sorry..." />
      </div>
      <div className="font-medium text-gray-500 text-center">
        <Trans id="The server is experiencing a temporary problem." />
        <br />
        <br />
        <Trans id="This page will automatically refresh shortly." />
        <br />
        <br />
        <div className="flex items-center justify-center">
          <LoadingSpinner />
        </div>
        <br />
        <br />
        <Trans id="If this takes too long, please try to quit the app completely and reopen again or contact support." />
      </div>
    </FullScreenMessage>
  );
}
