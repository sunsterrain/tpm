import { type ComponentProps, type ReactNode, useState } from "react";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";

import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { RoundedIconSlot } from "../../shared/ui/text/RoundedIconSlot.tsx";

function NewVersionAlertSection(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-blue-50 dark:bg-blue-500/10 flex items-center gap-3 p-2.5 rounded-xl ring-1 ring-inset ring-blue-100 dark:ring-blue-400/20"
      {...props}
    />
  );
}

export function NewVersionAlert({ children }: { children?: ReactNode }) {
  const [isReloading, setIsReloading] = useState(false);
  return (
    <NewVersionAlertSection data-element-id="new-version-alert">
      <RoundedIconSlot className="text-white bg-blue-600">
        <RefreshIcon className="w-4 h-4" aria-hidden="true" />
      </RoundedIconSlot>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          <Trans id="New update available!" />
        </p>
        {children}
      </div>
      <ThemedButton
        data-element-id="new-version-reload-button"
        disabled={isReloading}
        onClick={() => {
          setIsReloading(true);
          setTimeout(() => {
            window.location.reload();
          }, 100);
        }}
        className="!text-xs !h-8 !rounded-lg !px-3 shrink-0"
      >
        {isReloading ? <LoadingSpinner className="h-3.5 w-3.5" /> : null}
        <Trans id="Update Now" />
      </ThemedButton>
    </NewVersionAlertSection>
  );
}
