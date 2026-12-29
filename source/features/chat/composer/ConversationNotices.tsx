import { Box } from "../../../shared/ui/Box.tsx";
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
import { CustomModelMissingNotice } from "./ConversationBodyElements.tsx";
import { PluginSignInPrompt } from "./PluginSignInPrompt.tsx";
import { SearchKeywordList } from "./SearchKeywordList.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { PrimaryPillButton } from "../ui/PrimaryPillButton.tsx";
import { ContinueResponseButton } from "./ContinueResponseButton.tsx";
import { ResponseErrorNotice } from "./ResponseErrorNotice.tsx";

/** Shown under the example chat, with a button to start a real one. */
function ExampleChatNotice({ onNewChatRequested }: { onNewChatRequested: () => void }) {
  return (
    <Stack textAlign="center" my="8">
      <Box as="hr" my="10" />
      <Text as="div" scale="sm" tone="captionGray">
        <Trans id="vBSaD3" /* This is an example chat for demonstration purposes */ />
      </Text>
      <Stack textAlign="center" my="4">
        <PrimaryPillButton
          data-element-id="chat-start-new-chat-button"
          onClick={() => onNewChatRequested()}
          type="submit"
          weight="medium"
        >
          <span>→</span>
          <span>
            <Trans id="vPF04k" /* Start a new chat */ />
          </span>
        </PrimaryPillButton>
      </Stack>
    </Stack>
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
