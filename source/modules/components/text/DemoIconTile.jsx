import { Text } from "../ui/Text.jsx";

export function DemoIconTile(props) {
  return (
    <Text
      box="5"
      block
      extraClassName="bg-slate-900/10"
      padding="0.5"
      rounded="md"
      {...props}
    />
  );
}
