import { Text } from "../../../shared/ui/Text.jsx";

export function ChatTitleText(props) {
  return (
    <Text
      tone="strong"
      scale="sm"
      truncate
      className="max-w-[200px] [unicode-bidi:plaintext]"
      {...props}
    />
  );
}
