import type { ComponentProps, RefObject } from "react";

import { ChatSearch } from "../search/ChatSearch.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import type { Agent, Model, Prompt } from "../../../shared/types";

interface OutputSettingsPopupProps {
  outputSettingsMenuRef: RefObject<any> | ((instance: any) => void | (() => void));
  setIsOutputSettingsOpen: (value: boolean) => void;
  handleMessageContentUpdate: (value: string) => void;
  focusTextInput: () => void;
  handleComposerSelection: (event: Record<string, any>, searchText: string) => void;
  systemCharacters: Agent[];
  orgPrompts: Prompt[];
  systemModels: any;
  orgModelSettings: any;
  allowChangeModel: boolean;
  fallbackCharacter: Agent;
  chatFeatures: Record<string, any> | null | undefined;
  orgForcedCharacter: Agent | undefined;
  hasOutputSettings: boolean;
  hiddenInputActions: string[];
  setHiddenInputActions: (value: (previousHiddenInputActions: any) => any) => void;
  canUseOwnKeys: boolean;
  canToggleThinking: boolean;
  modelInfo: Model;
  enableKB: boolean;
  setKnowledgeBaseEnabled: (enabled: boolean) => void;
  activeThinkingOptions: any;
  supportedReasoningEfforts: any[];
  updateThinkingOptions: (value: { enabled: boolean; reasoningEffort: any } | null) => void;
  enableBackgroundMode: boolean;
  setEnableBackgroundMode: (enabled: boolean) => void;
  renderShortcut: (shortcutID: string) => any;
}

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
}: OutputSettingsPopupProps) {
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

function ChatSearchPopup(props: ComponentProps<"div">) {
  return (
    <div
      className="ring-1 ring-slate-200 dark:ring-white/[15%] bg-white dark:bg-zinc-900 absolute p-2 rounded-xl mx-0 overflow-hidden z-50 start-0 shadow-lg h-fit dark:bg-[--main-dark-popup-color] w-[calc(100vw-2rem)] sm:w-[330px] focus:outline-none bottom-full -translate-y-2"
      {...props}
    />
  );
}
