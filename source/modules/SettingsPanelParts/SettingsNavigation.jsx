import { Fragment, useEffect, useState } from "react";
import "../SettingsPanel.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";

import {
  NavigationCollapsedChevron,
  NavigationExpandedChevron,
  SettingsNavItem,
  SettingsNavigationHeading,
} from "./SettingsNavigationElements.jsx";
export function SettingsNavigation({ sections = [] }) {
  const [activeSection, setActiveSection] = useState(
    sections.filter((section) => !section.type)[0],
  );
  const [isMobile, setIsMobile] = useState(false);
  const [openSections, setOpenSections] = useState({});
  const found =
    sections.find((section) => section.id === activeSection?.id) ||
    activeSection;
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
            <SettingsNavigationHeading
              mt={index > 0 ? "4" : undefined}
              key={section.label}
            >
              {section.label}
            </SettingsNavigationHeading>
          ) : (
            <Fragment key={section.label}>
              <SettingsNavItem
                data-element-id="settings-nav-item"
                data-element-key={section.id}
                className={joinClassNames(
                  "my-1",
                  isMobile && openSections[section.label]
                    ? "bg-slate-900/15 dark:bg-white/20"
                    : isMobile
                      ? "bg-slate-900/5 dark:bg-white/5"
                      : section.label === activeSection.label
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
                    setActiveSection(section);
                  }
                }}
                aria-expanded={
                  isMobile ? openSections[section.label] : undefined
                }
                aria-current={
                  isMobile || section.label !== activeSection.label
                    ? undefined
                    : "page"
                }
              >
                {section.icon ? (
                  <section.icon className="w-4 h-4" aria-hidden="true" />
                ) : null}
                <span>{section.label}</span>
                {isMobile ? (
                  openSections[section.label] ? (
                    <NavigationExpandedChevron aria-hidden="true" />
                  ) : (
                    <NavigationCollapsedChevron aria-hidden="true" />
                  )
                ) : null}
              </SettingsNavItem>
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
