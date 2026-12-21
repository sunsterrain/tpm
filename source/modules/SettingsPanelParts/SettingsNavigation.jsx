import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import "../SettingsPanel.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
export function SettingsNavigation({ sections = [] }) {
  let [s, l] = React.useState(sections.filter((e) => !e.type)[0]),
    [i, n] = React.useState(false),
    [d, o] = React.useState({}),
    c = sections.find((e) => e.id === s?.id) || s;
  React.useEffect(() => {
    function e() {
      n(window.innerWidth < 768);
    }
    n(window.innerWidth < 768);
    window.addEventListener("resize", e);
    return () => window.removeEventListener("resize", e);
  }, []);
  return (
    <div
      data-element-id="settings-panel"
      className="flex items-start justify-start gap-4"
    >
      <nav
        data-element-id="settings-nav-list"
        className={joinClassNames(
          "flex-shrink-0",
          i ? "w-full" : "w-[220px] bg-white dark:bg-[--main-dark-color]",
        )}
        aria-label={i18n._({
          id: "KNbXtB",
        })}
      >
        {sections.map((e, a) =>
          "group-header" === e.type ? (
            <h2
              className={joinClassNames(
                "ps-2 text-xs text-slate-500 dark:text-slate-400 font-semibold",
                a > 0 ? "mt-4" : "",
              )}
              key={e.label}
            >
              {e.label}
            </h2>
          ) : (
            <React.Fragment key={e.label}>
              <button
                data-element-id="settings-nav-item"
                data-element-key={e.id}
                className={joinClassNames(
                  "text-slate-900 dark:text-white w-full p-2 rounded-lg transition-colors text-start cursor-default flex items-center justify-start gap-2 my-1",
                  i && d[e.label]
                    ? "bg-slate-900/15 dark:bg-white/20"
                    : i
                      ? "bg-slate-900/5 dark:bg-white/5"
                      : e.label === s.label
                        ? "dark:bg-white/20 bg-slate-900/15"
                        : "dark:hover:bg-white/10 dark:active:bg-white/20 hover:bg-slate-900/10 active:bg-slate-900/15",
                )}
                onClick={() => {
                  i
                    ? o((t) => ({
                        ...t,
                        [e.label]: !t[e.label],
                      }))
                    : l(e);
                }}
                aria-expanded={i ? d[e.label] : void 0}
                aria-current={i || e.label !== s.label ? void 0 : "page"}
              >
                {e.icon ? (
                  <e.icon className="w-4 h-4" aria-hidden="true" />
                ) : null}
                <span>{e.label}</span>
                {i ? (
                  d[e.label] ? (
                    <ChevronDownIcon
                      className="w-3.5 h-3.5 -ms-1 text-slate-600 dark:text-slate-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronRightIcon
                      className="w-3.5 h-3.5 -ms-1 text-slate-600 dark:text-slate-400"
                      aria-hidden="true"
                    />
                  )
                ) : null}
              </button>
              {i && d[e.label] ? (
                <div
                  data-element-id="settings-section-panel"
                  data-element-key={e.id}
                  className="w-full p-2 mb-4"
                >
                  {e.renderSection?.()}
                </div>
              ) : null}
            </React.Fragment>
          ),
        )}
      </nav>
      {i ? null : (
        <div className="w-full min-w-0">
          {c?.hideLabel ? null : (
            <h1 className="text-xl font-bold mb-2">{c?.label}</h1>
          )}
          <div
            data-element-id="settings-section-panel"
            data-element-key={c?.id}
          >
            {c?.renderSection?.()}
          </div>
        </div>
      )}
    </div>
  );
}
