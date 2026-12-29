import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useMessageActions,
  useMessageSelection,
  useChatPanels,
} from "./context/composerContexts.ts";

import { ModelPicker } from "../../models/picker/ModelPicker.tsx";
import { ConversationActions } from "../conversation/ConversationActions.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { EnabledPlugins } from "../../plugins/EnabledPlugins.tsx";

export function ChatComposerStack() {
  const { allowChangeModel, chatFeatures, showBuyButton } = useWorkspaceOptions();
  const { onGlobalModelSettingsClick, onNewChatRequested, onOpenPluginsSettings } =
    useChatPageActions();
  const { messages, loading, isNewChat } = useChatSession();
  const {
    fallbackCharacter,
    modelInfo,
    getModelInfo,
    selectedMultimodelIDs,
    handleModelsSelected,
    availableProviderToolIDs,
  } = useComposerModel();
  const { hasDraftContent, editingIndex, appendReplyAndSubmit, inert } = useComposerDraft();
  const { regenerateLastMessage } = useMessageActions();
  const { selectMode } = useMessageSelection();
  const { modelSettings } = useChatPanels();

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pb-1 ${inert ? "opacity-50" : ""} ${inert ? "grayscale" : ""}`}
      inert={inert}
    >
      {isChatFeatureEnabled("modelSettings", chatFeatures) ||
      isChatFeatureEnabled("usePlugins", chatFeatures) ? (
        <div className="flex items-center gap-1">
          {isChatFeatureEnabled("modelSettings", chatFeatures) ? (
            <ModelPicker
              onModelSettingsClick={modelSettings.openModelSettings}
              onGlobalModelSettingsClick={onGlobalModelSettingsClick}
              fallbackModelIcon={modelInfo?.iconUrl}
              allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel}
              isNewChat={isNewChat}
              selectedModelIDs={selectedMultimodelIDs}
              showMultiModelSelection={isChatFeatureEnabled("multiModels", chatFeatures)}
              disabled={loading}
              onModelsSelected={handleModelsSelected}
            />
          ) : null}
          {isChatFeatureEnabled("usePlugins", chatFeatures) ? (
            <EnabledPlugins
              allowModifyPlugins={!fallbackCharacter?.isEnforceAssignedPlugins}
              onOpenPluginSettings={(event) => {
                onOpenPluginsSettings(event);
              }}
              hidePluginsOnMobile={showBuyButton}
              characterAssignedPlugins={fallbackCharacter?.assignedPlugins}
              availableProviderToolIDs={availableProviderToolIDs}
              selectedMultimodelIDs={selectedMultimodelIDs}
              getModelInfo={getModelInfo}
              inactive={selectedMultimodelIDs.length <= 1 && !modelInfo.pluginSupported}
            />
          ) : null}
        </div>
      ) : null}
      <div
        className={`shrink-0 transition-all ms-auto ${hasDraftContent || loading || editingIndex !== -1 ? "pointer-events-none" : ""} ${hasDraftContent || loading || editingIndex !== -1 ? "opacity-0" : "opacity-100"} ${selectMode ? "hidden" : ""}`}
      >
        <ConversationActions
          messages={messages}
          onRegenerate={regenerateLastMessage}
          onNewChatRequested={onNewChatRequested}
          appendReplyAndSubmit={appendReplyAndSubmit}
        />
      </div>
    </div>
  );
}
