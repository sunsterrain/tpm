import { UserFilledIcon } from "../icons/UserFilledIcon.jsx";
import { ImageIcon } from "../ChatPage.jsx";
import { DEFAULT_FAVICON_URL } from "../state/ApplicationConstants.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { SrcView } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { useLingui } from "@lingui/react";
import classNames from "classnames";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
          <img
            className="w-8 h-8 user-avatar object-cover error-fallback-gray"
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
            <ImageIcon
              className={classNames(
                "w-4 h-4 hidden",
                onUserProfileClick ? "group-hover:inline-block" : "",
              )}
            />
          </>
        )}
        {avatarURL !== undefined ? (
          <CenteredRow
            position="absolute"
            box="5"
            className="-bottom-1 -end-1"
            rounded="full"
            overflow="hidden"
          >
            <ResolvedImageAndCharacterAvatar
              size="small"
              character={{
                avatarURL,
              }}
            />
          </CenteredRow>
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
        >
          <PluginIcon size="extra-small" plugin={plugin} />
        </Stack>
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
        <SrcView
          src={src}
          className="w-8 h-8 rounded-full flex-none object-cover error-fallback-gray"
        />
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
