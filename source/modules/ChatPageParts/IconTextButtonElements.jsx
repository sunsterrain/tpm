import { Text } from "../components/ui/Text.jsx";

export function ButtonHoverLayer(props) {
  return (
    <Text
      position="absolute"
      fullWidth
      edges="all"
      transition="opacity"
      behind
      {...props}
    />
  );
}

export function IconTextButtonLabel(props) {
  return (
    <Text
      tone="white"
      weight="semibold"
      layout="center"
      leading="tight"
      {...props}
    />
  );
}
