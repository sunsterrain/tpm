import { ActionButton } from "../ActionButton.tsx";
import type { ComponentProps } from "react";

export function PrimaryDialogButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton
      variant="primaryFlat"
      gap="space1"
      border
      className="border-transparent shadow-sm focus:ring-blue-500 disabled:bg-gray-500"
      {...props}
    />
  );
}
