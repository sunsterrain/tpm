import { ActionButton } from "../ActionButton.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function PrimaryDialogButton({ className, ...props }: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton
      variant="primaryFlat"
      className={joinClassNames(
        "space-x-1 border border-transparent shadow-sm focus:ring-blue-500 disabled:bg-gray-500",
        className,
      )}
      {...props}
    />
  );
}
