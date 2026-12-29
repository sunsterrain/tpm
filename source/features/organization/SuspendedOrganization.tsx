import { ExclamationIcon } from "../../shared/icons/ExclamationIcon.tsx";

import { Trans } from "@lingui/react";

function SuspendedOrganizationNotice({ forAdmin = false }: { forAdmin?: boolean }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
    >
      <ExclamationIcon className="w-4 h-4 shrink-0 mt-0.5" />
      <span>
        {forAdmin ? (
          <Trans id="This workspace has been suspended. Please contact support@typingmind.com to restore access." />
        ) : (
          <Trans id="This workspace has been suspended. Please contact your admin for more information." />
        )}
      </span>
    </div>
  );
}

export function SuspendedOrganization() {
  return (
    <div className="flex items-center justify-center p-4 min-h-screen">
      <div className="w-full max-w-md">
        <SuspendedOrganizationNotice />
      </div>
    </div>
  );
}
