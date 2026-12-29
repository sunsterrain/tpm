import { Trans } from "@lingui/react";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

const BADGE_CLASS =
  "ring-1 ring-inset inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium";

export function EnabledBadge({ enabled }: { enabled: boolean }) {
  return enabled ? (
    <span
      className={joinClassNames(
        BADGE_CLASS,
        "bg-green-50 text-green-700 ring-green-200 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-400/30",
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
      <Trans id="On" />
    </span>
  ) : (
    <span className="text-slate-600 dark:text-slate-400 inline-flex items-center text-xs font-medium gap-1.5 rounded-lg px-2 py-1 bg-slate-900/5 ring-1 ring-inset ring-slate-200 dark:bg-white/5 dark:ring-white/10">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
      <Trans id="Off" />
    </span>
  );
}
