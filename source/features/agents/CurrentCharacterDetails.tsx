import { tooltip } from "../../shared/ui/tooltip.ts";

import { BookIcon } from "../../shared/icons/BookIcon.tsx";
import { DisconnectedPlugIcon } from "../../shared/icons/DisconnectedPlugIcon.tsx";
import { DocumentIcon } from "../../shared/icons/DocumentIcon.tsx";
import { PuzzlePieceIcon } from "../../shared/icons/PuzzlePieceIcon.tsx";
import { SpeakerWavesIcon } from "../../shared/icons/SpeakerWavesIcon.tsx";
import { DashedChatIcon } from "../../shared/icons/DashedChatIcon.tsx";

import { LockIcon } from "../../shared/icons/LockIcon.tsx";
import { ChipIcon } from "../providers/ChipIcon.tsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { DialogTitle } from "@headlessui/react";

import type { Agent } from "../../shared/types";
import type { ReactNode } from "react";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface CurrentCharacterDetailsProps {
  character: Agent;
  assignedPlugins: {
    assignedPlugin: any;
    unsupportedModelNames: string;
    available: boolean;
    label: string;
    key: any;
  }[];
  assignedPluginBadges: ReactNode;
  modelTitle: any;
  speechSource: any;
  hasEnforcedVoice: boolean;
  memoryCount: number;
  canUseTemporaryChats: boolean;
}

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
}: CurrentCharacterDetailsProps) {
  const speechSourceNames: Record<string, any> = {
    "openai-text-to-speech": i18n._("OpenAI TTS"),
    elevenlabs: i18n._("ElevenLabs TTS"),
    browser: i18n._("Browser TTS"),
  };
  const trainingFilesCount = character.trainingFiles?.length || 0;
  const dynamicContextCount = character.dynamicContextEndpoints?.length || 0;
  const detailRows = [
    {
      id: "model",
      isVisible: !!(character.isEnforceDefaultModel && modelTitle),
      icon: ChipIcon,
      label: i18n._("Model"),
      value: (
        <span className="inline-flex items-center gap-1.5">
          <span>{modelTitle}</span>
          <span
            {...tooltip(i18n._("This AI agent always uses this model"))}
            className="text-slate-400 dark:text-slate-500"
          >
            <LockIcon className="w-3.5 h-3.5" />
          </span>
        </span>
      ),
    },
    {
      id: "plugins",
      isVisible: assignedPlugins.length > 0,
      icon: PuzzlePieceIcon,
      label: i18n._("Plugins"),
      value: (
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap gap-x-3 gap-y-1">{assignedPluginBadges}</div>
          {assignedPlugins
            .filter(({ available }) => !available)
            .map(({ unsupportedModelNames, label, key }) => (
              <div className="text-red-600 dark:text-red-400 text-xs" key={key}>
                {unsupportedModelNames ? (
                  <Trans
                    id="{unsupportedModelNames} can't use {label}."
                    values={{
                      unsupportedModelNames,
                      label,
                    }}
                  />
                ) : (
                  <Trans
                    id="{label} isn't available."
                    values={{
                      label,
                    }}
                  />
                )}
              </div>
            ))}
        </div>
      ),
    },
    {
      id: "knowledge",
      isVisible: trainingFilesCount > 0,
      icon: DocumentIcon,
      label: i18n._("Knowledge"),
      value: (
        <Trans
          id="{trainingFilesCount, plural, one {# file} other {# files}}"
          values={{
            trainingFilesCount,
          }}
        />
      ),
    },
    {
      id: "dynamic-context",
      isVisible: dynamicContextCount > 0,
      icon: DisconnectedPlugIcon,
      label: i18n._("Dynamic context"),
      value: (
        <Trans
          id="{dynamicContextCount, plural, one {# source} other {# sources}}"
          values={{
            dynamicContextCount,
          }}
        />
      ),
    },
    {
      id: "voice",
      isVisible: hasEnforcedVoice,
      icon: SpeakerWavesIcon,
      label: i18n._("Voice"),
      value: speechSourceNames[speechSource] || i18n._("Assigned"),
    },
    {
      id: "memories",
      isVisible: memoryCount > 0,
      icon: BookIcon,
      label: i18n._("Memories"),
      value: (
        <Trans
          id="{memoriesCount} saved"
          values={{
            memoriesCount: memoryCount,
          }}
        />
      ),
    },
    {
      id: "temporary-chat",
      isVisible: canUseTemporaryChats && character.temporaryChatByDefault === true,
      icon: DashedChatIcon,
      label: i18n._("Temporary chat"),
      value: i18n._("On by default"),
    },
  ].filter((detailRow) => detailRow.isVisible);
  return (
    <div data-element-id="current-character">
      <div className="flex items-start gap-4">
        <ResolvedImageAndCharacterAvatar character={character} size="default" />
        <div className="min-w-0">
          <DialogTitle className="text-slate-900 dark:text-white text-lg font-semibold" as="div">
            {character.title}
          </DialogTitle>
          {character.description ? (
            <HelpText
              as="div"
              className="mt-1 whitespace-pre-line"
              data-element-id="current-character-description"
            >
              {character.description}
            </HelpText>
          ) : null}
        </div>
      </div>
      {detailRows.length ? (
        <div className="flex flex-col mt-4">
          {detailRows.map((detailRow) => {
            const Icon = detailRow.icon;
            return (
              <div className="flex items-start gap-3 py-1.5 text-sm" key={detailRow.id}>
                <div className="text-slate-600 dark:text-slate-400 flex items-center gap-2 shrink-0 min-h-6 w-36">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{detailRow.label}</span>
                </div>
                <div className="text-slate-900 dark:text-white flex items-center flex-1 min-w-0 min-h-6">
                  {detailRow.value}
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
