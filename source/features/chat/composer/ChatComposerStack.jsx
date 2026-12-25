import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useMessageActions,
  useMessageSelection,
  useChatPanels,
} from "./context/composerContexts.js";
import { Row } from "../../../shared/ui/Row.jsx";
import { ModelPicker } from "../../models/picker/ModelPicker.jsx";
import { ConversationActions } from "../conversation/ConversationActions.jsx";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { EnabledPlugins } from "../../plugins/EnabledPlugins.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { ComposerToolbar } from "./ComposerToolbar.jsx";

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
    <ComposerToolbar inert={inert} opacity={inert ? "half" : undefined} grayscale={inert}>
      {isChatFeatureEnabled("modelSettings", chatFeatures) ||
      isChatFeatureEnabled("usePlugins", chatFeatures) ? (
        <Row gap="1">
          {isChatFeatureEnabled("modelSettings", chatFeatures) ? (
            <ModelPicker
              onModelSettingsClick={modelSettings.openModelSettings}
              onGlobalModelSettingsClick={onGlobalModelSettingsClick}
              fallbackModelIcon={modelInfo?.iconUrl}
              allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel}
              isNewChat={isNewChat}
              selectedMultimodelIDs={selectedMultimodelIDs}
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
        </Row>
      ) : null}
      <Box
        noShrink
        transition="all"
        ms="auto"
        clickThrough={hasDraftContent || loading || editingIndex !== -1}
        opacity={hasDraftContent || loading || editingIndex !== -1 ? "none" : "full"}
        hidden={selectMode}
      >
        <ConversationActions
          messages={messages}
          onRegenerate={regenerateLastMessage}
          onNewChatRequested={onNewChatRequested}
          appendReplyAndSubmit={appendReplyAndSubmit}
        />
      </Box>
    </ComposerToolbar>
  );
}
