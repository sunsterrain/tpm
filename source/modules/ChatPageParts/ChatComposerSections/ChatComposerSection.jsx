import {
  joinClassNames4,
  ModelPicker,
  ConversationActions,
} from "../../ChatPage.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { EnabledPlugins } from "../EnabledPlugins.jsx";
export function ChatComposerSection({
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
  isMissing10,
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
    <div
      inert={inert}
      className={joinClassNames4(
        "pb-1 flex flex-wrap items-center gap-x-4 gap-y-1 justify-between",
        inert ? "opacity-50 grayscale" : "",
      )}
    >
      {isChatFeatureEnabled("modelSettings", chatFeatures) ||
      isChatFeatureEnabled("usePlugins", chatFeatures) ? (
        <Stack layout="row" align="center" gap="1">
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
        </Stack>
      ) : null}
      <div
        className={joinClassNames4(
          "transition-all ms-auto shrink-0",
          isMissing10 || loading || -1 !== edittingIndex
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
    </div>
  );
}
