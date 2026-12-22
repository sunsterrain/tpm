import "react/jsx-runtime";
import { DialogTitle } from "@headlessui/react";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Text } from "../components/ui/Text.jsx";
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
    <Text
      as="h4"
      data-step-heading={true}
      tabIndex={-1}
      tone="strong"
      scale="base"
      weight="semibold"
      className={joinClassNames("outline-none", className)}
    >
      {children}
    </Text>
  );
}
