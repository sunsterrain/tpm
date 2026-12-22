import { useResolvedSidebarTheme } from "../../state/SidebarThemeHook.jsx";
import { FOLLOW_APP_THEME } from "../../state/ApplicationConstants.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
export function FolderDepthLines({ depth = 0 }) {
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  return (
    <>
      {Array.from({
        length: depth,
      }).map((item, index) => (
        <div
          className={joinClassNames(
            resolvedSidebarTheme === "always-dark"
              ? "bg-gray-700"
              : "bg-slate-300 dark:bg-gray-700",
            "absolute top-0 bottom-0 w-px -mt-2",
          )}
          style={{
            insetInlineStart: `calc(0.75rem + ${16 * index}px)`,
          }}
          key={index}
        />
      ))}
    </>
  );
}
