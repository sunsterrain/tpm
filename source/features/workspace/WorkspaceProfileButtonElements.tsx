import { UserProfileImage } from "../account/UserProfileImage.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { PopoverCard } from "../../shared/ui/PopoverCard.tsx";
import { PopoverTrigger } from "../../shared/ui/PopoverTrigger.tsx";
import type { PopoverCardProps } from "../../shared/ui/PopoverCard.tsx";
import type { PopoverTriggerProps } from "../../shared/ui/PopoverTrigger.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function WorkspaceProfileButtonFrame(props: PopoverTriggerProps) {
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

export function ProfileWarningBadge(props: StackProps) {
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

export function WorkspaceUserPanel(props: PopoverCardProps) {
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

export function ProfilePopoverCard(props: StackProps) {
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

type WorkspaceProfileImageProps = Omit<ComponentProps<typeof UserProfileImage>, "small"> & {
  small: boolean;
};

export function WorkspaceProfileImage({ small, ...props }: WorkspaceProfileImageProps) {
  return <UserProfileImage className={small ? "h-9 w-9 shrink-0" : ""} {...props} />;
}
