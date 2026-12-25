import { Box } from "../components/ui/Box.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";

export function AdminAccountBadge(props) {
  return (
    <CenteredRow
      box="8"
      fill="whiteGlassStrong"
      shrinkNone
      rounded="full"
      {...props}
    />
  );
}

export function EditInfoDropdown(props) {
  return (
    <Dropdown
      position="relative"
      layout="row"
      align="start"
      pushEnd
      {...props}
    />
  );
}

export function AdminAccountMenu(props) {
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

export function AdminAlertDot(props) {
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

export function AdminAlertPingDot(props) {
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
