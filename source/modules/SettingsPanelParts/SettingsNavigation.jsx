import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { Fragment, useEffect, useState } from "react";
import "../SettingsPanel.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
export function SettingsNavigation({ sections = [] }) {
  const [state, setState] = useState(
    sections.filter((section) => !section.type)[0],
  );
  const [isMobile, setIsMobile] = useState(false);
  const [openSections, setOpenSections] = useState({});
  const found = sections.find((section) => section.id === state?.id) || state;
  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
    }
    setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <Row data-element-id="settings-panel" align="start" justify="start" gap="4">
      <Stack
        as="nav"
        data-element-id="settings-nav-list"
        shrinkNone
        className={joinClassNames(
          isMobile
            ? "w-full"
            : "w-[220px] bg-white dark:bg-[--main-dark-color]",
        )}
        aria-label={i18n._({
          id: "KNbXtB" /* Settings navigation */,
        })}
      >
        {sections.map((section, index) =>
          section.type === "group-header" ? (
            <Heading
              tone="soft"
              scale="xs"
              weight="semibold"
              className={joinClassNames("ps-2", index > 0 ? "mt-4" : "")}
              key={section.label}
            >
              {section.label}
            </Heading>
          ) : (
            <Fragment key={section.label}>
              <IconButton
                data-element-id="settings-nav-item"
                data-element-key={section.id}
                rounded="lg"
                layout="rowStart"
                gap="2"
                fullWidth
                transition="colors"
                align="start"
                cursor="default"
                className={joinClassNames(
                  "text-slate-900 dark:text-white my-1",
                  isMobile && openSections[section.label]
                    ? "bg-slate-900/15 dark:bg-white/20"
                    : isMobile
                      ? "bg-slate-900/5 dark:bg-white/5"
                      : section.label === state.label
                        ? "dark:bg-white/20 bg-slate-900/15"
                        : "dark:hover:bg-white/10 dark:active:bg-white/20 hover:bg-slate-900/10 active:bg-slate-900/15",
                )}
                onClick={() => {
                  if (isMobile) {
                    setOpenSections((previousRecord) => ({
                      ...previousRecord,
                      [section.label]: !previousRecord[section.label],
                    }));
                  } else {
                    setState(section);
                  }
                }}
                aria-expanded={
                  isMobile ? openSections[section.label] : undefined
                }
                aria-current={
                  isMobile || section.label !== state.label ? undefined : "page"
                }
              >
                {section.icon ? (
                  <section.icon className="w-4 h-4" aria-hidden="true" />
                ) : null}
                <span>{section.label}</span>
                {isMobile ? (
                  openSections[section.label] ? (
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
              </IconButton>
              {isMobile && openSections[section.label] ? (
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
            </Fragment>
          ),
        )}
      </Stack>
      {isMobile ? null : (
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
    </Row>
  );
}
