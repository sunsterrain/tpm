import { Trans } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.tsx";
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
      <Text box="1.5" rounded="full" fill="greenStrong" />
      <Trans id="Z5HWHd" /* On */ />
    </span>
  ) : (
    <Text
      tone="body"
      layout="inlineRow"
      scale="xs"
      weight="medium"
      gap="1.5"
      rounded="lg"
      px="2"
      py="1"
      fill="inkFaint"
      ring="1"
      className="ring-inset ring-slate-200 dark:bg-white/5 dark:ring-white/10"
    >
      <Text box="1.5" rounded="full" className="bg-slate-400" />
      <Trans id="az8lvo" /* Off */ />
    </Text>
  );
}
