import type { ComponentProps, ReactNode } from "react";

import { AgentActionButton } from "./AgentActionButton.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";

import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { CopyIcon } from "../../shared/icons/CopyIcon.tsx";
import { LockFilledIcon } from "../../shared/icons/LockFilledIcon.tsx";
import { ShareNodesIcon } from "../../shared/icons/ShareNodesIcon.tsx";

import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { GrayPillButton } from "../../shared/ui/buttons/GrayPillButton.tsx";

import type { Agent } from "../../shared/types";

interface AgentCardProps {
  character: Agent;
  canEdit: boolean;
  canUsePremiumAgents: boolean;
  onEdit: (character: Agent) => void;
  onClone: (agent: Agent) => void;
  onShare: (character: Agent) => void;
  onChat: (agent: Agent) => void;
  children: ReactNode;
}

/** One agent in the library: picture, title, description and what can be done with it. */
export function AgentCard({
  character,
  canEdit,
  canUsePremiumAgents,
  onEdit,
  onClone,
  onShare,
  onChat,
  children,
}: AgentCardProps) {
  const isOwnAgent = character.type !== "org-system" && character.type !== "system";
  const isEditable = canEdit && isOwnAgent;
  return (
    <OneAiCharacterBlockSection
      data-element-id="one-ai-character-block"
      data-element-key={character.id}
      onClick={() => {
        if (isEditable) onEdit(character);
      }}
      className={isEditable ? "cursor-pointer" : "cursor-default"}
    >
      <div className="flex items-start justify-start gap-4 w-full">
        <div className="flex-shrink-0">
          <ResolvedImageAndCharacterAvatar character={character} size="medium" />
        </div>
        <div className="flex flex-col items-start justify-start gap-1">
          <div className="flex justify-between items-center leading-5 text-lg font-semibold w-full gap-x-2">
            <div className="line-clamp-1 [unicode-bidi:plaintext]">{character.title}</div>
            {character.premium && !canUsePremiumAgents ? (
              <span
                {...tooltip(
                  i18n._("This is a premium agent. Please buy a license to chat with it."),
                )}
                className="text-orange-500 ms-auto"
              >
                <LockFilledIcon className="w-4 h-4 shrink-0" />
              </span>
            ) : null}
          </div>
          <div className="text-xs text-gray-500 line-clamp-2 whitespace-pre-line mb-auto">
            {character.description}
          </div>
        </div>
      </div>
      <CloneRow>
        {canEdit ? (
          <div
            className="flex items-center"
            data-element-id="agents-card-actions-panel"
            data-element-key={character.id}
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            {character.type !== "org-system" ? (
              <AgentCardActions
                character={character}
                onEdit={onEdit}
                onClone={onClone}
                onShare={onShare}
              />
            ) : null}
            {children}
          </div>
        ) : null}
        <GrayPillButton
          data-element-id="chat-with-agent-button"
          onClick={() => onChat(character)}
          style={{ boxShadow: "rgba(0, 0, 0, 0.10) 0px 1px 1px 0px" }}
        >
          <Trans id="Chat now" />
        </GrayPillButton>
      </CloneRow>
    </OneAiCharacterBlockSection>
  );
}

interface AgentCardActionsProps {
  character: Agent;
  onEdit: (character: Agent) => void;
  onClone: (agent: Agent) => void;
  onShare: (character: Agent) => void;
}

function AgentCardActions({ character, onEdit, onClone, onShare }: AgentCardActionsProps) {
  const isSystemAgent = character.type === "system";
  return (
    <>
      <AgentActionButton
        icon={CopyIcon}
        tooltipContent={i18n._("Clone")}
        onClick={() => onClone(character)}
      />
      <AgentActionButton
        disabled={isSystemAgent}
        disabledContent={i18n._(
          "You cannot edit the system AI agents. Please clone them to make changes.",
        )}
        icon={EditPencilIcon}
        tooltipContent={i18n._("Edit")}
        onClick={() => onEdit(character)}
      />
      <AgentActionButton
        disabled={isSystemAgent}
        disabledContent={i18n._(
          "You cannot share the system AI agents. Please clone them to share.",
        )}
        icon={ShareNodesIcon}
        tooltipContent={i18n._("Share")}
        onClick={() => onShare(character)}
      />
    </>
  );
}

function OneAiCharacterBlockSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col border-gray-200 dark:border-gray-600 items-start justify-between w-full p-4 rounded-xl text-start overflow-hidden border transition-all hover:shadow-md ${className ?? ""}`}
      {...props}
    />
  );
}

function CloneRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex justify-between items-center gap-5 mt-5 pt-3.5 w-full border-t border-gray-100 dark:border-zinc-800"
      {...props}
    />
  );
}
