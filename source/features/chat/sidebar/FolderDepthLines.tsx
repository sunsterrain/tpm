import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.ts";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.ts";

function FolderDepthLine({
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

export function FolderDepthLines({ depth = 0 }: { depth?: number }) {
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  return (
    <>
      {Array.from({
        length: depth,
      }).map((item, index) => (
        <FolderDepthLine
          alwaysDark={resolvedSidebarTheme === "always-dark"}
          style={{
            insetInlineStart: `calc(0.75rem + ${16 * index}px)`,
          }}
          key={index}
        />
      ))}
    </>
  );
}
