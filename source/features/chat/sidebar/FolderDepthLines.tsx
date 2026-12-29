import type { ComponentProps } from "react";

import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.ts";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.ts";

function FolderDepthLine({
  alwaysDark,
  ...props
}: Omit<ComponentProps<"div">, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <div
      className={`absolute -mt-2 top-0 w-px bottom-0 ${alwaysDark ? "bg-gray-700" : "bg-slate-300 dark:bg-gray-700"}`}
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
