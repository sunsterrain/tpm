import { ActionButton } from "../ui/ActionButton.jsx";

export function PrimaryDialogButton(props) {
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
