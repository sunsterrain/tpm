import { UserFilledIcon } from "../../../shared/icons/UserFilledIcon.tsx";
import { ImageFilledIcon } from "../../../shared/icons/ImageFilledIcon.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { ResolvedImage } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps, MouseEventHandler, ReactNode } from "react";

export function UserAvatarImage(props: ComponentProps<"img">) {
  return <img className="w-8 h-8 user-avatar object-cover error-fallback-gray" {...props} />;
}

export function AvatarCharacterBadge(props: StackProps) {
  return (
    <CenteredRow
      position="absolute"
      box="5"
      className="-bottom-1 -end-1"
      rounded="full"
      overflow="hidden"
      {...props}
    />
  );
}

export function PluginAvatarTile(props: StackProps) {
  return (
    <Stack
      fill="grayDeep"
      box="8"
      layout="row"
      align="center"
      justify="center"
      rounded="full"
      overflow="hidden"
      group
      tone="captionGray"
      transition="all"
      fixedSize
      className="active:bg-gray-200"
      {...props}
    />
  );
}

type CharacterAvatarProps = Omit<
  WithDefaults<ComponentProps<typeof ResolvedImage>, "className">,
  "src"
> & {
  src?: any;
};

export function CharacterAvatar(props: CharacterAvatarProps) {
  return (
    <ResolvedImage
      className="w-8 h-8 rounded-full flex-none object-cover error-fallback-gray"
      {...props}
    />
  );
}

interface UserAvatarButtonProps {
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

/** The user's round picture. It can only be clicked when there is something to open. */
export function UserAvatarButton({ onClick, children }: UserAvatarButtonProps) {
  return (
    <button
      data-element-id="message-user-avatar-button"
      type="button"
      onClick={onClick}
      className={joinClassNames(
        "bg-gray-200 text-gray-500 hover:bg-gray-300 focus-visible:outline-slate-500 w-8 h-8 rounded-full flex-none flex items-center justify-center hover:text-slate-900 dark:hover:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 group active:bg-slate-900/25 overflow-hidden transition-all",
        !onClick && "pointer-events-none",
      )}
    >
      {children}
    </button>
  );
}

/** Stands in for a missing picture. An editable one turns into an image sign under the pointer. */
export function UserAvatarPlaceholder({ editable }: { editable: boolean }) {
  return (
    <>
      <UserFilledIcon
        className={joinClassNames("w-4 h-4 inline-block", editable && "group-hover:hidden")}
      />
      <ImageFilledIcon
        className={joinClassNames("w-4 h-4 hidden", editable && "group-hover:inline-block")}
      />
    </>
  );
}
