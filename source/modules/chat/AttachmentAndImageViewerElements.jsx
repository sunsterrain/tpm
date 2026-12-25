import { Box } from "../components/ui/Box.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function UploadProgressFrame(props) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      {...props}
    />
  );
}

export function UploadProgressStroke(props) {
  return (
    <rect
      className="stroke-blue-500 transition-[stroke-dashoffset] duration-200 ease-out motion-reduce:transition-none dark:stroke-blue-400"
      {...props}
    />
  );
}

export function AttachmentAndImageViewerAttachmentItem(props) {
  return (
    <Stack
      layout="row"
      align="center"
      position="relative"
      maxWidth="full"
      isolate
      className="group/attachment h-[60px]"
      {...props}
    />
  );
}

export function AttachmentImageFrame(props) {
  return (
    <Box
      line="slate"
      overflow="hidden"
      bordered
      fullHeight
      className="rounded-[8px]"
      {...props}
    />
  );
}

export function AttachmentImageLoading(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      position="absolute"
      tone="white"
      layer="10"
      edges="all"
      className="rounded-[8px] bg-slate-900/50"
      {...props}
    />
  );
}

export function AttachmentImageWarning(props) {
  return (
    <Text
      fill="page"
      edges="bottomEnd"
      rounded="full"
      padding="0.5"
      position="absolute"
      layer="20"
      className="text-amber-500"
      {...props}
    />
  );
}
