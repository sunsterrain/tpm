import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { ModelPicker, ConversationActions } from "../../ChatPage.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { EnabledPlugins } from "../EnabledPlugins.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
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
  isMissing10: isMissing,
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
      className={joinClassNames(inert ? "opacity-50 grayscale" : "")}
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
      <div
        className={joinClassNames(
          "transition-all ms-auto shrink-0",
          isMissing || loading || edittingIndex !== -1
            ? "opacity-0 pointer-events-none"
            : "opacity-100",
          selectMode ? "hidden" : "",
        )}
      >
        <ConversationActions
          messages={messages}
          onRegenerate={handleRegenerate}
          onNewChatRequested={onNewChatRequested}
          appendReplyAndSubmit={appendReplyAndSubmit}
        />
      </div>
    </WrappingRow>
  );
}
