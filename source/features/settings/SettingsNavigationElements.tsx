import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function SettingsNavigationHeading(props: ComponentProps<typeof Heading>) {
  return <Heading tone="soft" scale="xs" weight="semibold" ps="2" {...props} />;
}

const NAV_ITEM_STATES = {
  current: "bg-slate-900/15 dark:bg-white/20",
  closed: "bg-slate-900/5 dark:bg-white/5",
  idle: "hover:bg-slate-900/10 active:bg-slate-900/15 dark:hover:bg-white/10 dark:active:bg-white/20",
};

type SettingsNavItemProps = Omit<ComponentProps<typeof IconButton>, "state"> & {
  state?: "current" | "closed" | "idle";
};

/** Settings section in the menu; `state` is "current", "closed" (phone) or "idle". */
export function SettingsNavItem({ state = "idle", ...props }: SettingsNavItemProps) {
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

export function NavigationExpandedChevron(props: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon className="w-3.5 h-3.5 -ms-1 text-slate-600 dark:text-slate-400" {...props} />
  );
}

export function NavigationCollapsedChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon className="w-3.5 h-3.5 -ms-1 text-slate-600 dark:text-slate-400" {...props} />
  );
}
