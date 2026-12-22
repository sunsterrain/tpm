import { DialogTitle } from "@headlessui/react";
import { joinClassNames } from "./joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Heading } from "../components/ui/Heading.jsx";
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
    <Heading
      level={4}
      data-step-heading={true}
      tabIndex={-1}
      tone="strong"
      scale="base"
      weight="semibold"
      className={joinClassNames("outline-none", className)}
    >
      {children}
    </Heading>
  );
}
