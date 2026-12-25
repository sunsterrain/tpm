import { ActionButton } from "../components/ui/ActionButton.jsx";
import { Box } from "../components/ui/Box.jsx";

export function ThankYouForUsingTypingMindCard(props) {
  return (
    <Box
      padding="4"
      rounded="xl"
      mb="4"
      className="border-4 border-red-500 shadow"
      {...props}
    />
  );
}

export function LicenseReminderLaterButton(props) {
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
