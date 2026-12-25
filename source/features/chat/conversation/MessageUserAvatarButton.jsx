import { UserFilledIcon } from "../../../shared/icons/UserFilledIcon.jsx";
import { ImageFilledIcon } from "../../../shared/icons/ImageFilledIcon.jsx";
import { DEFAULT_FAVICON_URL } from "../../../shared/constants/ApplicationConstants.js";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { useLingui } from "@lingui/react";
import classNames from "classnames";
import { Button } from "../../../shared/ui/Button.jsx";
import {
  AvatarCharacterBadge,
  CharacterAvatar,
  PluginAvatarTile,
  UserAvatarImage,
} from "./MessageUserAvatarButtonElements.jsx";

export function MessageUserAvatarButton({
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
      <button
        data-element-id="message-user-avatar-button"
        type="button"
        onClick={onUserProfileClick}
        className={classNames(
          "bg-gray-200 text-gray-500 hover:bg-gray-300 focus-visible:outline-slate-500 w-8 h-8 rounded-full flex-none flex items-center justify-center hover:text-slate-900 dark:hover:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 group active:bg-slate-900/25 overflow-hidden transition-all",
          onUserProfileClick ? "" : "pointer-events-none",
        )}
      >
        {userProfilePicURL ? (
          <UserAvatarImage
            src={userProfilePicURL}
            alt={_({
              id: "fVja9T" /* User profile */,
            })}
          />
        ) : (
          <>
            <UserFilledIcon
              className={classNames(
                "w-4 h-4 inline-block",
                onUserProfileClick ? "group-hover:hidden" : "",
              )}
            />
            <ImageFilledIcon
              className={classNames(
                "w-4 h-4 hidden",
                onUserProfileClick ? "group-hover:inline-block" : "",
              )}
            />
          </>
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
      </button>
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
  const character2 = character || fallbackCharacter;
  const model = message.model || fallbackModel;
  const modelInfo = getModelInfo?.(model);
  let src = fallbackAvatarURL;
  if (character2) {
    src = character2.avatarURL;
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
