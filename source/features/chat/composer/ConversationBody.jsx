import { Text } from "../../../shared/ui/Text.jsx";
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
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { TypingMindLogoHeading } from "../ui/TypingMindLogoHeading.jsx";
import { GoogleSearchIcon } from "../../plugins/GoogleSearchIcon.jsx";
import { DuckDuckGoSearchIcon } from "../../plugins/DuckDuckGoSearchIcon.jsx";
import { BraveSearchIcon } from "../../plugins/BraveSearchIcon.jsx";
import { MemoizedMessageHistory } from "../ChatPage.jsx";
import { GiftIcon } from "../../../shared/icons/ReactIconsMediumPack.js";
import { RefreshIcon } from "../../../shared/icons/ReactIconsSevenGlyphPack.js";
import { PluginOAuthAuthentication } from "../../plugins/PluginOAuthAuthentication.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { CloseIcon as ReactIconsFiveGlyphPack_t } from "../../../shared/icons/ReactIconsFiveGlyphPack.js";
import { ConversationMessages } from "../conversation/blocks/ConversationMessages.jsx";
import { getToolCallsFromMessage } from "../conversation/messages.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../conversation/MessageRendering.js";
import { MathRenderer } from "../../../shared/ui/MathRenderer.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { PinnedCharacters } from "../../agents/PinnedCharacters.jsx";
import { CurrentCharacter } from "../../agents/CurrentCharacter.jsx";
import { DynamicContextResultsExpandButton } from "../../agents/DynamicContextResultsExpandButton.jsx";
import { ContextLengthLimitButton } from "../../models/ContextLengthLimitButton.jsx";
import { BingSearchIcon } from "../../plugins/BingSearchIcon.jsx";
import { FallbackSearchIcon } from "../../plugins/FallbackSearchIcon.jsx";
import { ApiKeyProviders } from "../../providers/ApiKeyProviders.jsx";
import * as Lodash from "lodash";
import { CorsErrorEnableProxyButton } from "../../providers/CorsErrorEnableProxyButton.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { BoldCenteredError } from "../../../shared/ui/layout/BoldCenteredError.jsx";
import { ContinueChatButton } from "../ui/ContinueChatButton.jsx";
import { PrimaryPillButton } from "../ui/PrimaryPillButton.jsx";
import {
  ChatErrorBuyLicenseButton,
  ChatInitialContextButton,
  ChatSearchKeywordButton,
  ChatSpaceMiddlePartSection,
  ConversationActionsRow,
  CustomModelMissingNotice,
  DismissPluginAuthenticationSection,
  TemporaryChatSection,
  WelcomeMessageColumn,
} from "./ConversationBodyElements.jsx";

export function ConversationBody() {
  const {
    allPlugins,
    allowResetCharacter,
    chatFeatures,
    customBrandSection,
    isLicenseRequired,
    isAnonymousUser,
    orgForcedCharacter,
    systemCharacters,
    showWelcomeMessage,
    welcomeMessage,
    initialChatSystemMessage,
    installedModels,
    useClientSideModel,
    canShowMultiResponseInfo,
    usesManagedKeysOnly,
    showOpenInCodePen,
    showPlayButton,
    showKnowledgeBaseResults,
    isTextToSpeechEnabled,
    fontSize,
    contentWidth,
    logoAlign,
    searchEngine,
  } = useWorkspaceOptions();
  const { onNewChatRequested, onSpeechSettingClick, setOpenBuy, setOpenCharacterList, router } =
    useChatPageActions();
  const {
    messages,
    lastMessage,
    deltaMessage,
    streamedContent,
    loading,
    agentError,
    agentErrorType,
    agentErrorText,
    isNewChat,
    persisted,
    isTemporaryChat,
    canContinueResponse,
    searchTarget,
    highlightedMessageIndex,
    skippedMessagesCount,
    lastMessageMinHeight,
    messageHistoryRef,
    chatMessagesScrollerRef,
    composerContainerRef,
    checkIsExampleChat,
    contextResults,
  } = useChatSession();
  const {
    assistantTitle,
    fallbackCharacter,
    clearCharacter,
    findCharacterByID,
    modelInfo,
    fallbackModel,
    getModelInfo,
    responseModels,
    selectCharacter,
    lookupPluginByCallParam,
    memories,
  } = useComposerModel();
  const {
    editingIndex,
    appendReplyAndSubmit,
    ensureReadyToSend,
    ensureLicensedFeatures,
    clearErrors,
    isProviderConfigured,
  } = useComposerDraft();
  const {
    startEditingMessage,
    togglePinnedMessage,
    deleteMessage,
    regenerateMessage,
    excludeFromContext,
    setMessageThreadIndex,
    openToolCall,
    showResponseInfo,
    markCompleted,
    getWelcomeMessages,
    getMainResponse,
    getToolResultMessage,
    regenerateLastMessage,
    handleWebSearchSourcesClick,
    renderAvatar,
    choosePrimaryResponse,
    combineResponses,
    addModelResponse,
    replyToResponse,
    regenerateResponseReply,
    removeResponseItem,
    getActiveGenerator,
    forkChat,
    shareArtifact,
  } = useMessageActions();
  const {
    selectMode,
    canSelectMessages,
    toggleSelectMode,
    selectedMessageUUIDs,
    setSelectedMessageUUIDs,
  } = useMessageSelection();
  const {
    artifactVersions,
    selectArtifact,
    pinArtifacts,
    setPinArtifacts,
    setIsModelSettingsDialogOpen,
    setModelInfoDialogModel,
    pluginNeedingSignIn,
    setPluginNeedingSignIn,
  } = useChatPanels();

  return (
    <ChatSpaceMiddlePartSection
      ref={chatMessagesScrollerRef}
      data-element-id="chat-space-middle-part"
    >
      <Stack padding="4" position="relative" className="dynamic-chat-content-container">
        {isTemporaryChat ? (
          <Stack mx="auto" padding="4" textAlign="center">
            <TemporaryChatSection>
              <Trans id="fcu9l_" /* Temporary Chat */ />
            </TemporaryChatSection>
            <Stack mt="2" tone="captionGray" textSize="sm">
              <Trans id="NXJNUg" /* This chat won't appear in your history */ />
            </Stack>
          </Stack>
        ) : (
          <>
            {fallbackCharacter || !isNewChat ? null : (
              <>
                {customBrandSection ? (
                  customBrandSection(logoAlign)
                ) : (
                  <TypingMindLogoHeading align={logoAlign} />
                )}
                {welcomeMessage && isNewChat && showWelcomeMessage && (
                  <Row maxWidth="full" justify="center" align="none">
                    <WelcomeMessageColumn
                      style={{
                        maxWidth: contentWidth,
                      }}
                    >
                      <MathRenderer
                        remarkPlugins={REMARK_PLUGINS}
                        rehypePlugins={REHYPE_PLUGINS}
                        components={MARKDOWN_COMPONENTS}
                      >
                        {welcomeMessage}
                      </MathRenderer>
                    </WelcomeMessageColumn>
                  </Row>
                )}
              </>
            )}
          </>
        )}
        {isNewChat &&
        !fallbackCharacter &&
        isChatFeatureEnabled("pickCharacters", chatFeatures) &&
        !orgForcedCharacter ? (
          <PinnedCharacters
            systemCharacters={systemCharacters}
            onCharacterSelected={(event) => {
              if (isNewChat && !persisted) {
                onNewChatRequested({
                  character: event,
                });
              } else if (isNewChat && persisted) {
                selectCharacter(event);
              }
            }}
            onOpen={() => setOpenCharacterList(true)}
            showDefaultCharacters={isChatFeatureEnabled("defaultCharacters", chatFeatures)}
            allowOpen={
              isChatFeatureEnabled("pickCharacters", chatFeatures) &&
              isChatFeatureEnabled("navBar", chatFeatures)
            }
          />
        ) : null}
        {fallbackCharacter ? (
          <CurrentCharacter
            showResetButtons={messages.length === 0 && allowResetCharacter}
            onReset={() => {
              if (isNewChat && !persisted) {
                onNewChatRequested();
              } else if (isNewChat && persisted) {
                selectCharacter(null);
              }
              const uRL = new URL(window.location.href);
              if (uRL.searchParams.has("agent")) {
                router.replace(uRL.pathname);
              }
            }}
            onChange={() => {
              setOpenCharacterList(true);
              clearErrors();
            }}
            allowChange={
              isChatFeatureEnabled("pickCharacters", chatFeatures) &&
              isChatFeatureEnabled("navBar", chatFeatures)
            }
            character={fallbackCharacter}
            installedPlugins={allPlugins}
            responseModels={responseModels}
            showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
            memories={memories}
            compact={messages.length > 0}
            contentWidth={contentWidth}
            onOpenDetails={() => setModelInfoDialogModel(fallbackModel || true)}
          />
        ) : null}
        {initialChatSystemMessage ? (
          <Row px="6" justify="center" align="none">
            <ChatInitialContextButton
              data-element-id="chat-initial-context-button"
              onClick={() => setIsModelSettingsDialogOpen(true)}
            >
              <CheckIcon className="text-green-500" />
              <span>
                <Trans id="BjFC8p" /* Initial Context Applied */ />
              </span>
            </ChatInitialContextButton>
          </Row>
        ) : null}
        {contextResults.length ? (
          <Stack
            mx="auto"
            style={{
              maxWidth: contentWidth,
            }}
          >
            <DynamicContextResultsExpandButton results={contextResults} />
          </Stack>
        ) : null}
        {messages.length === 0 && getWelcomeMessages().length
          ? getWelcomeMessages().map((welcomeMessage, index) => (
              <Stack
                rounded="lg"
                px="4"
                className={joinClassNames()}
                key={"prefillMessage-" + welcomeMessage.type + "-" + index}
              >
                <ConversationMessages
                  defaultShowAudio={false}
                  renderAvatar={renderAvatar}
                  modelLabel={`${modelInfo.title} (${modelInfo.modelID})`}
                  showActions={false}
                  message={{
                    role: "assistant",
                    model: fallbackModel,
                    content: welcomeMessage.content,
                    type: welcomeMessage.type,
                    uuid: welcomeMessage.uuid,
                  }}
                  onWebSearchSourcesClick={handleWebSearchSourcesClick}
                  animateCharacters={true}
                  audioEnabled={isTextToSpeechEnabled}
                  fontSize={fontSize}
                  contentWidth={contentWidth}
                  showOpenInCodePen={showOpenInCodePen}
                />
              </Stack>
            ))
          : null}
        <MemoizedMessageHistory
          ref={messageHistoryRef}
          messages={messages}
          loading={loading}
          deltaMessage={deltaMessage}
          model={fallbackModel}
          modelInfo={modelInfo}
          renderAvatar={renderAvatar}
          character={fallbackCharacter}
          allPlugins={allPlugins}
          installedModels={installedModels}
          chatScrollerRef={chatMessagesScrollerRef}
          chatFeatures={chatFeatures}
          editingIndex={editingIndex}
          highlightedMessageIndex={highlightedMessageIndex}
          matchedResponseID={searchTarget?.matchedResponseID}
          showPlayButton={showPlayButton}
          audioEnabled={isTextToSpeechEnabled}
          artifactsPinned={pinArtifacts}
          artifactVersions={artifactVersions}
          showKnowledgeBaseResults={showKnowledgeBaseResults}
          showOpenInCodePen={showOpenInCodePen}
          assistantTitle={assistantTitle}
          selectMode={selectMode}
          selectedMessageUUIDs={selectedMessageUUIDs}
          setSelectedMessageUUIDs={setSelectedMessageUUIDs}
          onToggleSelectMode={canSelectMessages ? toggleSelectMode : undefined}
          getGeneratorByResponseID={getActiveGenerator}
          getModelInfo={getModelInfo}
          findCharacterByID={findCharacterByID}
          lookupPluginByCallParam={lookupPluginByCallParam}
          onDeleteMessage={deleteMessage}
          onEditMessage={startEditingMessage}
          onPinMessage={togglePinnedMessage}
          onDeleteResponseItem={removeResponseItem}
          onAddFinalizeResponseClicked={combineResponses}
          onAddNewResponseClicked={addModelResponse}
          onResponseReplied={replyToResponse}
          onWebSearchSourcesClick={handleWebSearchSourcesClick}
          onForkChat={forkChat}
          onSpeechSettingClick={onSpeechSettingClick}
          onRegenerateMessage={regenerateMessage}
          onRegenerateResponseMessage={regenerateResponseReply}
          onSetMessageThreadIndex={setMessageThreadIndex}
          onExcludeFromContext={excludeFromContext}
          onToolCallClick={openToolCall}
          getToolResultMessage={getToolResultMessage}
          onShowResponseInfo={showResponseInfo}
          showMultiResponseInfo={canShowMultiResponseInfo}
          setPrimaryResponse={choosePrimaryResponse}
          selectArtifact={selectArtifact}
          setArtifactsPinned={setPinArtifacts}
          onShareArtifact={isAnonymousUser ? undefined : shareArtifact}
        />
      </Stack>
      <Stack
        ref={composerContainerRef}
        className="post-message-content"
        position="relative"
        mx="auto"
        style={{
          maxWidth: contentWidth,
        }}
      >
        {pluginNeedingSignIn ? (
          <Stack px="4">
            <DismissPluginAuthenticationSection>
              <button
                data-element-id="chat-plugin-auth-dismiss-button"
                className="absolute end-2 top-2"
                aria-label={i18n._({
                  id: "UM7E_l" /* Dismiss plugin authentication */,
                })}
                onClick={() => setPluginNeedingSignIn(null)}
              >
                <ReactIconsFiveGlyphPack_t className="w-6 h-6 text-gray-500 hover:opacity-50" />
              </button>
              <Row justify="start" gap="4" mb="2">
                <PluginIcon size="regular" plugin={pluginNeedingSignIn} />
                <Stack weight="bold">
                  <Trans
                    id="J_hVSQ"
                    /* {0} */ values={{
                      0: pluginNeedingSignIn.title,
                    }}
                  />
                </Stack>
              </Row>
              <PluginOAuthAuthentication
                onAuthenticated={() => {
                  setPluginNeedingSignIn(null);
                  getMainResponse(messages);
                }}
                plugin={pluginNeedingSignIn}
              />
            </DismissPluginAuthenticationSection>
          </Stack>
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
          <Stack textAlign="center" my="4">
            <Stack textSize="xs" weight="semibold" my="2">
              <Trans id="50DcYA" /* Search on the internet: */ />
            </Stack>
            <ConversationActionsRow>
              {messages[messages.length - 1]?.keywords?.map((keyword, index) => (
                <ChatSearchKeywordButton
                  data-element-id="chat-search-keyword-button"
                  data-element-key={keyword}
                  onClick={(event) => {
                    const uRL = new URL(
                      searchEngine === "ddg"
                        ? "https://duckduckgo.com"
                        : searchEngine === "bing"
                          ? "https://www.bing.com/search"
                          : searchEngine === "brave"
                            ? "https://search.brave.com/search"
                            : searchEngine === "google"
                              ? "https://www.google.com/search"
                              : searchEngine,
                    );
                    uRL.searchParams.append("q", keyword);
                    const screenX = event.screenX;
                    const screenY = event.screenY;
                    window.open(
                      uRL,
                      "_blank",
                      `width=800,height=600,left=${screenX},top=${screenY}`,
                    );
                  }}
                  key={index}
                >
                  {searchEngine === "google" ? (
                    <GoogleSearchIcon className="w-4 h-4" />
                  ) : searchEngine === "ddg" ? (
                    <DuckDuckGoSearchIcon className="w-4 h-4" />
                  ) : searchEngine === "bing" ? (
                    <BingSearchIcon className="w-4 h-4" />
                  ) : searchEngine === "brave" ? (
                    <BraveSearchIcon className="w-4 h-4" />
                  ) : (
                    <FallbackSearchIcon className="w-4 h-4" />
                  )}
                  <span>{keyword}</span>
                </ChatSearchKeywordButton>
              ))}
            </ConversationActionsRow>
          </Stack>
        ) : null}
        {checkIsExampleChat() ? (
          <Stack textAlign="center" my="8">
            <hr className="my-10" />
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
        ) : null}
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
                <Trans id="xGVfLh" /* Continue */ />
              </span>
            </ContinueChatButton>
          </div>
        ) : null}
        {canContinueResponse ? (
          <div className="ps-14 pe-4">
            <ContinueChatButton
              data-element-id="chat-continue-cutoff-button"
              theme="slate"
              size="size10"
              onClick={() => {
                if (!ensureReadyToSend() || !ensureLicensedFeatures()) return;
                const inlineCharacterInfo = lastMessage.inlineCharacterInfo;
                appendReplyAndSubmit({
                  role: "user",
                  content: [
                    {
                      type: "text",
                      text: "Continue",
                    },
                  ],
                  ...(inlineCharacterInfo
                    ? {
                        inlineCharacterInfo: Lodash.default.pick(inlineCharacterInfo, [
                          "id",
                          "title",
                        ]),
                      }
                    : {}),
                });
              }}
              type="submit"
              disabled={loading}
            >
              {"→ "}
              <span>
                <Trans id="xGVfLh" /* Continue */ />
              </span>
            </ContinueChatButton>
          </div>
        ) : null}
        {agentErrorText ? (
          <Stack mt="4">
            <BoldCenteredError px="4" weight="medium">
              {agentErrorText}
            </BoldCenteredError>
            {messages.length && isProviderConfigured && !isLicenseRequired ? (
              <Stack textAlign="center" my="4">
                {!usesManagedKeysOnly && agentError ? (
                  <CorsErrorEnableProxyButton modelID={agentError?.modelID} modelInfo={modelInfo} />
                ) : null}
                {agentErrorType === "max_execution_reached" ? (
                  <PrimaryPillButton
                    data-element-id="chat-error-continue-button"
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
                  </PrimaryPillButton>
                ) : agentErrorType === "agent_not_found" ? (
                  <PrimaryPillButton
                    data-element-id="chat-error-remove-agent-button"
                    onClick={() => {
                      clearErrors();
                      clearCharacter();
                    }}
                    type="submit"
                    variant="danger"
                    disabled={loading}
                  >
                    <CloseIcon className="w-4 h-4" />
                    <span>
                      <Trans
                        id="V69Ifk"
                        /* Remove "{0}" from chat */ values={{
                          0: fallbackCharacter?.title,
                        }}
                      />
                    </span>
                  </PrimaryPillButton>
                ) : (
                  <PrimaryPillButton
                    data-element-id="chat-error-regenerate-button"
                    onClick={regenerateLastMessage}
                    type="submit"
                    disabled={loading}
                  >
                    <RefreshIcon className="w-4 h-4" />
                    <span>
                      <Trans id="6exX-8" /* Regenerate */ />
                    </span>
                  </PrimaryPillButton>
                )}
              </Stack>
            ) : null}
            {isLicenseRequired ? (
              <Stack textAlign="center" my="4">
                <ChatErrorBuyLicenseButton
                  data-element-id="chat-error-buy-license-button"
                  onClick={() => setOpenBuy(true)}
                  type="submit"
                >
                  <GiftIcon className="w-4 h-4" />
                  <span>
                    <Trans id="ldcOo7" /* Buy / Upgrade License */ />
                  </span>
                </ChatErrorBuyLicenseButton>
              </Stack>
            ) : null}
          </Stack>
        ) : null}
      </Stack>
      <div
        data-element-id="scroll-padding"
        style={{
          paddingBottom: lastMessageMinHeight || "100vh",
        }}
      />
    </ChatSpaceMiddlePartSection>
  );
}
