import { Text } from "../../../shared/ui/Text.jsx";

export function ResponsePickerIcon({ primary, ...props }) {
  return (
    <Text
      position="relative"
      ms="-2"
      className={
        primary
          ? "outline outline-1 outline-green-500 rounded-full border border-white dark:border-gray-600"
          : ""
      }
      {...props}
    />
  );
}
