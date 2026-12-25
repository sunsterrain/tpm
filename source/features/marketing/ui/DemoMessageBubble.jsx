import { Text } from "../../../shared/ui/Text.jsx";

export function DemoMessageBubble(props) {
  return (
    <Text
      padding="3"
      fullWidth
      flex
      alignItems="start"
      gap="2"
      grow
      extraClassName="flex-grow h-full bg-slate-900/5 rounded-xl"
      {...props}
    />
  );
}
