import { tooltip } from "../../shared/ui/tooltip.ts";

import { BookIcon } from "../../shared/icons/BookIcon.jsx";
import { DisconnectedPlugIcon } from "../../shared/icons/DisconnectedPlugIcon.jsx";
import { DocumentIcon } from "../../shared/icons/DocumentIcon.jsx";
import { PuzzlePieceIcon } from "../../shared/icons/PuzzlePieceIcon.jsx";
import { SpeakerWavesIcon } from "../../shared/icons/SpeakerWavesIcon.jsx";
import { DashedChatIcon } from "../../shared/icons/DashedChatIcon.jsx";

import { LockIcon } from "../../shared/icons/LockIcon.jsx";
import { ChipIcon } from "../providers/ChipIcon.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { DialogTitleText } from "../../shared/ui/DialogTitleText.jsx";
import {
  CharacterDescription,
  CharacterDetailLabel,
  CharacterDetailRow,
  CharacterDetailValue,
} from "./CurrentCharacterElements.jsx";

/** Everything that is set for the current agent: model, plugins, files, voice and memories. */
export function CurrentCharacterDetails({
  character,
  assignedPlugins,
  assignedPluginBadges,
  modelTitle,
  speechSource,
  hasEnforcedVoice,
  memoryCount,
  canUseTemporaryChats,
}) {
  const speechSourceNames = {
    "openai-text-to-speech": i18n._({
      id: "GAv_8X" /* OpenAI TTS */,
    }),
    elevenlabs: i18n._({
      id: "o2is_9" /* ElevenLabs TTS */,
    }),
    browser: i18n._({
      id: "NKHjNY" /* Browser TTS */,
    }),
  };
  const trainingFilesCount = character.trainingFiles?.length || 0;
  const dynamicContextCount = character.dynamicContextEndpoints?.length || 0;
  const detailRows = [
    {
      id: "model",
      isVisible: !!(character.isEnforceDefaultModel && modelTitle),
      icon: ChipIcon,
      label: i18n._({
        id: "scu3wk" /* Model */,
      }),
      value: (
        <Text layout="inlineFlex" alignItems="center" gap="1.5">
          <span>{modelTitle}</span>
          <Text
            {...tooltip(
              i18n._({
                id: "hNBYQY" /* This AI agent always uses this model */,
              }),
            )}
            tone="faint"
          >
            <LockIcon className="h-3.5 w-3.5" />
          </Text>
        </Text>
      ),
    },
    {
      id: "plugins",
      isVisible: assignedPlugins.length > 0,
      icon: PuzzlePieceIcon,
      label: i18n._({
        id: "ohUJJM" /* Plugins */,
      }),
      value: (
        <Column gap="1">
          <WrappingRow gapX="3" gapY="1">
            {assignedPluginBadges}
          </WrappingRow>
          {assignedPlugins
            .filter(({ available }) => !available)
            .map(({ unsupportedModelNames, label, key }) => (
              <Box tone="danger" textSize="xs" key={key}>
                {unsupportedModelNames ? (
                  <Trans
                    id="BQuDlk"
                    /* {unsupportedModelNames} can't use {label}. */ values={{
                      unsupportedModelNames,
                      label,
                    }}
                  />
                ) : (
                  <Trans
                    id="jwcvTr"
                    /* {label} isn't available. */ values={{
                      label,
                    }}
                  />
                )}
              </Box>
            ))}
        </Column>
      ),
    },
    {
      id: "knowledge",
      isVisible: trainingFilesCount > 0,
      icon: DocumentIcon,
      label: i18n._({
        id: "Ev5qq2" /* Knowledge */,
      }),
      value: (
        <Trans
          id="eOaMCc"
          /* {trainingFilesCount} files */ values={{
            trainingFilesCount,
          }}
        />
      ),
    },
    {
      id: "dynamic-context",
      isVisible: dynamicContextCount > 0,
      icon: DisconnectedPlugIcon,
      label: i18n._({
        id: "tonI3H" /* Dynamic context */,
      }),
      value: (
        <Trans
          id="4GciMC"
          /* {dynamicContextCount} sources */ values={{
            dynamicContextCount,
          }}
        />
      ),
    },
    {
      id: "voice",
      isVisible: hasEnforcedVoice,
      icon: SpeakerWavesIcon,
      label: i18n._({
        id: "KAXSwC" /* Voice */,
      }),
      value:
        speechSourceNames[speechSource] ||
        i18n._({
          id: "lXGdbb" /* Assigned */,
        }),
    },
    {
      id: "memories",
      isVisible: memoryCount > 0,
      icon: BookIcon,
      label: i18n._({
        id: "QCEzof" /* Memories */,
      }),
      value: (
        <Trans
          id="SH6L34"
          /* {memoriesCount} saved */ values={{
            memoriesCount: memoryCount,
          }}
        />
      ),
    },
    {
      id: "temporary-chat",
      isVisible: canUseTemporaryChats && character.temporaryChatByDefault === true,
      icon: DashedChatIcon,
      label: i18n._({
        id: "Sng7u2" /* Temporary chat */,
      }),
      value: i18n._({
        id: "o7VI_o" /* On by default */,
      }),
    },
  ].filter((detailRow) => detailRow.isVisible);
  return (
    <div data-element-id="current-character">
      <Row align="start" gap="4">
        <ResolvedImageAndCharacterAvatar character={character} size="default" />
        <Stack minZero>
          <DialogTitleText as="div" tone="strong" scale="lg" weight="semibold">
            {character.title}
          </DialogTitleText>
          {character.description ? (
            <CharacterDescription data-element-id="current-character-description">
              {character.description}
            </CharacterDescription>
          ) : null}
        </Stack>
      </Row>
      {detailRows.length ? (
        <Column mt="4">
          {detailRows.map((detailRow) => {
            const Icon = detailRow.icon;
            return (
              <CharacterDetailRow key={detailRow.id}>
                <CharacterDetailLabel>
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{detailRow.label}</span>
                </CharacterDetailLabel>
                <CharacterDetailValue>{detailRow.value}</CharacterDetailValue>
              </CharacterDetailRow>
            );
          })}
        </Column>
      ) : null}
    </div>
  );
}
