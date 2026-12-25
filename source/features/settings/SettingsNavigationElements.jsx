import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { IconButton } from "../../shared/ui/IconButton.jsx";

export function SettingsNavigationHeading(props) {
  return <Heading tone="soft" scale="xs" weight="semibold" ps="2" {...props} />;
}

export function SettingsNavItem(props) {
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
      {...props}
    />
  );
}

export function NavigationExpandedChevron(props) {
  return (
    <ChevronDownIcon
      className="w-3.5 h-3.5 -ms-1 text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}

export function NavigationCollapsedChevron(props) {
  return (
    <ChevronRightIcon
      className="w-3.5 h-3.5 -ms-1 text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}
