import "react/jsx-runtime";
import { DialogTitle } from "@headlessui/react";
import { joinClassNames } from "../ChatUtilities.jsx";
export function DialogSectionHeading({ inDialog, className, children }) {
  return inDialog ? (
    <DialogTitle
      as="h2"
      className={joinClassNames(
        "text-xl font-semibold text-slate-900 dark:text-white",
        className,
      )}
    >
      {children}
    </DialogTitle>
  ) : (
    <h4
      data-step-heading={true}
      tabIndex={-1}
      className={joinClassNames(
        "text-base font-semibold text-slate-900 outline-none dark:text-white",
        className,
      )}
    >
      {children}
    </h4>
  );
}
