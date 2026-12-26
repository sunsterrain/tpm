import { ChatSearchPopup } from "./ComposerTextAreaElements.jsx";
import { ChatSearch } from "../search/ChatSearch.jsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";

/** The search popup that opens above the message box. */
export function OutputSettingsPopup({
  outputSettingsMenuRef,
  setIsOutputSettingsOpen,
  handleMessageContentUpdate,
  focusTextInput,
  handleComposerSelection,
  systemCharacters,
  orgPrompts,
  systemModels,
  orgModelSettings,
  allowChangeModel,
  fallbackCharacter,
  chatFeatures,
  orgForcedCharacter,
  hasOutputSettings,
  hiddenInputActions,
  setHiddenInputActions,
  canUseOwnKeys,
  canToggleThinking,
  modelInfo,
  enableKB,
  setKnowledgeBaseEnabled,
  activeThinkingOptions,
  supportedReasoningEfforts,
  updateThinkingOptions,
  enableBackgroundMode,
  setEnableBackgroundMode,
  renderShortcut,
}) {
  return (
    <ChatSearchPopup ref={outputSettingsMenuRef}>
      <ChatSearch
        onEscape={({ reset } = {}) => {
          setIsOutputSettingsOpen(false);
          if (reset) {
            handleMessageContentUpdate("");
          }
          focusTextInput();
        }}
        onSelected={handleComposerSelection}
        showFooter={false}
        systemCharacters={systemCharacters}
        orgPrompts={orgPrompts}
        systemModels={systemModels}
        modelEnabledMap={orgModelSettings}
        allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel}
        showCharacters={isChatFeatureEnabled("pickCharacters", chatFeatures) && !orgForcedCharacter}
        showPromptsLibrary={isChatFeatureEnabled("promptLibrary", chatFeatures)}
        showOutputSettings={isChatFeatureEnabled("outputSettings", chatFeatures)}
        hasOutputEffect={hasOutputSettings}
        showModel={isChatFeatureEnabled("modelSettings", chatFeatures)}
        showFileUpload={isChatFeatureEnabled("uploadDocument", chatFeatures)}
        showVoiceInput={isChatFeatureEnabled("voiceInput", chatFeatures)}
        hiddenInputActions={hiddenInputActions}
        setHiddenInputActions={setHiddenInputActions}
        showKBToggle={canUseOwnKeys}
        showThinkingToggle={canToggleThinking}
        showBackgroundModeToggle={
          modelInfo?.backgroundSupported && isChatFeatureEnabled("showBackgroundMode", chatFeatures)
        }
        toggleActions={{
          "toggle-kb": {
            enabled: enableKB,
            setEnabled: setKnowledgeBaseEnabled,
          },
          "toggle-thinking": {
            enabled: activeThinkingOptions?.enabled || false,
            setEnabled: function (enabled) {
              const matchingSupportedReasoningEffort = supportedReasoningEfforts?.find(
                (supportedReasoningEffort) => supportedReasoningEffort !== "none",
              );
              updateThinkingOptions(
                enabled && matchingSupportedReasoningEffort
                  ? {
                      enabled: true,
                      reasoningEffort: matchingSupportedReasoningEffort,
                    }
                  : null,
              );
            },
          },
          "toggle-background-mode": {
            enabled: enableBackgroundMode,
            setEnabled: setEnableBackgroundMode,
          },
        }}
        renderShortcut={renderShortcut}
      />
    </ChatSearchPopup>
  );
}
