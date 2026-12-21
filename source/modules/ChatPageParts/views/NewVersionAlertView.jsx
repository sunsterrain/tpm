import * as React from "react";
import { NewVersionAlert } from "../../components/layout/NewVersionAlert.jsx";
import { RefreshIcon } from "../../ChatStorage.jsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
export function NewVersionAlertView({ children }) {
  let [isDisabled, setIsDisabled] = React.useState(false);
  return (
    <NewVersionAlert>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
        <RefreshIcon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          <Trans id="XXMPw3" />
        </p>
        {children}
      </div>
      <ThemedButton
        data-element-id="new-version-reload-button"
        disabled={isDisabled}
        onClick={() => {
          setIsDisabled(true);
          setTimeout(() => {
            window.location.reload();
          }, 100);
        }}
        className="!h-8 shrink-0 !rounded-lg !px-3 !text-xs"
      >
        {isDisabled ? <LoadingSpinner className="h-3.5 w-3.5" /> : null}
        <Trans id="9OQ7v2" />
      </ThemedButton>
    </NewVersionAlert>
  );
}
