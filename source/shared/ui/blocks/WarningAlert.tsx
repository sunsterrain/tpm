import { Row } from "../Row.tsx";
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
    <Row role="alert" align="start" gap="2" className={toneClasses[tone]}>
      <InlineWarningIcon />
      {children}
    </Row>
  );
}
