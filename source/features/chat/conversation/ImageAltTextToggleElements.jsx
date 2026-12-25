import { Anchor } from "../../../shared/ui/Anchor.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function ImageAltText(props) {
  return (
    <Text
      tone="white"
      scale="sm"
      block
      padding="4"
      position="absolute"
      layer="10"
      edges="all"
      scroll="auto"
      className="bg-black/90"
      {...props}
    />
  );
}

export function ImageAltTextToggleFrame(props) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      transition="colors"
      scale="xs"
      padding="mini"
      position="absolute"
      tone="white"
      layer="20"
      edge="start2"
      className="bg-gray-500/50 bottom-2 hover:bg-gray-500 active:bg-gray-600"
      {...props}
    />
  );
}

export function ImageOpenLink(props) {
  return (
    <Anchor
      layout="row"
      tone="captionGray"
      scale="xs"
      weight="medium"
      gap="1"
      rounded="md"
      my="4"
      px="4"
      transition="colors"
      align="center"
      justify="center"
      cursor="pointer"
      className="py-8 bg-black/5 flex-wrap hover:bg-black/10 active:bg-black/20"
      {...props}
    />
  );
}
