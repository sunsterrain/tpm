import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { ModelPicker, ConversationActions } from "../../ChatPage.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { EnabledPlugins } from "../EnabledPlugins.jsx";
import { Box } from "../../components/ui/Box.jsx";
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
    <WrappingRow
      inert={inert}
      align="center"
      justify="between"
      gapX="4"
      gapY="1"
      pb="1"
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
    </WrappingRow>
  );
}
