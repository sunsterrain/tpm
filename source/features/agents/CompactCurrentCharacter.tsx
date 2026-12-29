import type { ComponentProps } from "react";

import { SmallWarningTriangleIcon } from "../../shared/icons/SmallWarningTriangleIcon.tsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { i18n } from "@lingui/core";
import { AgentMemoriesPopover } from "./AgentMemoriesPopover.tsx";

import type { Agent } from "../../shared/types";

interface CompactCurrentCharacterProps {
  character: Agent;
  assignedPlugins: {
    assignedPlugin: any;
    unsupportedModelNames: string;
    available: boolean;
    label: string;
    key: any;
  }[];
  memories: any[];
  contentWidth: string | number | undefined;
  onOpenDetails?: () => void;
}

/** One line with the current agent, which opens its details. */
export function CompactCurrentCharacter({
  character,
  assignedPlugins,
  memories,
  contentWidth,
  onOpenDetails,
}: CompactCurrentCharacterProps) {
  const hasUnavailablePlugins = assignedPlugins.some(({ available }) => !available);
  const unavailableMessage = i18n._(
    "Some assigned plugins aren't available. Open the details to see why.",
  );
  return (
    <div
      className="mx-auto mb-4 flex w-full items-center gap-1"
      data-element-id="current-character"
      style={{
        maxWidth: contentWidth,
      }}
    >
      <CurrentCharacterDetailsButton
        role="button"
        tabIndex={0}
        data-element-id="current-character-details-button"
        data-tooltip-id={hasUnavailablePlugins ? "global" : undefined}
        data-tooltip-content={hasUnavailablePlugins ? unavailableMessage : undefined}
        onClick={onOpenDetails}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpenDetails?.();
          }
        }}
      >
        <ResolvedImageAndCharacterAvatar character={character} size="size10" />
        <span className="min-w-0">
          <span className="text-base font-semibold text-slate-900 dark:text-white truncate block">
            {character.title}
          </span>
          {character.description ? (
            <span
              className="block truncate text-sm text-slate-600 dark:text-slate-400"
              data-element-id="current-character-description"
            >
              {character.description}
            </span>
          ) : null}
        </span>
        {hasUnavailablePlugins ? (
          <span
            className="ms-auto shrink-0 p-1 text-red-600 dark:text-red-400"
            role="img"
            aria-label={unavailableMessage}
          >
            <SmallWarningTriangleIcon className="w-4 h-4" aria-hidden="true" />
          </span>
        ) : null}
      </CurrentCharacterDetailsButton>
      {memories.length > 0 ? <AgentMemoriesPopover memories={memories} /> : null}
    </div>
  );
}

function CurrentCharacterDetailsButton(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center gap-3 flex-1 min-w-0 p-2 rounded-xl text-start transition-colors sm:hover:bg-slate-900/5 active:bg-slate-900/10 focus-visible:outline-blue-600 sm:dark:hover:bg-white/5 dark:active:bg-white/10"
      {...props}
    />
  );
}
