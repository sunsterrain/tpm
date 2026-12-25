import { Text } from "../ui/Text.jsx";

export function DeleteConfirmText(props) {
  return (
    <Text
      padding="1.5"
      pull="1.5"
      scale="sm"
      weight="medium"
      block
      extraClassName="leading-4"
      {...props}
    />
  );
}
