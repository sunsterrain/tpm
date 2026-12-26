import { SearchShortcutButton } from "../../search/SearchShortcutButton.jsx";
import { isChatFeatureEnabled } from "../../chatFeatures.ts";
import { PlusIcon } from "../../../../shared/icons/PlusIcon.jsx";

export function ComposerSearchMenuButton({
  setIsOutputSettingsOpen,
  chatSettings,
  modelSelection,
}) {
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
      systemModels={systemModels}
      setModel={selectModel}
      showPromptsLibrary={isChatFeatureEnabled("promptLibrary", chatFeatures)}
      showCharacters={isChatFeatureEnabled("pickCharacters", chatFeatures) && !orgForcedCharacter}
      allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel}
    >
      <PlusIcon size="5" noShrink />
    </SearchShortcutButton>
  );
}
