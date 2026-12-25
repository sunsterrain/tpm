import { Text } from "../components/ui/Text.jsx";

export function OauthDebugLogsNote(props) {
  return (
    <Text
      block
      mt="1"
      scale="sm"
      className="text-amber-700 dark:text-amber-400"
      {...props}
    />
  );
}
