import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { Trans } from "@lingui/react";

import type { ReactNode } from "react";

function FeatureLabelRow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-0.5 sm:gap-1 sm:px-4">
      <span className="flex items-center text-green-600 shrink-0 rounded-full p-0.5 justify-center bg-green-100 dark:bg-green-900/50 dark:text-green-400">
        <CheckIcon className="w-3 h-3" />
      </span>
      <span className="font-medium text-xs whitespace-nowrap">{children}</span>
    </div>
  );
}

export function LicenseGuarantees() {
  return (
    <>
      <div className="hidden sm:flex items-center justify-center gap-2 flex-row divide-x divide-slate-900/10 dark:divide-white/10">
        <FeatureLabelRow>
          <Trans id="14-day money-back guarantee" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="Upgrade between plans anytime" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="One-time, no renewal" />
        </FeatureLabelRow>
      </div>
      <div className="flex items-center justify-center sm:hidden flex-row flex-wrap gap-x-2 gap-y-1">
        <FeatureLabelRow>
          <Trans id="Money-back" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="Upgrade anytime" />
        </FeatureLabelRow>
        <FeatureLabelRow>
          <Trans id="No renewal" />
        </FeatureLabelRow>
      </div>
    </>
  );
}
