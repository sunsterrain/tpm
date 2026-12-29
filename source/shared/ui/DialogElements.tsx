import { Box } from "./Box.tsx";
import { DialogTitleText } from "./DialogTitleText.tsx";
import { Stack } from "./Stack.tsx";
import type { DialogTitleTextProps } from "./DialogTitleText.tsx";
import type { StackProps } from "./Stack.tsx";

export function DialogCenteringFrame(props: StackProps) {
  return (
    <Stack
      edges="topStart"
      layout="row"
      align="center"
      justify="center"
      fullWidth
      position="absolute"
      textAlign="center"
      fill="grayMist"
      className="modal-handle h-6 cursor-move dark:bg-zinc-700"
      {...props}
    />
  );
}

export function PopUpModalTitleDialog(props: DialogTitleTextProps) {
  return (
    <DialogTitleText
      tone="grayStrong"
      scale="lg"
      weight="medium"
      layout="center"
      leading="6"
      {...props}
    />
  );
}

export function DialogBodyText(props: StackProps) {
  return (
    <Box textSize="sm" textAlign="start" className="text-gray-800 dark:text-white" {...props} />
  );
}

export function TransitionChildSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      justify="center"
      textAlign="center"
      pb="20"
      px="4"
      paddingSm="0"
      minScreen
      {...props}
    />
  );
}
