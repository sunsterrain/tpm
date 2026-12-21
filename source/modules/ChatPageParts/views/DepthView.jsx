import { SidebarThemeHook } from "../../state/SidebarThemeHook.jsx";
import { FOLLOW_APP_THEME } from "../../state/ApplicationConstants.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { joinClassNames } from "../../ChatUtilities.jsx";
export function DepthView({ depth = 0 }) {
  let [value] = SidebarThemeHook(FOLLOW_APP_THEME);
  return (
    <ReactJsxRuntime.Fragment>
      {Array.from({
        length: depth,
      }).map((item, index) => (
        <div
          className={joinClassNames(
            "always-dark" === value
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
    </ReactJsxRuntime.Fragment>
  );
}
