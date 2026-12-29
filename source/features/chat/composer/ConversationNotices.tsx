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
import { ContextLengthLimitButton } from "../../models/ContextLengthLimitButton.tsx";
import { ApiKeyProviders } from "../../providers/ApiKeyProviders.tsx";

import { ContinueChatButton } from "../ui/ContinueChatButton.tsx";

import { PluginSignInPrompt } from "./PluginSignInPrompt.tsx";
import { SearchKeywordList } from "./SearchKeywordList.tsx";

import { PrimaryPillButton } from "../ui/PrimaryPillButton.tsx";
import { ContinueResponseButton } from "./ContinueResponseButton.tsx";
import { ResponseErrorNotice } from "./ResponseErrorNotice.tsx";
import { Button } from "../../../shared/ui/Button.tsx";

/** Shown under the example chat, with a button to start a real one. */
function ExampleChatNotice({ onNewChatRequested }: { onNewChatRequested: () => void }) {
  return (
    <div className="text-center my-8">
      <hr className="my-10" />
      <div className="text-sm text-gray-500">
        <Trans id="This is an example chat for demonstration purposes" />
      </div>
      <div className="text-center my-4">
        <Button
          variant="primary"
          className="rounded-full font-medium inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-base px-4 py-2"
          data-element-id="chat-start-new-chat-button"
          onClick={() => onNewChatRequested()}
          type="submit"
        >
          <span>→</span>
          <span>
            <Trans id="Start a new chat" />
          </span>
        </Button>
      </div>
    </div>
  );
}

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
        <div className="text-xs text-end pt-4 text-orange-500 pe-4 italic">
          <div>
            <Trans
              id="The custom model used for this chat is currently not available on your device. The default model <0>{0}</0> will be used for future messages of this chat."
              values={{
                0: modelInfo.title || modelInfo.modelID,
              }}
              components={{
                0: <b />,
              }}
            />
          </div>
        </div>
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
        <div className="ps-14 pe-4">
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
              <Trans id="Continue" />
            </span>
          </ContinueChatButton>
        </div>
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
