import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function UnknownAttachmentSection(props: StackProps) {
  return (
    <Stack
      line="slate"
      layout="row"
      align="center"
      justify="center"
      gap="2"
      position="relative"
      padding="2"
      bordered
      fullHeight
      fitWidth
      fill="white"
      className="group/attachment dark:bg-slate-950/90 border-1 rounded-[8px]"
      {...props}
    />
  );
}

export function AttachmentLoadError(props: StackProps) {
  return (
    <Stack
      tone="body"
      fill="slate"
      layout="row"
      align="center"
      justify="center"
      rounded="base"
      shrinkNone
      squareAspect
      className="h-[44px]"
      {...props}
    />
  );
}

export function UnknownAttachmentCard(props: StackProps) {
  return <Box tone="strong" textSize="sm" weight="medium" truncate leading="5" {...props} />;
}
