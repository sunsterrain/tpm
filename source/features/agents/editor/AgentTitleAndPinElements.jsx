import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { IconButton } from "../../../shared/ui/IconButton.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";

export function AgentAvatarFrame({ hasAvatar, ...props }) {
  return (
    <CenteredRow
      rounded="md"
      bordered
      box="10"
      className={
        hasAvatar
          ? "border-gray-200 dark:border-zinc-700"
          : "border-dashed border-gray-400 dark:border-zinc-600"
      }
      {...props}
    />
  );
}

export function AgentPinIconButton({ pinned, ...props }) {
  return (
    <IconButton
      rounded="sm"
      transition="all"
      padding="icon"
      className={joinClassNames(
        pinned
          ? "hover:bg-blue-50 dark:hover:bg-blue-700/40"
          : "hover:bg-gray-100 dark:hover:bg-gray-800/80",
      )}
      {...props}
    />
  );
}
