import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { DialogTitle } from "@headlessui/react";
import type { ReactNode } from "react";

interface DialogSectionHeadingProps {
  inDialog?: boolean;
  className?: string;
  children: ReactNode;
}

export function DialogSectionHeading({ inDialog, className, children }: DialogSectionHeadingProps) {
  return inDialog ? (
    <DialogTitle
      className={joinClassNames("text-slate-900 dark:text-white text-xl font-semibold", className)}
      as="h2"
    >
      {children}
    </DialogTitle>
  ) : (
    <h4
      className={`text-slate-900 dark:text-white text-base font-semibold outline-none ${className ?? ""}`}
      data-step-heading={true}
      tabIndex={-1}
    >
      {children}
    </h4>
  );
}
