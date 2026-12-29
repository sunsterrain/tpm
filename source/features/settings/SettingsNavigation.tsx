import { Text } from "../../shared/ui/Text.tsx";
import { Fragment, useEffect, useState } from "react";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import type { ComponentProps, ReactNode } from "react";

function SettingsNavigationHeading(props: ComponentProps<typeof Heading>) {
  return <Heading tone="soft" scale="xs" weight="semibold" ps="2" {...props} />;
}

const NAV_ITEM_STATES = {
  current: "bg-slate-900/15 dark:bg-white/20",
  closed: "bg-slate-900/5 dark:bg-white/5",
  idle: "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/20",
};

/** One entry of the settings menu: a page, or the heading above a group of pages. */
interface SettingsSection {
  /** Headings have none. */
  id?: string;
  label: string;
  hideLabel?: boolean;
  type?: string;
  icon?: any;
  renderSection?: () => ReactNode;
}

type SettingsNavItemProps = Omit<ComponentProps<typeof IconButton>, "state"> & {
  state?: "current" | "closed" | "idle";
};

/** Settings section in the menu; `state` is "current", "closed" (phone) or "idle". */
function SettingsNavItem({ state = "idle", ...props }: SettingsNavItemProps) {
  return (
    <IconButton
      rounded="lg"
      layout="rowStart"
      gap="2"
      fullWidth
      transition="colors"
      align="start"
      cursor="default"
      tone="strong"
      className={NAV_ITEM_STATES[state]}
      {...props}
    />
  );
}

function NavigationExpandedChevron(props: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon className="w-3.5 h-3.5 -ms-1 text-slate-600 dark:text-slate-400" {...props} />
  );
}

function NavigationCollapsedChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon className="w-3.5 h-3.5 -ms-1 text-slate-600 dark:text-slate-400" {...props} />
  );
}

interface GetNavItemStateInput {
  isMobile: boolean;
  isOpen: boolean;
  isActive: boolean;
}

function getNavItemState({ isMobile, isOpen, isActive }: GetNavItemStateInput) {
  if (isMobile) return isOpen ? "current" : "closed";
  return isActive ? "current" : "idle";
}

export function SettingsNavigation({ sections = [] }: { sections?: SettingsSection[] }) {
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
