import { FolderDepthLine } from "./FolderDepthLinesElements.tsx";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.ts";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.ts";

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
