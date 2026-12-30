import type { ComponentProps, MouseEventHandler, ReactNode } from "react";

import { tooltip } from "../../shared/ui/tooltip.ts";

import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";

import { i18n } from "@lingui/core";
import { CardIconButton } from "./ui/CardIconButton.tsx";
import { SwapArrowsIcon } from "../../shared/icons/SwapArrowsIcon.tsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.tsx";

import { SpeakerWavesIcon } from "../../shared/icons/SpeakerWavesIcon.tsx";
import { Trans } from "@lingui/react";
import { AgentMemoriesPopover } from "./AgentMemoriesPopover.tsx";
import type { Agent } from "../../shared/types";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface CurrentAgentCardProps {
  character: Agent;
  showResetButtons: boolean | undefined;
  allowChange: boolean;
  onChange?: MouseEventHandler<HTMLButtonElement>;
  onReset?: MouseEventHandler<HTMLButtonElement>;
  assignedPluginBadges: ReactNode;
  hasEnforcedVoice: boolean;
  memoryCount: number;
  memories: any[] | undefined;
}

export function CurrentAgentCard({
  character,
  showResetButtons,
  allowChange,
  onChange,
  onReset,
  assignedPluginBadges,
  hasEnforcedVoice,
  memoryCount,
  memories,
}: CurrentAgentCardProps) {
  return (
    <CurrentCharacterCard data-element-id="current-character">
      <div className="flex flex-col items-center justify-center gap-4 antialiased">
        <ResolvedImageAndCharacterAvatar character={character} size="default" />
        <div className="text-center">
          <div className={showResetButtons ? "md:px-20" : ""}>
            <div className="inline-block relative">
              <div className="text-lg font-semibold text-balance">{character.title}</div>
              {showResetButtons ? (
                <div className="flex items-center justify-center md:mt-0 mt-1 md:absolute md:start-full md:top-1/2 md:ms-1.5 md:-translate-y-1/2">
                  {allowChange ? (
                    <CardIconButton
                      data-element-id="change-character-button"
                      label={i18n._("Change AI agent")}
                      onClick={onChange}
                    >
                      <SwapArrowsIcon className="w-5 h-5 md:w-4 md:h-4" />
                    </CardIconButton>
                  ) : null}
                  <CardIconButton
                    data-element-id="reset-character-button"
                    label={i18n._("Reset")}
                    onClick={onReset}
                  >
                    <HistoryRefreshIcon className="w-5 h-5 md:w-4 md:h-4" />
                  </CardIconButton>
                </div>
              ) : null}
            </div>
          </div>
          {character.description ? (
            <HelpText
              as="div"
              className="mt-2 whitespace-pre-line"
              data-element-id="current-character-description"
            >
              {character.description}
            </HelpText>
          ) : null}
          <div className="flex items-center justify-center mt-3 gap-x-4 gap-y-1.5 flex-wrap empty:hidden cursor-default">
            {assignedPluginBadges}
            {hasEnforcedVoice ? (
              <div
                {...tooltip(i18n._("This AI agent has an assigned voice"))}
                className="text-slate-900 dark:text-white cursor-default text-xs flex items-center antialiased font-semibold gap-1"
              >
                <SpeakerWavesIcon className="w-4 h-4" />
                <span>
                  <Trans id="Voice" />
                </span>
              </div>
            ) : null}
            {memoryCount > 0 ? <AgentMemoriesPopover memories={memories} showCount={true} /> : null}
          </div>
        </div>
      </div>
    </CurrentCharacterCard>
  );
}

function CurrentCharacterCard(props: ComponentProps<"div">) {
  return <div className="p-4 flex items-center justify-center mb-8 max-w-lg mx-auto" {...props} />;
}
