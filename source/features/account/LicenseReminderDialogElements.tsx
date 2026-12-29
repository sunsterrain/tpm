import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function LicenseReminderCard(props: StackProps) {
  return (
    <Box padding="4" rounded="xl" mb="4" className="border-4 border-red-500 shadow" {...props} />
  );
}

export function LicenseReminderLaterButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton
      variant="field"
      gap="space1"
      border
      className="shadow border-gray-200 dark:border-gray-700"
      {...props}
    />
  );
}
