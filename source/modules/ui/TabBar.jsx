import { JoinClassNames } from "./JoinClassNames.jsx";
import "react/jsx-runtime";
export function TabBar({
  tabList,
  selectedTab,
  setSelectedTab,
  disabled,
  className,
  theme = "blue",
  inline = false,
  "data-element-id": u,
}) {
  let d = {
      blue: {
        active:
          "border-blue-600 text-blue-600 disabled:border-neutral-400 dark:border-blue-500 dark:text-blue-500",
        inactive:
          "text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-500",
      },
      slate: {
        active:
          "border-slate-900 text-slate-900 disabled:border-neutral-400 dark:border-white dark:text-white",
        inactive:
          "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white",
      },
    },
    c = d[theme] || d.blue;
  return (
    <ul
      role="tablist"
      data-element-id={u}
      className={JoinClassNames(
        inline
          ? "shrink-0"
          : "w-full border-b border-slate-200 dark:border-white/20",
        "flex gap-2 antialiased overflow-auto custom-scrollbar",
        className,
      )}
    >
      {tabList.map((e) => (
        <li className="flex justify-end" key={e.id}>
          <button
            type="button"
            data-element-id="tab-bar-tab"
            data-element-key={e.id}
            className={JoinClassNames(
              "relative py-4 px-4 flex justify-start items-center gap-1 cursor-pointer disabled:cursor-default disabled:text-neutral-400",
              selectedTab?.id === e.id
                ? JoinClassNames("border-b-2", c.active)
                : JoinClassNames("border-b-2 border-transparent", c.inactive),
            )}
            onClick={() => setSelectedTab(e)}
            disabled={disabled}
          >
            <span className="text-sm font-semibold whitespace-nowrap">
              {e.label}
            </span>
            {e.hasIndicator ? (
              "error" === e.indicatorStatus ? (
                <span
                  className={JoinClassNames(
                    "absolute top-4 end-0 bg-red-500 w-2 h-2 rounded-full",
                  )}
                >
                  <span className="absolute inset-0 bg-red-500 rounded-full animate-ping" />
                </span>
              ) : (
                <span className="absolute top-4 end-0 bg-green-500 w-2 h-2 rounded-full" />
              )
            ) : null}
          </button>
        </li>
      ))}
    </ul>
  );
}
