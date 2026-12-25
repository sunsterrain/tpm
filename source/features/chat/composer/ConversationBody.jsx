import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { TypingMindLogoHeading } from "../../../shared/ui/TypingMindLogoHeading.jsx";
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
import { GrayNote } from "../../../shared/ui/common/GrayNote.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { BoldCenteredError } from "../../../shared/ui/layout/BoldCenteredError.jsx";
import { ContinueChatButton } from "../../../shared/ui/buttons/ContinueChatButton.jsx";
import { PrimaryPillButton } from "../../../shared/ui/buttons/PrimaryPillButton.jsx";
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

export function ConversationBody({
  chatMessagesScrollerRef: divRef,
  isTemporaryChat,
  fallbackCharacter,
  isNewChat,
  customBrandSection,
  align,
  welcomeMessage,
  showWelcomeMessage,
  contentWidth,
  chatFeatures,
  orgForcedCharacter,
  systemCharacters,
  persisted,
  onNewChatRequested,
  selectCharacter,
  setOpenCharacterList,
  messages,
  allowResetCharacter,
  router,
  clearErrors,
  allPlugins,
  responseModels,
  memories,
  setModel,
  fallbackModel,
  initialChatSystemMessage,
  setIsOpen,
  results,
  getWelcomeMessages,
  renderAvatar,
  modelInfo: t_2,
  handleWebSearchSourcesClick,
  dy,
  fontSize2: fontSize,
  showOpenInCodePen,
  messageHistoryRef,
  loading,
  deltaMessage,
  installedModels,
  edittingIndex,
  messageIndex,
  searchTarget,
  showPlayButton,
  pinArtifacts,
  artifactVersions,
  showKnowledgeBaseResults,
  assistantTitle,
  selectMode,
  selectedMessageUUIDs,
  setSelectedMessageUUIDs,
  canSelectMessages,
  handleExit,
  getGeneratorByResponseID,
  getModelInfo,
  findCharacterByID,
  lookupPluginByCallParam,
  handleDeleteMessage,
  handleEditMessage,
  handlePinMessage,
  handleDeleteResponseItem,
  handleAddFinalizeResponseClicked,
  handleAddNewResponseClicked,
  handleResponseReplied,
  handleForkChat,
  onSpeechSettingClick,
  handleRegenerateMessage,
  handleRegenerateResponseMessage,
  handleSetMessageThreadIndex,
  handleExcludeFromContext,
  handleToolCallClick,
  getToolResultMessage,
  handleShowResponseInfo,
  isChatFeatureEnabledResult,
  setPrimaryResponse,
  selectArtifact,
  setPinArtifacts,
  isAnonymousUser,
  shareArtifact,
  composerContainerRef,
  plugin,
  setPlugin,
  getMainResponse,
  skippedMessagesCount,
  searchEngine,
  checkIsExampleChat,
  useClientSideModel,
  handleCompleted,
  content,
  canContinueResponse,
  ensureReadyToSend,
  ensureLicensedFeatures,
  message,
  appendReplyAndSubmit,
  errorText,
  isProviderConfigured,
  isLicenseRequired,
  usesManagedKeysOnly,
  modelInfo2: modelInfo,
  agentErrorType,
  os,
  handleRegenerate,
  setOpenBuy,
  count,
}) {
  return (
    <ChatSpaceMiddlePartSection ref={divRef} data-element-id="chat-space-middle-part">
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
                  customBrandSection(align)
                ) : (
                  <TypingMindLogoHeading align={align} />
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
            onOpenDetails={() => setModel(fallbackModel || true)}
          />
        ) : null}
        {initialChatSystemMessage ? (
          <Row px="6" justify="center" align="none">
            <ChatInitialContextButton
              data-element-id="chat-initial-context-button"
              onClick={() => setIsOpen(true)}
            >
              <CheckIcon className="text-green-500" />
              <span>
                <Trans id="BjFC8p" /* Initial Context Applied */ />
              </span>
            </ChatInitialContextButton>
          </Row>
        ) : null}
        {results.length ? (
          <Stack
            mx="auto"
            style={{
              maxWidth: contentWidth,
            }}
          >
            <DynamicContextResultsExpandButton results={results} />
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
                  modelLabel={`${t_2.title} (${t_2.modelID})`}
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
                  audioEnabled={dy}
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
          modelInfo={t_2}
          renderAvatar={renderAvatar}
          character={fallbackCharacter}
          allPlugins={allPlugins}
          installedModels={installedModels}
          chatScrollerRef={divRef}
          chatFeatures={chatFeatures}
          edittingIndex={edittingIndex}
          highlightedMessageIndex={messageIndex}
          matchedResponseID={searchTarget?.matchedResponseID}
          showPlayButton={showPlayButton}
          audioEnabled={dy}
          artifactsPinned={pinArtifacts}
          artifactVersions={artifactVersions}
          showKnowledgeBaseResults={showKnowledgeBaseResults}
          showOpenInCodePen={showOpenInCodePen}
          assistantTitle={assistantTitle}
          selectMode={selectMode}
          selectedMessageUUIDs={selectedMessageUUIDs}
          setSelectedMessageUUIDs={setSelectedMessageUUIDs}
          onToggleSelectMode={canSelectMessages ? handleExit : undefined}
          getGeneratorByResponseID={getGeneratorByResponseID}
          getModelInfo={getModelInfo}
          findCharacterByID={findCharacterByID}
          lookupPluginByCallParam={lookupPluginByCallParam}
          onDeleteMessage={handleDeleteMessage}
          onEditMessage={handleEditMessage}
          onPinMessage={handlePinMessage}
          onDeleteResponseItem={handleDeleteResponseItem}
          onAddFinalizeResponseClicked={handleAddFinalizeResponseClicked}
          onAddNewResponseClicked={handleAddNewResponseClicked}
          onResponseReplied={handleResponseReplied}
          onWebSearchSourcesClick={handleWebSearchSourcesClick}
          onForkChat={handleForkChat}
          onSpeechSettingClick={onSpeechSettingClick}
          onRegenerateMessage={handleRegenerateMessage}
          onRegenerateResponseMessage={handleRegenerateResponseMessage}
          onSetMessageThreadIndex={handleSetMessageThreadIndex}
          onExcludeFromContext={handleExcludeFromContext}
          onToolCallClick={handleToolCallClick}
          getToolResultMessage={getToolResultMessage}
          onShowResponseInfo={handleShowResponseInfo}
          showMultiResponseInfo={isChatFeatureEnabledResult}
          setPrimaryResponse={setPrimaryResponse}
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
        {plugin ? (
          <Stack px="4">
            <DismissPluginAuthenticationSection>
              <button
                data-element-id="chat-plugin-auth-dismiss-button"
                className="absolute end-2 top-2"
                aria-label={i18n._({
                  id: "UM7E_l" /* Dismiss plugin authentication */,
                })}
                onClick={() => setPlugin(null)}
              >
                <ReactIconsFiveGlyphPack_t className="w-6 h-6 text-gray-500 hover:opacity-50" />
              </button>
              <Row justify="start" gap="4" mb="2">
                <PluginIcon size="regular" plugin={plugin} />
                <Stack weight="bold">
                  <Trans
                    id="J_hVSQ"
                    /* {0} */ values={{
                      0: plugin.title,
                    }}
                  />
                </Stack>
              </Row>
              <PluginOAuthAuthentication
                onAuthenticated={() => {
                  setPlugin(null);
                  getMainResponse(messages);
                }}
                plugin={plugin}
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
        {!loading && t_2.isUsingFallbackModel ? (
          <CustomModelMissingNotice>
            <div>
              <Trans
                id="CH5FaG"
                /* The custom model used for this chat is currently not available on your device. The default... */ values={{
                  0: t_2.title || t_2.modelID,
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
            <GrayNote>
              <Trans id="vBSaD3" /* This is an example chat for demonstration purposes */ />
            </GrayNote>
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
          <ApiKeyProviders providerID={t_2.providerID} onCompleted={handleCompleted} />
        ) : null}
        {messages.length &&
        !loading &&
        !content &&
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
                const inlineCharacterInfo = message.inlineCharacterInfo;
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
        {errorText ? (
          <Stack mt="4">
            <BoldCenteredError px="4" weight="medium">
              {errorText}
            </BoldCenteredError>
            {messages.length && isProviderConfigured && !isLicenseRequired ? (
              <Stack textAlign="center" my="4">
                {!usesManagedKeysOnly && modelInfo ? (
                  <CorsErrorEnableProxyButton modelID={modelInfo?.modelID} modelInfo={t_2} />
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
                      os();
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
                    onClick={handleRegenerate}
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
          paddingBottom: count || "100vh",
        }}
      />
    </ChatSpaceMiddlePartSection>
  );
}
