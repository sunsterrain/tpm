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
import { Row } from "../../../shared/ui/Row.tsx";
import { ModelPicker } from "../../models/picker/ModelPicker.tsx";
import { ConversationActions } from "../conversation/ConversationActions.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { EnabledPlugins } from "../../plugins/EnabledPlugins.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

function ComposerToolbar(props: StackProps) {
  return <WrappingRow align="center" justify="between" gapX="4" gapY="1" pb="1" {...props} />;
}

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
