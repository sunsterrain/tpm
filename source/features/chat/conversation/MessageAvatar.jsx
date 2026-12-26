import { DEFAULT_FAVICON_URL } from "../../../shared/constants/ApplicationConstants.ts";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { useLingui } from "@lingui/react";
import { Button } from "../../../shared/ui/Button.jsx";
import {
  UserAvatarButton,
  UserAvatarPlaceholder,
  AvatarCharacterBadge,
  CharacterAvatar,
  PluginAvatarTile,
  UserAvatarImage,
} from "./MessageAvatarElements.jsx";

export function MessageAvatar({
  message,
  fallbackCharacter,
  fallbackModel,
  fallbackAvatarURL,
  findCharacterByID,
  getModelInfo,
  userProfilePicURL,
  lookupPluginByCallParam,
  onUserProfileClick,
  onCharacterAvatarClick,
  onBotAvatarClick,
  onPluginClick,
}) {
  const { _ } = useLingui();
  if (message.role === "system") return null;
  const character = message.inlineCharacterInfo
    ? findCharacterByID?.(message.inlineCharacterInfo.id)
    : null;
  if (message.role === "user") {
    const avatarURL = character ? character.avatarURL || "" : undefined;
    return (
      <UserAvatarButton onClick={onUserProfileClick}>
        {userProfilePicURL ? (
          <UserAvatarImage
            src={userProfilePicURL}
            alt={_({
              id: "fVja9T" /* User profile */,
            })}
          />
        ) : (
          <UserAvatarPlaceholder editable={Boolean(onUserProfileClick)} />
        )}
        {avatarURL !== undefined ? (
          <AvatarCharacterBadge>
            <ResolvedImageAndCharacterAvatar
              size="small"
              character={{
                avatarURL,
              }}
            />
          </AvatarCharacterBadge>
        ) : null}
      </UserAvatarButton>
    );
  }
  if (message.role === "tool" || message.role === "function") {
    const plugin = lookupPluginByCallParam?.({
      pluginUUID: message.pluginUUID,
      function: {
        name: message.name,
      },
    });
    if (message.role === "function")
      return (
        <PluginAvatarTile>
          <PluginIcon size="extra-small" plugin={plugin} />
        </PluginAvatarTile>
      );
    if (!plugin?.hideUsageInUserConversation)
      return (
        <Button
          data-element-id="message-plugin-avatar-button"
          type="button"
          onClick={() => onPluginClick?.(plugin)}
          rounded="full"
          layout="rowCenter"
          transition="all"
          box="8"
          overflowHidden
          fill="grayDeep"
          tone="captionGray"
          group
          fixedSize
          className="active:bg-gray-200"
        >
          <PluginIcon size="extra-small" plugin={plugin} />
        </Button>
      );
  }
  const activeCharacter = character || fallbackCharacter;
  const model = message.model || fallbackModel;
  const modelInfo = getModelInfo?.(model);
  let src = fallbackAvatarURL;
  if (activeCharacter) {
    src = activeCharacter.avatarURL;
  } else if (modelInfo) {
    src = modelInfo.iconUrl;
  }
  return (
    <Button
      data-element-id="message-assistant-avatar-button"
      type="button"
      aria-label={_({
        id: "aOB_1b" /* View assistant */,
      })}
      onClick={() =>
        message.inlineCharacterInfo
          ? onCharacterAvatarClick?.(message.inlineCharacterInfo)
          : onBotAvatarClick?.(model)
      }
      box="8"
      position="relative"
      layout="plainRow"
    >
      {message.inlineCharacterInfo ? (
        <ResolvedImageAndCharacterAvatar
          size="rounded-medium"
          character={{
            avatarURL: src,
          }}
        />
      ) : src ? (
        <CharacterAvatar src={src} />
      ) : (
        <ModelAndProviderIcons
          size="rounded-medium"
          model={model}
          defaultURL={DEFAULT_FAVICON_URL}
        />
      )}
    </Button>
  );
}
