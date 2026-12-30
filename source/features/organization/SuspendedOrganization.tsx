import { ExclamationIcon } from "../../shared/icons/ExclamationIcon.tsx";

import { Trans } from "@lingui/react";
import { Notice } from "../../shared/ui/Notice.tsx";

function SuspendedOrganizationNotice({ forAdmin = false }: { forAdmin?: boolean }) {
  return (
    <Notice tone="error" role="alert" className="flex items-start gap-2">
      <ExclamationIcon className="w-4 h-4 shrink-0 mt-0.5" />
      <span>
        {forAdmin ? (
          <Trans id="This workspace has been suspended. Please contact support@typingmind.com to restore access." />
        ) : (
          <Trans id="This workspace has been suspended. Please contact your admin for more information." />
        )}
      </span>
    </Notice>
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
