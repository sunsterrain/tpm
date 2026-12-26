import { UserFilledIcon } from "../../../shared/icons/UserFilledIcon.jsx";
import { ImageFilledIcon } from "../../../shared/icons/ImageFilledIcon.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { ResolvedImage } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function UserAvatarImage(props) {
  return <img className="w-8 h-8 user-avatar object-cover error-fallback-gray" {...props} />;
}

export function AvatarCharacterBadge(props) {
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

export function PluginAvatarTile(props) {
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

export function CharacterAvatar(props) {
  return (
    <ResolvedImage
      className="w-8 h-8 rounded-full flex-none object-cover error-fallback-gray"
      {...props}
    />
  );
}

/** The user's round picture. It can only be clicked when there is something to open. */
export function UserAvatarButton({ onClick, children }) {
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
export function UserAvatarPlaceholder({ editable }) {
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
