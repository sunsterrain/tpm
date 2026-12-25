import { Row } from "../../components/ui/Row.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function ZoomControls(props) {
  return (
    <Row noShrink rounded="full" fill="whiteGlass" padding="0.5" {...props} />
  );
}

export function ImageStage(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      grow
      position="relative"
      padding="2"
      paddingSm="6"
      overflow="hidden"
      minHeightZero
      duration="200"
      unselectable
      className="touch-none pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform ease-out group-data-[closed]:scale-95 motion-reduce:duration-0"
      {...props}
    />
  );
}

export function ImageLoadError(props) {
  return (
    <Stack
      px="6"
      textAlign="center"
      textSize="sm"
      tone="whiteSoft"
      {...props}
    />
  );
}
