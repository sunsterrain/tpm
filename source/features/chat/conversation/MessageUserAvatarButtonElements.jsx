import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { ResolvedImage } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function UserAvatarImage(props) {
  return (
    <img
      className="w-8 h-8 user-avatar object-cover error-fallback-gray"
      {...props}
    />
  );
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
