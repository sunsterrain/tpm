import { UserFilledIcon } from "../icons/UserFilledIcon.jsx";
import { ImageIcon } from "../ChatPage.jsx";
import { DEFAULT_FAVICON_URL } from "../state/ApplicationConstants.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { SrcView } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { useLingui } from "@lingui/react";
import * as Classnames from "classnames";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function MessageUserAvatarButtonView({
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
  let { _: _ } = useLingui();
  if (message.role === "system") return null;
  let value = message.inlineCharacterInfo
    ? findCharacterByID?.(message.inlineCharacterInfo.id)
    : null;
  if (message.role === "user") {
    let avatarURL = value ? value.avatarURL || "" : undefined;
    return (
      <button
        data-element-id="message-user-avatar-button"
        type="button"
        onClick={onUserProfileClick}
        className={(0, Classnames.default)(
          "bg-gray-200 text-gray-500 hover:bg-gray-300 focus-visible:outline-slate-500 w-8 h-8 rounded-full flex-none flex items-center justify-center hover:text-slate-900 dark:hover:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 group active:bg-slate-900/25 overflow-hidden transition-all",
          onUserProfileClick ? "" : "pointer-events-none",
        )}
      >
        {userProfilePicURL ? (
          <img
            className="w-8 h-8 user-avatar object-cover error-fallback-gray"
            src={userProfilePicURL}
            alt={_({
              id: "fVja9T",
            })}
          />
        ) : (
          <ReactJsxRuntime.Fragment>
            <UserFilledIcon
              className={(0, Classnames.default)(
                "w-4 h-4 inline-block",
                onUserProfileClick ? "group-hover:hidden" : "",
              )}
            />
            <ImageIcon
              className={(0, Classnames.default)(
                "w-4 h-4 hidden",
                onUserProfileClick ? "group-hover:inline-block" : "",
              )}
            />
          </ReactJsxRuntime.Fragment>
        )}
        {avatarURL !== undefined ? (
          <Stack
            position="absolute"
            className="-bottom-1 -end-1 w-5 h-5"
            rounded="full"
            layout="row"
            align="center"
            justify="center"
            overflow="hidden"
          >
            <ResolvedImageAndCharacterAvatar
              size="small"
              character={{
                avatarURL: avatarURL,
              }}
            />
          </Stack>
        ) : null}
      </button>
    );
  }
  if (message.role === "tool" || message.role === "function") {
    let plugin = lookupPluginByCallParam?.({
      pluginUUID: message.pluginUUID,
      function: {
        name: message.name,
      },
    });
    if (message.role === "function")
      return (
        <div className="w-8 h-8 bg-gray-200 rounded-full flex-none flex items-center justify-center text-gray-500 transition-all group active:bg-gray-200 dark:bg-gray-600 overflow-hidden">
          <PluginIcon size="extra-small" plugin={plugin} />
        </div>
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
          className="bg-gray-200 flex-none text-gray-500 group active:bg-gray-200 dark:bg-gray-600"
        >
          <PluginIcon size="extra-small" plugin={plugin} />
        </Button>
      );
  }
  let value2 = value || fallbackCharacter,
    model = message.model || fallbackModel,
    modelInfo = getModelInfo?.(model),
    src = fallbackAvatarURL;
  value2 ? (src = value2.avatarURL) : modelInfo && (src = modelInfo.iconUrl);
  return (
    <Button
      data-element-id="message-assistant-avatar-button"
      type="button"
      aria-label={_({
        id: "aOB_1b",
      })}
      onClick={() =>
        message.inlineCharacterInfo
          ? onCharacterAvatarClick?.(message.inlineCharacterInfo)
          : onBotAvatarClick?.(model)
      }
      box="8"
      position="relative"
      className="flex"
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
