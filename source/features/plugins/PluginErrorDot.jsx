import { Text } from "../../shared/ui/Text.jsx";

export function PluginErrorDot(props) {
  return (
    <Text
      box="2"
      rounded="full"
      fill="redStrong"
      className="dark:bg-red-500"
      {...props}
    />
  );
}
