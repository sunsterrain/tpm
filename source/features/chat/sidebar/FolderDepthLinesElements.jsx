import { Box } from "../../../shared/ui/Box.jsx";

export function FolderDepthLine({ alwaysDark, ...props }) {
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
