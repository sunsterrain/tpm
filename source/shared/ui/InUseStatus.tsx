import { Trans } from "@lingui/react";
import { StatusDot } from "./StatusDot.tsx";
import { joinClassNames } from "../utils/joinClassNames.ts";

/** Whether the item being edited is saved and in use, or still a draft. */
export function InUseStatus({ isInUse, className }: { isInUse: boolean; className?: string }) {
  return (
    <span
      className={joinClassNames(
        "flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400",
        className,
      )}
    >
      <StatusDot tone={isInUse ? "success" : "idle"} />
      {isInUse ? <Trans id="In-use" /> : <Trans id="Draft" />}
    </span>
  );
}
