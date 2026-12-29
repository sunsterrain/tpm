import { InlineWarningIcon } from "../icons/InlineWarningIcon.tsx";
import { ERROR_NOTICE_CLASS, WARNING_NOTICE_CLASS } from "../AccountFormStyles.ts";
import type { ReactNode } from "react";

const toneClasses = { warning: WARNING_NOTICE_CLASS, error: ERROR_NOTICE_CLASS };

/** Notice with a warning sign, amber for a warning and red for an error. */
export function WarningAlert({
  tone = "warning",
  children,
}: {
  tone?: "error" | "warning";
  children: ReactNode;
}) {
  return (
    <div role="alert" className={`flex items-start gap-2 ${toneClasses[tone] ?? ""}`}>
      <InlineWarningIcon />
      {children}
    </div>
  );
}
