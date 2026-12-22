import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import "../SettingsPanel.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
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
      <Stack
        as="nav"
        data-element-id="settings-nav-list"
        shrinkNone
        className={joinClassNames(
          flag ? "w-full" : "w-[220px] bg-white dark:bg-[--main-dark-color]",
        )}
        aria-label={i18n._({
          id: "KNbXtB",
        })}
      >
        {sections.map((section, index) =>
          section.type === "group-header" ? (
            <Text
              as="h2"
              tone="soft"
              scale="xs"
              weight="semibold"
              className={joinClassNames("ps-2", index > 0 ? "mt-4" : "")}
              key={section.label}
            >
              {section.label}
            </Text>
          ) : (
            <React.Fragment key={section.label}>
              <Button
                data-element-id="settings-nav-item"
                data-element-key={section.id}
                rounded="lg"
                layout="rowStart"
                gap="2"
                fullWidth
                transition="colors"
                padding="iconMd"
                align="start"
                cursor="default"
                className={joinClassNames(
                  "text-slate-900 dark:text-white my-1",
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
                aria-expanded={flag ? record[section.label] : undefined}
                aria-current={
                  flag || section.label !== state.label ? undefined : "page"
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
              </Button>
              {flag && record[section.label] ? (
                <Stack
                  data-element-id="settings-section-panel"
                  data-element-key={section.id}
                  fullWidth
                  padding="2"
                  mb="4"
                >
                  {section.renderSection?.()}
                </Stack>
              ) : null}
            </React.Fragment>
          ),
        )}
      </Stack>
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
