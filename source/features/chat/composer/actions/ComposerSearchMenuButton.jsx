import { SearchShortcutButton } from "../../search/SearchShortcutButton.jsx";
import { composerActionButtonClasses } from "../composerActionButtonClasses.js";
import { isChatFeatureEnabled } from "../../chatFeatures.js";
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
      className={composerActionButtonClasses.default}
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
      <PlusIcon className="w-5 h-5 shrink-0" />
    </SearchShortcutButton>
  );
}
