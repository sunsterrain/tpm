import { Text } from "../Text.jsx";

export function ProviderNameColumn(props) {
  return (
    <Text
      grow
      gap="0.5"
      flex
      column
      truncate
      extraClassName="items-start"
      {...props}
    />
  );
}
