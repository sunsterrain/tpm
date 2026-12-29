import { Text } from "../../shared/ui/Text.tsx";
import { Fragment, useEffect, useState } from "react";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import {
  NavigationCollapsedChevron,
  NavigationExpandedChevron,
  SettingsNavItem,
  SettingsNavigationHeading,
} from "./SettingsNavigationElements.tsx";

interface GetNavItemStateInput {
  isMobile: boolean;
  isOpen: boolean;
  isActive: boolean;
}

function getNavItemState({ isMobile, isOpen, isActive }: GetNavItemStateInput) {
  if (isMobile) return isOpen ? "current" : "closed";
  return isActive ? "current" : "idle";
}

export function SettingsNavigation({ sections = [] }: { sections?: any[] }) {
  const [activeSection, setActiveSection] = useState(
    sections.filter((section) => !section.type)[0],
  );
  const [isMobile, setIsMobile] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, any>>({});
  const currentSection =
    sections.find((section) => section.id === activeSection?.id) || activeSection;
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
        fullWidth={isMobile}
        fill={isMobile ? undefined : "main"}
        w={isMobile ? undefined : "220px"}
        aria-label={i18n._({
          id: "KNbXtB" /* Settings navigation */,
        })}
      >
        {sections.map((section, index) =>
          section.type === "group-header" ? (
            <SettingsNavigationHeading mt={index > 0 ? "4" : undefined} key={section.label}>
              {section.label}
            </SettingsNavigationHeading>
          ) : (
            <Fragment key={section.label}>
              <SettingsNavItem
                data-element-id="settings-nav-item"
                data-element-key={section.id}
                my="1"
                state={getNavItemState({
                  isMobile,
                  isOpen: openSections[section.label],
                  isActive: section.label === activeSection.label,
                })}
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
                aria-expanded={isMobile ? openSections[section.label] : undefined}
                aria-current={
                  isMobile || section.label !== activeSection.label ? undefined : "page"
                }
              >
                {section.icon ? <section.icon className="w-4 h-4" aria-hidden="true" /> : null}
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
          {currentSection?.hideLabel ? null : (
            <Text as="h1" scale="xl" weight="bold" mb="2">
              {currentSection?.label}
            </Text>
          )}
          <div data-element-id="settings-section-panel" data-element-key={currentSection?.id}>
            {currentSection?.renderSection?.()}
          </div>
        </Stack>
      )}
    </Row>
  );
}
