import { UserProfileImage } from "../account/UserProfileImage.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { PopoverCard } from "../../shared/ui/PopoverCard.jsx";
import { PopoverTrigger } from "../../shared/ui/PopoverTrigger.jsx";

export function WorkspaceProfileButtonFrame(props) {
  return (
    <PopoverTrigger
      layout="inlineCenter"
      rounded="xl"
      gap="1.5"
      transition="colors"
      padding="icon"
      box="square"
      cursor="default"
      noShrink
      noOutline
      {...props}
    />
  );
}

export function ProfileWarningBadge(props) {
  return (
    <CenteredRow
      gap="1"
      position="absolute"
      rounded="sm"
      textSize="xs"
      weight="semibold"
      px="0.5"
      py="0.5"
      truncate
      cursor="default"
      tone="white"
      edges="end"
      transition="colors"
      className="bg-red-700 hover:bg-red-600 top-1 md:top-0"
      {...props}
    />
  );
}

export function WorkspaceUserPanel(props) {
  return (
    <PopoverCard
      transition
      fade
      placement="floating"
      layer="70"
      layout="row"
      className="[--anchor-gap:24px] md:[--anchor-gap:10px] px-2 data-[closed]:translate-y-1 data-[enter]:duration-200 data-[leave]:duration-150"
      {...props}
    />
  );
}

export function ProfilePopoverCard(props) {
  return (
    <Box
      rounded="xl"
      textSize="sm"
      weight="semibold"
      bordered
      shadow="lg"
      leading="6"
      className="w-screen border-white/20 md:w-[360px] shrink text-gray-900 ring-1 ring-gray-900/5"
      {...props}
    />
  );
}

export function WorkspaceProfileImage({ small, ...props }) {
  return <UserProfileImage className={small ? "h-9 w-9 shrink-0" : ""} {...props} />;
}
