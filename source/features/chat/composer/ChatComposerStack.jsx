import { Row } from "../../../shared/ui/Row.jsx";
import { ModelPicker } from "../../models/picker/ModelPicker.jsx";
import { ConversationActions } from "../conversation/ConversationActions.jsx";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { EnabledPlugins } from "../../plugins/EnabledPlugins.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { ComposerToolbar } from "./ComposerToolbar.jsx";

export function ChatComposerStack({
  allowChangeModel,
  appendReplyAndSubmit,
  availableProviderToolIDs,
  chatFeatures,
  edittingIndex,
  fallbackCharacter,
  getModelInfo,
  handleModelSettingsClick,
  handleModelsSelected,
  handleRegenerate,
  inert,
  hasDraftContent,
  isNewChat,
  loading,
  messages,
  modelInfo,
  onGlobalModelSettingsClick,
  onNewChatRequested,
  onOpenPluginsSetings,
  selectMode,
  selectedMultimodelIDs,
  showBuyButton,
}) {
  return (
    <ComposerToolbar
      inert={inert}
      opacity={inert ? "half" : undefined}
      grayscale={inert}
    >
      {isChatFeatureEnabled("modelSettings", chatFeatures) ||
      isChatFeatureEnabled("usePlugins", chatFeatures) ? (
        <Row gap="1">
          {isChatFeatureEnabled("modelSettings", chatFeatures) ? (
            <ModelPicker
              onModelSettingsClick={handleModelSettingsClick}
              onGlobalModelSettingsClick={onGlobalModelSettingsClick}
              fallbackModelIcon={modelInfo?.iconUrl}
              allowChangeModel={
                allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel
              }
              isNewChat={isNewChat}
              selectedMultimodelIDs={selectedMultimodelIDs}
              showMultiModelSelection={isChatFeatureEnabled(
                "multiModels",
                chatFeatures,
              )}
              disabled={loading}
              onModelsSelected={handleModelsSelected}
            />
          ) : null}
          {isChatFeatureEnabled("usePlugins", chatFeatures) ? (
            <EnabledPlugins
              allowModifyPlugins={!fallbackCharacter?.isEnforceAssignedPlugins}
              onOpenPluginSettings={(event) => {
                onOpenPluginsSetings(event);
              }}
              hidePluginsOnMobile={showBuyButton}
              characterAssignedPlugins={fallbackCharacter?.assignedPlugins}
              availableProviderToolIDs={availableProviderToolIDs}
              selectedMultimodelIDs={selectedMultimodelIDs}
              getModelInfo={getModelInfo}
              inactive={
                selectedMultimodelIDs.length <= 1 && !modelInfo.pluginSupported
              }
            />
          ) : null}
        </Row>
      ) : null}
      <Box
        noShrink
        transition="all"
        ms="auto"
        clickThrough={hasDraftContent || loading || edittingIndex !== -1}
        opacity={
          hasDraftContent || loading || edittingIndex !== -1 ? "none" : "full"
        }
        hidden={selectMode}
      >
        <ConversationActions
          messages={messages}
          onRegenerate={handleRegenerate}
          onNewChatRequested={onNewChatRequested}
          appendReplyAndSubmit={appendReplyAndSubmit}
        />
      </Box>
    </ComposerToolbar>
  );
}
