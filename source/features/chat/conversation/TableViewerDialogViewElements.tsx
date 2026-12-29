import { Box } from "../../../shared/ui/Box.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function TableViewerBackdropPanel(props: StackProps) {
  return (
    <Stack
      layout="row"
      grow
      padding="2"
      paddingSm="6"
      minHeightZero
      duration="200"
      className="pb-[calc(env(safe-area-inset-bottom)+0.5rem)] transition-transform ease-out group-data-[closed]:scale-95 motion-reduce:duration-0"
      {...props}
    />
  );
}

export function TableDocument(props: StackProps) {
  return (
    <Box
      prose="full"
      padding="4"
      rounded="lg"
      paddingSm="6"
      overflow="auto"
      fill="white"
      maxWidth="full"
      className="tm-table m-auto max-h-full dark:bg-slate-900"
      {...props}
    />
  );
}
