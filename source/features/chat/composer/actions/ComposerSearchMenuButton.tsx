import type { Agent } from "../../../../shared/types";
import { SearchShortcutButton } from "../../search/SearchShortcutButton.tsx";
import { isChatFeatureEnabled } from "../../chatFeatures.ts";
import { PlusIcon } from "../../../../shared/icons/PlusIcon.tsx";

interface ComposerSearchMenuButtonProps {
  setIsOutputSettingsOpen: (value: boolean) => void;
  chatSettings: any;
  modelSelection: {
    handleComposerSelection: (() => void) | undefined;
    selectModel: any;
    fallbackCharacter: Agent;
  };
}

export function ComposerSearchMenuButton({
  setIsOutputSettingsOpen,
  chatSettings,
  modelSelection,
}: ComposerSearchMenuButtonProps) {
  const {
    canUseCommunityPrompts,
    systemCharacters,
    orgPrompts,
    orgModelSettings,
    systemModels,
    chatFeatures,
    orgForcedCharacter,
    allowChangeModel,
  } = chatSettings;
  const { handleComposerSelection, selectModel, fallbackCharacter } = modelSelection;
  return (
    <SearchShortcutButton
      canUseCommunityPrompts={canUseCommunityPrompts}
      onSelected={handleComposerSelection}
      controlled={true}
      setOpen={setIsOutputSettingsOpen}
      systemCharacters={systemCharacters}
      orgPrompts={orgPrompts}
      modelEnabledMap={orgModelSettings}
      // @ts-expect-error passed by the site, not used by the search
      systemModels={systemModels}
      setModel={selectModel}
      showPromptsLibrary={isChatFeatureEnabled("promptLibrary", chatFeatures)}
      showCharacters={isChatFeatureEnabled("pickCharacters", chatFeatures) && !orgForcedCharacter}
      allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel}
    >
      <PlusIcon className="w-5 h-5 shrink-0" />
    </SearchShortcutButton>
  );
}
