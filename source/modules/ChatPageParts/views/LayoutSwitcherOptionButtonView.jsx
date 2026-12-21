import * as React from "react";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { items3 } from "../data/items3.jsx";
export function LayoutSwitcherOptionButtonView({
  onLayoutChange,
  defaultLayout = "list",
  className,
}) {
  let [state, setState] = React.useState(defaultLayout);
  return (
    <div
      className={joinClassNames(
        className,
        "flex sm:justify-center gap-1 transition-colors w-fit",
      )}
    >
      {items3.map((item) => (
        <button
          data-element-id="layout-switcher-option-button"
          data-element-key={item.id}
          onClick={() => {
            var id;
            setState((id = item.id));
            onLayoutChange?.(id);
          }}
          className={joinClassNames(
            state === item.id
              ? "bg-slate-900/25 dark:bg-white/25 text-slate-900 dark:text-white"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
            "p-1 rounded-md aspect-square transition-colors",
          )}
          key={item.id}
        >
          <item.icon className="h-4 w-4 shrink-0" />
        </button>
      ))}
    </div>
  );
}
