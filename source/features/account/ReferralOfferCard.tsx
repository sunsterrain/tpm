import type { ComponentProps } from "react";

import { GiftIcon } from "../../shared/icons/GiftIcon.tsx";

import { Trans } from "@lingui/react";

export function ReferralOfferCard() {
  return (
    <div className="flex items-start gap-4 mb-6">
      <ReferralGiftTile>
        <GiftIcon width="24px" height="24px" />
      </ReferralGiftTile>
      <div className="flex-1">
        <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          <Trans id="Earn 0.5 GB for every friend." />
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          <Trans
            id="Share your invite link. When a friend buys a TypingMind license, both of you unlock <0>0.5 GB of free cloud storage</0> — yours to keep, forever."
            components={{
              0: <span className="font-semibold text-slate-900 dark:text-white" />,
            }}
          />
        </p>
      </div>
    </div>
  );
}

function ReferralGiftTile(props: ComponentProps<"div">) {
  return (
    <div
      className="text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 h-12 w-12 flex items-center justify-center rounded-2xl flex-shrink-0"
      {...props}
    />
  );
}
