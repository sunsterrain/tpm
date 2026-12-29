import { ActionButton } from "../ActionButton.tsx";
import type { ComponentProps } from "react";

export function PrimaryDialogButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton
      variant="primaryFlat"
      className="space-x-1 border border-transparent shadow-sm focus:ring-blue-500 disabled:bg-gray-500"
      {...props}
    />
  );
}
