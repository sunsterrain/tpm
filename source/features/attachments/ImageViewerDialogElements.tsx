import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ZoomControls(props: ComponentProps<typeof Row>) {
  return <Row noShrink rounded="full" fill="whiteGlass" padding="0.5" {...props} />;
}

export function ImageStage(props: StackProps) {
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

export function ImageLoadError(props: StackProps) {
  return <Stack px="6" textAlign="center" textSize="sm" tone="whiteSoft" {...props} />;
}
