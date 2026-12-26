import { tooltip } from "../../shared/ui/tooltip.ts";
import {
  CurrentCharacterCard,
  ChangeAiAgentColumn,
  ChangeAiAgentSection,
  CharacterCardDescription,
  MappedRow,
} from "./CurrentCharacterElements.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { i18n } from "@lingui/core";
import { iconButtonClasses } from "./ui/iconButtonClasses.ts";
import { SwapArrowsIcon } from "../../shared/icons/SwapArrowsIcon.jsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { smallLabelClasses } from "./ui/smallLabelClasses.ts";
import { SpeakerWavesIcon } from "../../shared/icons/SpeakerWavesIcon.jsx";
import { Trans } from "@lingui/react";
import { AgentMemoriesPopover } from "./AgentMemoriesPopover.jsx";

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
}) {
  return (
    <CurrentCharacterCard data-element-id="current-character">
      <ChangeAiAgentColumn>
        <ResolvedImageAndCharacterAvatar character={character} size="default" />
        <Stack textAlign="center">
          <div className={showResetButtons ? "md:px-20" : ""}>
            <Stack layout="inlineBlock" position="relative">
              <Stack textSize="lg" weight="semibold" className="text-balance">
                {character.title}
              </Stack>
              {showResetButtons ? (
                <ChangeAiAgentSection>
                  {allowChange ? (
                    <button
                      type="button"
                      data-element-id="change-character-button"
                      {...tooltip(
                        i18n._({
                          id: "RRTUOA" /* Change AI agent */,
                        }),
                      )}
                      aria-label={i18n._({
                        id: "RRTUOA" /* Change AI agent */,
                      })}
                      onClick={onChange}
                      className={iconButtonClasses}
                    >
                      <SwapArrowsIcon className="w-5 h-5 md:w-4 md:h-4" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    data-element-id="reset-character-button"
                    {...tooltip(
                      i18n._({
                        id: "OfhWJH" /* Reset */,
                      }),
                    )}
                    aria-label={i18n._({
                      id: "OfhWJH" /* Reset */,
                    })}
                    onClick={onReset}
                    className={iconButtonClasses}
                  >
                    <HistoryRefreshIcon className="w-5 h-5 md:w-4 md:h-4" />
                  </button>
                </ChangeAiAgentSection>
              ) : null}
            </Stack>
          </div>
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
                className={joinClassNames(smallLabelClasses)}
              >
                <SpeakerWavesIcon className="w-4 h-4" />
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
