import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { ComponentProps, Dispatch, SetStateAction } from "react";
import type { Translate } from "../../../shared/types";

import { tooltip } from "../../../shared/ui/tooltip.ts";

import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { GradientMagicWandIcon } from "../../../shared/icons/GradientMagicWandIcon.tsx";

import { PinFilledIcon } from "../../../shared/icons/PinFilledIcon.tsx";
import { PinOutlineIcon } from "../../../shared/icons/PinOutlineIcon.tsx";

import { StatusDot } from "../../../shared/ui/StatusDot.tsx";
import { Trans } from "@lingui/react";

interface AgentTitleAndPinProps {
  avatarURL: string;
  agentTitle: string;
  translate: Translate;
  setPinned: Dispatch<SetStateAction<boolean>>;
  pinned: boolean;
  isExistingCharacter: boolean;
}

export function AgentTitleAndPin({
  avatarURL,
  agentTitle,
  translate,
  setPinned,
  pinned,
  isExistingCharacter,
}: AgentTitleAndPinProps) {
  return (
    <div className="flex items-center gap-2">
      <AgentAvatarFrame hasAvatar={avatarURL}>
        {avatarURL ? (
          <ResolvedImageAndCharacterAvatar
            character={{
              avatarURL,
            }}
            size="medium"
          />
        ) : (
          <GradientMagicWandIcon />
        )}
      </AgentAvatarFrame>
      <div>
        <AgentHeaderTitle>
          <span className="truncate">{agentTitle || translate("New AI agent")}</span>
          <AgentPinIconButton
            data-element-id="agents-editor-pin-button"
            onClick={() => setPinned(!pinned)}
            {...tooltip(
              pinned
                ? translate("Unpin this AI agent on the main page")
                : translate("Pin this AI agent on the main page"),
            )}
            pinned={pinned}
          >
            {pinned ? (
              <PinFilledIcon className="w-4 h-4 text-blue-500" />
            ) : (
              <PinOutlineIcon className="w-4 h-4 text-gray-400" />
            )}
          </AgentPinIconButton>
        </AgentHeaderTitle>
        <span className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
          {isExistingCharacter ? (
            <>
              <StatusDot tone="success" />
              <Trans id="In-use" />
            </>
          ) : (
            <>
              <StatusDot tone="idle" />
              <Trans id="Draft" />
            </>
          )}
        </span>
      </div>
    </div>
  );
}

function AgentHeaderTitle(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center truncate max-w-[130px] sm:max-w-sm lg:max-w-md w-full gap-1 font-medium dark:text-white cursor-default"
      {...props}
    />
  );
}

function AgentAvatarFrame({
  hasAvatar,
  ...props
}: Omit<ComponentProps<"div">, "hasAvatar"> & { hasAvatar: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-md border h-10 w-10 ${
        hasAvatar
          ? "border-gray-200 dark:border-zinc-700"
          : "border-dashed border-gray-400 dark:border-zinc-600"
      }`}
      {...props}
    />
  );
}

type AgentPinIconButtonProps = Omit<ComponentProps<typeof IconButton>, "pinned"> & {
  pinned: boolean;
};

function AgentPinIconButton({ pinned, ...props }: AgentPinIconButtonProps) {
  return (
    <IconButton
      className={joinClassNames(
        "rounded transition-all",
        pinned
          ? "hover:bg-blue-50 dark:hover:bg-blue-700/40"
          : "hover:bg-gray-100 dark:hover:bg-gray-800/80",
      )}
      padding="icon"
      {...props}
    />
  );
}
