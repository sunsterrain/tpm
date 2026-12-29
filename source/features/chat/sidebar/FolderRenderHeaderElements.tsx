import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function FolderDropLineTop(props: StackProps) {
  return (
    <Box position="absolute" clickThrough insetTo="top" className="inset-x-0 h-1/4" {...props} />
  );
}

export function FolderDropLineBottom(props: StackProps) {
  return (
    <Box position="absolute" clickThrough insetTo="bottom" className="inset-x-0 h-1/4" {...props} />
  );
}

export function FolderDropLineInside(props: StackProps) {
  return (
    <Box position="absolute" clickThrough insetTo="bottom" className="inset-x-0 h-3" {...props} />
  );
}
