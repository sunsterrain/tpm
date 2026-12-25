import { Text } from "../ui/Text.jsx";

export function DeleteIconSlot(props) {
  return (
    <Text
      tone="grayFaint"
      block
      padding="1.5"
      pull="1.5"
      className="hover:text-red-500 dark:hover:text-red-500"
      {...props}
    />
  );
}
