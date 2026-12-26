import { Text } from "../../../shared/ui/Text.jsx";

export function ButtonHoverLayer() {
  return (
    <Text
      position="absolute"
      fullWidth
      edges="all"
      transition="opacity"
      behind
      className="opacity-0 sm:hover:opacity-100 sm:hover:bg-white/20 active:bg-white/25"
    />
  );
}

export function NewChatButtonLabel(props) {
  return (
    <Text
      tone="white"
      weight="semibold"
      layout="center"
      leading="tight"
      leadingSm="normal"
      scale="sm"
      textSizeSm="base"
      className="ms-2 hidden @[250px]:inline"
      {...props}
    />
  );
}
