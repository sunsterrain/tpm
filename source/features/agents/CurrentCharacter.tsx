import type { Plugin, Model } from "../../shared/types";
import { CurrentAgentCard } from "./CurrentAgentCard.tsx";

import { useId } from "react";

import { describeAssignedPlugins } from "./describeAssignedPlugins.ts";
import { AssignedPluginBadge } from "./AssignedPluginBadge.tsx";
import { CompactCurrentCharacter } from "./CompactCurrentCharacter.tsx";
import { CurrentCharacterDetails } from "./CurrentCharacterDetails.tsx";
import type { Agent } from "../../shared/types";
import type { MouseEventHandler, ReactNode } from "react";

interface CurrentCharacterProps {
  character: Agent;
  installedPlugins?: Plugin[];
  responseModels?: Model[];
  checkPluginsAvailable?: boolean;
  showResetButtons?: boolean;
  onReset?: MouseEventHandler<HTMLButtonElement>;
  onChange?: MouseEventHandler<HTMLButtonElement>;
  allowChange: boolean;
  showPlugins?: boolean;
  memories?: any[];
  compact?: boolean;
  contentWidth?: string | number;
  onOpenDetails?: () => void;
  showDetails?: boolean;
  modelTitle?: ReactNode;
  canUseTemporaryChats?: boolean;
}

export function CurrentCharacter({
  character,
  installedPlugins = [],
  responseModels = [],
  checkPluginsAvailable = true,
  showResetButtons,
  onReset,
  onChange,
  allowChange,
  showPlugins = true,
  memories = [],
  compact = false,
  contentWidth,
  onOpenDetails,
  showDetails = false,
  modelTitle,
  canUseTemporaryChats = false,
}: CurrentCharacterProps) {
  const memoryCount = memories.length;
  const tooltipPrefix = useId() + "-plugin-not-available-";
  const assignedPlugins = showPlugins
    ? describeAssignedPlugins({
        character,
        installedPlugins,
        responseModels,
        checkPluginsAvailable,
      })
    : [];
  if (compact) {
    return (
      <CompactCurrentCharacter
        character={character}
        assignedPlugins={assignedPlugins}
        memories={memories}
        contentWidth={contentWidth}
        onOpenDetails={onOpenDetails}
      />
    );
  }
  const assignedPluginBadges = assignedPlugins.map(({ key, ...assignedPlugin }) => (
    <AssignedPluginBadge {...assignedPlugin} tooltipID={tooltipPrefix + key} key={key} />
  ));
  const speechSource = character.speechSettings?.speechSource;
  const hasEnforcedVoice = !!(
    character.isEnforceSpeechSettings &&
    speechSource &&
    speechSource !== "disabled"
  );
  if (showDetails) {
    return (
      <CurrentCharacterDetails
        character={character}
        assignedPlugins={assignedPlugins}
        assignedPluginBadges={assignedPluginBadges}
        modelTitle={modelTitle}
        speechSource={speechSource}
        hasEnforcedVoice={hasEnforcedVoice}
        memoryCount={memoryCount}
        canUseTemporaryChats={canUseTemporaryChats}
      />
    );
  }
  return (
    <CurrentAgentCard
      character={character}
      showResetButtons={showResetButtons}
      allowChange={allowChange}
      onChange={onChange}
      onReset={onReset}
      assignedPluginBadges={assignedPluginBadges}
      hasEnforcedVoice={hasEnforcedVoice}
      memoryCount={memoryCount}
      memories={memories}
    />
  );
}
