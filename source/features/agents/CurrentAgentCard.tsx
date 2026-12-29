import { tooltip } from "../../shared/ui/tooltip.ts";
import {
  CurrentCharacterCard,
  ChangeAiAgentColumn,
  ChangeAiAgentSection,
  CharacterCardDescription,
  MappedRow,
} from "./CurrentCharacterElements.tsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { i18n } from "@lingui/core";
import { CardIconButton } from "./ui/CardIconButton.tsx";
import { SwapArrowsIcon } from "../../shared/icons/SwapArrowsIcon.tsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { SpeakerWavesIcon } from "../../shared/icons/SpeakerWavesIcon.tsx";
import { Trans } from "@lingui/react";
import { AgentMemoriesPopover } from "./AgentMemoriesPopover.tsx";
import type { Agent } from "../../shared/types";
import type { MouseEventHandler, ReactNode } from "react";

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
      <ChangeAiAgentColumn>
        <ResolvedImageAndCharacterAvatar character={character} size="default" />
        <Stack textAlign="center">
          <Box pxMd={showResetButtons ? "20" : undefined}>
            <Stack layout="inlineBlock" position="relative">
              <Stack textSize="lg" weight="semibold" wrapText="balance">
                {character.title}
              </Stack>
              {showResetButtons ? (
                <ChangeAiAgentSection>
                  {allowChange ? (
                    <CardIconButton
                      data-element-id="change-character-button"
                      label={i18n._({
                        id: "RRTUOA" /* Change AI agent */,
                      })}
                      onClick={onChange}
                    >
                      <SwapArrowsIcon size="5" sizeMd="4" />
                    </CardIconButton>
                  ) : null}
                  <CardIconButton
                    data-element-id="reset-character-button"
                    label={i18n._({
                      id: "OfhWJH" /* Reset */,
                    })}
                    onClick={onReset}
                  >
                    <HistoryRefreshIcon size="5" sizeMd="4" />
                  </CardIconButton>
                </ChangeAiAgentSection>
              ) : null}
            </Stack>
          </Box>
          {character.description ? (
            <CharacterCardDescription data-element-id="current-character-description">
              {character.description}
            </CharacterCardDescription>
          ) : null}
          <MappedRow>
            {assignedPluginBadges}
            {hasEnforcedVoice ? (
              <Box
                {...tooltip(
                  i18n._({
                    id: "k5Es8x" /* This AI agent has an assigned voice */,
                  }),
                )}
                tone="strong"
                cursor="default"
                className="text-xs flex items-center antialiased font-semibold gap-1"
              >
                <SpeakerWavesIcon size="4" />
                <span>
                  <Trans id="KAXSwC" /* Voice */ />
                </span>
              </Box>
            ) : null}
            {memoryCount > 0 ? <AgentMemoriesPopover memories={memories} showCount={true} /> : null}
          </MappedRow>
        </Stack>
      </ChangeAiAgentColumn>
    </CurrentCharacterCard>
  );
}
