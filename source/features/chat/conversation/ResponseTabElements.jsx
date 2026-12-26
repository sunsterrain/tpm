import { Text } from "../../../shared/ui/Text.jsx";

export function ResponseTabIcon({ primary, ...props }) {
  return (
    <Text
      position="relative"
      className={primary ? "outline outline-2 outline-green-500 rounded-full outline-offset-2" : ""}
      {...props}
    />
  );
}
