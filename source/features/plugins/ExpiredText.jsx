import { Text } from "../../shared/ui/Text.jsx";

export function ExpiredText(props) {
  return (
    <Text
      ms="2"
      layout="inlineFlex"
      extraClassName="items-center"
      gap="1"
      {...props}
    />
  );
}
