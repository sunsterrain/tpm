import { Text } from "../ui/Text.jsx";

export function ExampleQuote(props) {
  return (
    <Text
      mt="2"
      ps="3"
      sideLine="startThick"
      flex
      extraClassName="flex-col"
      italic
      {...props}
    />
  );
}
