import { Box } from "../../../shared/ui/Box.jsx";
import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useMessageActions,
  useChatPanels,
} from "./context/composerContexts.ts";

import { getToolCallsFromMessage } from "../conversation/messages.ts";
import { Trans } from "@lingui/react";
import { ContextLengthLimitButton } from "../../models/ContextLengthLimitButton.jsx";
import { ApiKeyProviders } from "../../providers/ApiKeyProviders.jsx";

import { ContinueChatButton } from "../ui/ContinueChatButton.jsx";
import { CustomModelMissingNotice } from "./ConversationBodyElements.jsx";
import { PluginSignInPrompt } from "./PluginSignInPrompt.jsx";
import { SearchKeywordList } from "./SearchKeywordList.jsx";
import { ExampleChatNotice } from "./ExampleChatNotice.jsx";
import { ContinueResponseButton } from "./ContinueResponseButton.jsx";
import { ResponseErrorNotice } from "./ResponseErrorNotice.jsx";

/** Notices and buttons below the last message. */
export function ConversationNotices() {
  const { pluginNeedingSignIn, setPluginNeedingSignIn } = useChatPanels();
  const { getMainResponse, markCompleted, regenerateLastMessage } = useMessageActions();
  const {
    messages,
    skippedMessagesCount,
    loading,
    checkIsExampleChat,
    streamedContent,
    canContinueResponse,
    lastMessage,
    agentErrorText,
    agentError,
    agentErrorType,
  } = useChatSession();
  const { fallbackModel, modelInfo, clearCharacter, fallbackCharacter } = useComposerModel();
  const { searchEngine, useClientSideModel, isLicenseRequired, usesManagedKeysOnly } =
    useWorkspaceOptions();
  const { onNewChatRequested, setOpenBuy } = useChatPageActions();
  const {
    ensureReadyToSend,
    ensureLicensedFeatures,
    appendReplyAndSubmit,
    isProviderConfigured,
    clearErrors,
  } = useComposerDraft();

  return (
    <>
      {pluginNeedingSignIn ? (
        <PluginSignInPrompt
          setPluginNeedingSignIn={setPluginNeedingSignIn}
          pluginNeedingSignIn={pluginNeedingSignIn}
          getMainResponse={getMainResponse}
          messages={messages}
        />
      ) : null}
      {skippedMessagesCount > 0 ? (
        <ContextLengthLimitButton
          skippedMessagesCount={skippedMessagesCount}
          model={fallbackModel}
        />
      ) : null}
      {!loading && modelInfo.isUsingFallbackModel ? (
        <CustomModelMissingNotice>
          <div>
            <Trans
              id="CH5FaG"
              /* The custom model used for this chat is currently not available on your device. The default... */ values={{
                0: modelInfo.title || modelInfo.modelID,
              }}
              components={{
                0: <b />,
              }}
            />
          </div>
        </CustomModelMissingNotice>
      ) : null}
      {!loading && messages[messages.length - 1]?.keywords?.length ? (
        <SearchKeywordList messages={messages} searchEngine={searchEngine} />
      ) : null}
      {checkIsExampleChat() ? <ExampleChatNotice onNewChatRequested={onNewChatRequested} /> : null}
      {useClientSideModel && !checkIsExampleChat() ? (
        <ApiKeyProviders providerID={modelInfo.providerID} onCompleted={markCompleted} />
      ) : null}
      {messages.length &&
      !loading &&
      !streamedContent &&
      getToolCallsFromMessage(messages[messages.length - 1])?.length ? (
        <Box ps="14" pe="4">
          <ContinueChatButton
            data-element-id="chat-continue-button"
            theme="slate"
            size="size10"
            onClick={() => {
              getMainResponse(messages);
            }}
            type="submit"
            disabled={loading}
          >
            {"→ "}
            <span>
              <Trans id="xGVfLh" /* Continue */ />
            </span>
          </ContinueChatButton>
        </Box>
      ) : null}
      {canContinueResponse ? (
        <ContinueResponseButton
          ensureReadyToSend={ensureReadyToSend}
          ensureLicensedFeatures={ensureLicensedFeatures}
          lastMessage={lastMessage}
          appendReplyAndSubmit={appendReplyAndSubmit}
          loading={loading}
        />
      ) : null}
      {agentErrorText ? (
        <ResponseErrorNotice
          agentErrorText={agentErrorText}
          messages={messages}
          isProviderConfigured={isProviderConfigured}
          isLicenseRequired={isLicenseRequired}
          usesManagedKeysOnly={usesManagedKeysOnly}
          agentError={agentError}
          modelInfo={modelInfo}
          agentErrorType={agentErrorType}
          getMainResponse={getMainResponse}
          loading={loading}
          clearErrors={clearErrors}
          clearCharacter={clearCharacter}
          fallbackCharacter={fallbackCharacter}
          regenerateLastMessage={regenerateLastMessage}
          setOpenBuy={setOpenBuy}
        />
      ) : null}
    </>
  );
}
