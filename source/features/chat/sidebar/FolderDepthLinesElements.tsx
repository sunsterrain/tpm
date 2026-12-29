import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function FolderDepthLine({
  alwaysDark,
  ...props
}: Omit<StackProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Box
      position="absolute"
      mt="-2"
      insetTo="top"
      w="px"
      bottom="0"
      className={alwaysDark ? "bg-gray-700" : "bg-slate-300 dark:bg-gray-700"}
      {...props}
    />
  );
}
