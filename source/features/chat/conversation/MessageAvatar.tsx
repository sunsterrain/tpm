import type { ComponentProps, ReactNode, Dispatch, MouseEventHandler, SetStateAction } from "react";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { UserFilledIcon } from "../../../shared/icons/UserFilledIcon.tsx";
import { ImageFilledIcon } from "../../../shared/icons/ImageFilledIcon.tsx";

import {
  ResolvedImage,
  ResolvedImageAndCharacterAvatar,
} from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import {
  DEFAULT_FAVICON_URL,
  type READ_KB_DOCUMENT_PLUGIN,
  type SEARCH_KB_PLUGIN,
} from "../../../shared/constants/ApplicationConstants.ts";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { PluginIcon } from "../../plugins/PluginIcon.tsx";
import { useLingui } from "@lingui/react";
import { Button } from "../../../shared/ui/Button.tsx";

import type { Agent, AgentSummary, Model, Plugin } from "../../../shared/types";
import type { MEMORY_PLUGIN } from "../../agents/MemoryCommandRuntime.ts";
import type { ATTACHMENTS_PLUGIN } from "../../attachments/attachmentsPlugin.ts";
import type { TOOLBOX_PLUGIN } from "../../plugins/Toolbox.ts";

interface MessageAvatarProps {
  message: any;
  fallbackCharacter: AgentSummary | Agent | null | undefined;
  fallbackModel: string | Model | undefined;
  fallbackAvatarURL: string | boolean | undefined;
  findCharacterByID: (((id: string) => any) | ((id: string) => { id: string })) | null | undefined;
  getModelInfo?: (defaultModel: string) => any;
  userProfilePicURL: string | Blob;
  lookupPluginByCallParam: any;
  onUserProfileClick?: MouseEventHandler<HTMLButtonElement>;
  onCharacterAvatarClick?: Dispatch<SetStateAction<Agent | null | false>>;
  onBotAvatarClick?: Dispatch<SetStateAction<string | null | false>>;
  onPluginClick?: (
    pluginID:
      | Plugin
      | typeof MEMORY_PLUGIN
      | typeof TOOLBOX_PLUGIN
      | typeof SEARCH_KB_PLUGIN
      | typeof READ_KB_DOCUMENT_PLUGIN
      | typeof ATTACHMENTS_PLUGIN
      | undefined,
  ) => void;
}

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
}: MessageAvatarProps) {
  const { _: translate } = useLingui();
  if (message.role === "system") return null;
  const character = message.inlineCharacterInfo
    ? findCharacterByID?.(message.inlineCharacterInfo.id)
    : null;
  if (message.role === "user") {
    const avatarURL = character ? character.avatarURL || "" : undefined;
    return (
      <UserAvatarButton onClick={onUserProfileClick}>
        {userProfilePicURL ? (
          <img
            className="w-8 h-8 user-avatar object-cover error-fallback-gray"
            src={userProfilePicURL}
            alt={translate("User profile")}
          />
        ) : (
          <UserAvatarPlaceholder editable={Boolean(onUserProfileClick)} />
        )}
        {avatarURL !== undefined ? (
          <div className="flex items-center justify-center absolute h-5 w-5 -bottom-1 -end-1 rounded-full overflow-hidden">
            <ResolvedImageAndCharacterAvatar
              size="small"
              character={{
                avatarURL,
              }}
            />
          </div>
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
          className="rounded-full flex items-center justify-center transition-all h-8 w-8 overflow-hidden bg-gray-200 dark:bg-gray-600 text-gray-500 group flex-none active:bg-gray-200"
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
      aria-label={translate("View assistant")}
      onClick={() =>
        message.inlineCharacterInfo
          ? onCharacterAvatarClick?.(message.inlineCharacterInfo)
          : onBotAvatarClick?.(model)
      }
      className="h-8 w-8 relative flex"
    >
      {message.inlineCharacterInfo ? (
        <ResolvedImageAndCharacterAvatar
          size="rounded-medium"
          character={{
            avatarURL: src,
          }}
        />
      ) : src ? (
        <ResolvedImage
          className="w-8 h-8 rounded-full flex-none object-cover error-fallback-gray"
          src={src as string}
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

function PluginAvatarTile(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-gray-200 dark:bg-gray-600 h-8 w-8 flex items-center justify-center rounded-full overflow-hidden group text-gray-500 transition-all flex-none active:bg-gray-200"
      {...props}
    />
  );
}

interface UserAvatarButtonProps {
  onClick?: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

/** The user's round picture. It can only be clicked when there is something to open. */
function UserAvatarButton({ onClick, children }: UserAvatarButtonProps) {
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
function UserAvatarPlaceholder({ editable }: { editable: boolean }) {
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
