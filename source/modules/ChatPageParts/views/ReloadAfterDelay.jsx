import * as React from "react";
import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
export function ReloadAfterDelay() {
  React.useEffect(() => {
    setTimeout(() => {
      window.location.reload();
    }, 1e4);
  }, []);
  return (
    <div className="flex items-center justify-center p-4 min-h-screen bg-gray-50 flex-col gap-6">
      <div className="text-5xl text-gray-900 text-center">
        <Trans id="eNdQmV" />
      </div>
      <div className="font-medium text-gray-500 text-center">
        <Trans id="ZbgGUE" />
        <br />
        <br />
        <Trans id="rKxkPC" />
        <br />
        <br />
        <div className=" flex items-center justify-center">
          <LoadingSpinner />
        </div>
        <br />
        <br />
        <Trans id="miBXnR" />
      </div>
    </div>
  );
}
