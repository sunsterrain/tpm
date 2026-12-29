import { Box } from "../../shared/ui/Box.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import type { DropdownProps } from "../../shared/ui/Dropdown.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function AdminAccountBadge(props: StackProps) {
  return <CenteredRow box="8" fill="whiteGlassStrong" shrinkNone rounded="full" {...props} />;
}

export function EditInfoDropdown(props: DropdownProps) {
  return <Dropdown position="relative" layout="row" align="start" pushEnd {...props} />;
}

export function AdminAccountMenu(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      rounded="full"
      transition="all"
      padding="square2"
      cursor="pointer"
      position="relative"
      hoverFill="white"
      hoverTone="white"
      className="-me-1 text-gray-100 inline-block group-hover:inline-block"
      {...props}
    />
  );
}

export function AdminAlertDot(props: StackProps) {
  return (
    <Box
      box="1.5"
      position="absolute"
      rounded="full"
      fill="orange"
      insetTo="top"
      className="end-1"
      {...props}
    />
  );
}

export function AdminAlertPingDot(props: StackProps) {
  return (
    <Box
      box="1.5"
      position="absolute"
      rounded="full"
      fill="orange"
      edge="top2"
      className="start-3"
      {...props}
    />
  );
}
