import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import "../SettingsPanel.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
export function SettingsNavigation({ sections = [] }) {
  let [state, setState] = React.useState(
      sections.filter((section) => !section.type)[0],
    ),
    [flag, setFlag] = React.useState(false),
    [record, setRecord] = React.useState({}),
    found = sections.find((section) => section.id === state?.id) || state;
  React.useEffect(() => {
    function handleResize() {
      setFlag(window.innerWidth < 768);
    }
    setFlag(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <Stack
      data-element-id="settings-panel"
      layout="row"
      align="start"
      justify="start"
      gap="4"
    >
      <nav
        data-element-id="settings-nav-list"
        className={joinClassNames(
          "flex-shrink-0",
          flag ? "w-full" : "w-[220px] bg-white dark:bg-[--main-dark-color]",
        )}
        aria-label={i18n._({
          id: "KNbXtB",
        })}
      >
        {sections.map((section, index) =>
          "group-header" === section.type ? (
            <h2
              className={joinClassNames(
                "ps-2 text-xs text-slate-500 dark:text-slate-400 font-semibold",
                index > 0 ? "mt-4" : "",
              )}
              key={section.label}
            >
              {section.label}
            </h2>
          ) : (
            <React.Fragment key={section.label}>
              <button
                data-element-id="settings-nav-item"
                data-element-key={section.id}
                className={joinClassNames(
                  "text-slate-900 dark:text-white w-full p-2 rounded-lg transition-colors text-start cursor-default flex items-center justify-start gap-2 my-1",
                  flag && record[section.label]
                    ? "bg-slate-900/15 dark:bg-white/20"
                    : flag
                      ? "bg-slate-900/5 dark:bg-white/5"
                      : section.label === state.label
                        ? "dark:bg-white/20 bg-slate-900/15"
                        : "dark:hover:bg-white/10 dark:active:bg-white/20 hover:bg-slate-900/10 active:bg-slate-900/15",
                )}
                onClick={() => {
                  flag
                    ? setRecord((previousRecord) => ({
                        ...previousRecord,
                        [section.label]: !previousRecord[section.label],
                      }))
                    : setState(section);
                }}
                aria-expanded={flag ? record[section.label] : void 0}
                aria-current={
                  flag || section.label !== state.label ? void 0 : "page"
                }
              >
                {section.icon ? (
                  <section.icon className="w-4 h-4" aria-hidden="true" />
                ) : null}
                <span>{section.label}</span>
                {flag ? (
                  record[section.label] ? (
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
              {flag && record[section.label] ? (
                <Stack
                  data-element-id="settings-section-panel"
                  data-element-key={section.id}
                  fullWidth
                  padding="2"
                  className="mb-4"
                >
                  {section.renderSection?.()}
                </Stack>
              ) : null}
            </React.Fragment>
          ),
        )}
      </nav>
      {flag ? null : (
        <Stack fullWidth minZero>
          {found?.hideLabel ? null : (
            <h1 className="text-xl font-bold mb-2">{found?.label}</h1>
          )}
          <div
            data-element-id="settings-section-panel"
            data-element-key={found?.id}
          >
            {found?.renderSection?.()}
          </div>
        </Stack>
      )}
    </Stack>
  );
}
