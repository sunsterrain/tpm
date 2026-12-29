import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Fragment, useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { i18n } from "@lingui/core";

import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";

import { IconButton } from "../../shared/ui/IconButton.tsx";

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
      {...props}
      className={joinClassNames(
        "rounded-lg flex items-center justify-start gap-2 w-full transition-colors text-start cursor-default text-slate-900 dark:text-white",
        NAV_ITEM_STATES[state],
        props.className,
      )}
    />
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
    <div data-element-id="settings-panel" className="flex items-start justify-start gap-4">
      <nav
        data-element-id="settings-nav-list"
        className={`flex-shrink-0 ${isMobile ? "w-full" : ""} ${isMobile ? "" : "bg-white dark:bg-[--main-dark-color]"} ${isMobile ? "" : "w-[220px]"}`}
        aria-label={i18n._("Settings navigation")}
      >
        {sections.map((section, index) =>
          section.type === "group-header" ? (
            <h2
              className={`text-slate-500 dark:text-slate-400 text-xs font-semibold ps-2 ${index > 0 ? "mt-4" : ""}`}
              key={section.label}
            >
              {section.label}
            </h2>
          ) : (
            <Fragment key={section.label}>
              <SettingsNavItem
                data-element-id="settings-nav-item"
                data-element-key={section.id}
                className="my-1"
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
              </SettingsNavItem>
              {isMobile && openSections[section.label] ? (
                <div
                  data-element-id="settings-section-panel"
                  data-element-key={section.id}
                  className="w-full p-2 mb-4"
                >
                  {section.renderSection?.()}
                </div>
              ) : null}
            </Fragment>
          ),
        )}
      </nav>
      {isMobile ? null : (
        <div className="w-full min-w-0">
          {currentSection?.hideLabel ? null : (
            <h1 className="text-xl font-bold mb-2">{currentSection?.label}</h1>
          )}
          <div data-element-id="settings-section-panel" data-element-key={currentSection?.id}>
            {currentSection?.renderSection?.()}
          </div>
        </div>
      )}
    </div>
  );
}
