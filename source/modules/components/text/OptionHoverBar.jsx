import { Text } from "../ui/Text.jsx";

export function OptionHoverBar(props) {
  return (
    <Text
      underneath="hover"
      layout="row"
      rounded="xl"
      position="absolute"
      fullWidth
      edges="row"
      pe="2"
      insetTo="end"
      behind
      {...props}
    />
  );
}
