import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import {
  TypingMindLogoHeading,
  MemoizedMessageHistory,
  GoogleSearchIcon,
  DuckDuckGoSearchIcon,
  BraveSearchIcon,
} from "../../ChatPage.jsx";
import { GiftIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { RefreshIcon } from "../../icons/ReactIconsSevenGlyphPack.jsx";
import { PluginOAuthAuthentication } from "../../plugins/PluginOAuthAuthentication.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { CloseIcon as ReactIconsFiveGlyphPack_t } from "../../icons/ReactIconsFiveGlyphPack.jsx";
import { ConversationMessages } from "../../MessageContent.jsx";
import {
  isChatFeatureEnabled,
  getToolCallsFromMessage,
} from "../../ChatUtilities.jsx";
import {
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
  MARKDOWN_COMPONENTS,
} from "../../MessageRendering.jsx";
import { MathRenderer } from "../../MathRenderer.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { PinnedCharacters } from "../PinnedCharacters.jsx";
import { CurrentCharacter } from "../CurrentCharacter.jsx";
import { DynamicContextResultsExpandButton } from "../DynamicContextResultsExpandButton.jsx";
import { ContextLengthLimitButton } from "../ContextLengthLimitButton.jsx";
import { BingSearchIcon } from "../BingSearchIcon.jsx";
import { FallbackSearchIcon } from "../FallbackSearchIcon.jsx";
import { ApiKeyProviders } from "../ApiKeyProviders.jsx";
import * as Lodash from "lodash";
import { CorsErrorEnableProxyButton } from "../CorsErrorEnableProxyButton.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { IconButton } from "../../components/ui/IconButton.jsx";
import { GrayNote } from "../../components/common/GrayNote.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Box } from "../../components/ui/Box.jsx";
export function ConversationBody({
  chatMessagesScrollerRef: divRef,
  isTemporaryChat,
  fallbackCharacter,
  isNewChat,
  customBrandSection,
  align,
  welcomeMessage,
  showWelcomeMessage,
  contentWidth3: contentWidth,
  chatFeatures,
  orgForcedCharacter,
  systemCharacters,
  persisted,
  onNewChatRequested,
  selectCharacter,
  setOpenCharacterList,
  messages,
  allowResetCharacter,
  router: r_2,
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
  _ViewlSRef,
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
  composerContainerRef: divRef6,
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
  isMissing,
  modelInfo2: modelInfo,
  agentErrorType,
  os,
  handleRegenerate,
  setOpenBuy,
  count,
}) {
  return (
    <Stack
      ref={divRef}
      data-element-id="chat-space-middle-part"
      growWide
      overflow="yAuto"
      extraClassName="overflow-x-hidden"
      fullWidth
      minHeightZero
      scrollbar
    >
      <Stack
        padding="4"
        position="relative"
        className="dynamic-chat-content-container"
      >
        {isTemporaryChat ? (
          <Stack mx="auto" padding="4" textAlign="center">
            <Stack
              tone="white"
              fill="black"
              px="4"
              py="1"
              rounded="full"
              weight="medium"
              fitWidth
              mx="auto"
            >
              <Trans id="fcu9l_" /* Temporary Chat */ />
            </Stack>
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
                    <Column
                      prose="small"
                      px="10"
                      mb="10"
                      extraClassName="org-welcome-message"
                      textAlign="center"
                      align="center"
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
                    </Column>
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
            showDefaultCharacters={isChatFeatureEnabled(
              "defaultCharacters",
              chatFeatures,
            )}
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
                r_2.replace(uRL.pathname);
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
            <IconButton
              data-element-id="chat-initial-context-button"
              onClick={() => setIsOpen(true)}
              rounded="md"
              layout="inlineRow"
              gap="2"
              scale="sm"
              cursor="pointer"
              tone="grayMuted"
              fill="grayLight"
              justify="start"
              className="hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <CheckIcon className="text-green-500" />
              <span>
                <Trans id="BjFC8p" /* Initial Context Applied */ />
              </span>
            </IconButton>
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
          ref={_ViewlSRef}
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
        ref={divRef6}
        className="post-message-content"
        position="relative"
        mx="auto"
        style={{
          maxWidth: contentWidth,
        }}
      >
        {plugin ? (
          <Stack px="4">
            <Stack
              position="relative"
              padding="4"
              textSize="sm"
              rounded="md"
              bordered
              tone="captionGray"
              line="medium"
              className="dark:border-gray-700"
            >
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
            </Stack>
          </Stack>
        ) : null}
        {skippedMessagesCount > 0 ? (
          <ContextLengthLimitButton
            skippedMessagesCount={skippedMessagesCount}
            model={fallbackModel}
          />
        ) : null}
        {!loading && t_2.isUsingFallbackModel ? (
          <Box
            textSize="xs"
            textAlign="end"
            pt="4"
            tone="warning"
            pe="4"
            italic
          >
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
          </Box>
        ) : null}
        {!loading && messages[messages.length - 1]?.keywords?.length ? (
          <Stack textAlign="center" my="4">
            <Stack textSize="xs" weight="semibold" my="2">
              <Trans id="50DcYA" /* Search on the internet: */ />
            </Stack>
            <Row align="start" justify="center" wrapItems gap="2" px="4">
              {messages[messages.length - 1]?.keywords?.map(
                (keyword, index) => (
                  <Button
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
                    rounded="full"
                    padding="cozy"
                    scale="xs"
                    border
                    line="medium"
                    className="hover:bg-gray-50"
                    layout="rowCenter"
                    gap="2"
                    extraClassName="dark:border-gray-500 dark:hover:bg-zinc-700"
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
                  </Button>
                ),
              )}
            </Row>
          </Stack>
        ) : null}
        {checkIsExampleChat() ? (
          <Stack textAlign="center" my="8">
            <hr className="my-10" />
            <GrayNote>
              <Trans
                id="vBSaD3" /* This is an example chat for demonstration purposes */
              />
            </GrayNote>
            <Stack textAlign="center" my="4">
              <Button
                data-element-id="chat-start-new-chat-button"
                onClick={() => onNewChatRequested()}
                type="submit"
                variant="primary"
                rounded="full"
                weight="medium"
                layout="inlineRow"
                gap="2"
                focusRing
                scale="base"
                padding="md"
              >
                <span>→</span>
                <span>
                  <Trans id="vPF04k" /* Start a new chat */ />
                </span>
              </Button>
            </Stack>
          </Stack>
        ) : null}
        {useClientSideModel && !checkIsExampleChat() ? (
          <ApiKeyProviders
            providerID={t_2.providerID}
            onCompleted={handleCompleted}
          />
        ) : null}
        {messages.length &&
        !loading &&
        !content &&
        getToolCallsFromMessage(messages[messages.length - 1])?.length ? (
          <div className="ps-14 pe-4">
            <ThemedButton
              data-element-id="chat-continue-button"
              theme="slate"
              size="size10"
              onClick={() => {
                getMainResponse(messages);
              }}
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
              disabled={loading}
            >
              {"→ "}
              <span>
                <Trans id="xGVfLh" /* Continue */ />
              </span>
            </ThemedButton>
          </div>
        ) : null}
        {canContinueResponse ? (
          <div className="ps-14 pe-4">
            <ThemedButton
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
                        inlineCharacterInfo: Lodash.default.pick(
                          inlineCharacterInfo,
                          ["id", "title"],
                        ),
                      }
                    : {}),
                });
              }}
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
              disabled={loading}
            >
              {"→ "}
              <span>
                <Trans id="xGVfLh" /* Continue */ />
              </span>
            </ThemedButton>
          </div>
        ) : null}
        {errorText ? (
          <Stack mt="4">
            <Stack
              tone="error"
              textAlign="center"
              textSize="sm"
              px="4"
              weight="medium"
            >
              {errorText}
            </Stack>
            {messages.length && isProviderConfigured && !isLicenseRequired ? (
              <Stack textAlign="center" my="4">
                {!isMissing && modelInfo ? (
                  <CorsErrorEnableProxyButton
                    modelID={modelInfo?.modelID}
                    modelInfo={t_2}
                  />
                ) : null}
                {agentErrorType === "max_execution_reached" ? (
                  <Button
                    data-element-id="chat-error-continue-button"
                    onClick={() => {
                      getMainResponse(messages);
                    }}
                    type="submit"
                    variant="primary"
                    rounded="full"
                    weight="semibold"
                    layout="inlineRow"
                    gap="2"
                    focusRing
                    scale="base"
                    padding="md"
                    disabled={loading}
                  >
                    {"→ "}
                    <span>
                      <Trans id="xGVfLh" /* Continue */ />
                    </span>
                  </Button>
                ) : agentErrorType === "agent_not_found" ? (
                  <Button
                    data-element-id="chat-error-remove-agent-button"
                    onClick={() => {
                      clearErrors();
                      os();
                    }}
                    type="submit"
                    variant="danger"
                    rounded="full"
                    weight="semibold"
                    layout="inlineRow"
                    gap="2"
                    focusRing
                    scale="base"
                    padding="md"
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
                  </Button>
                ) : (
                  <Button
                    data-element-id="chat-error-regenerate-button"
                    onClick={handleRegenerate}
                    type="submit"
                    variant="primary"
                    rounded="full"
                    weight="semibold"
                    layout="inlineRow"
                    gap="2"
                    focusRing
                    scale="base"
                    padding="md"
                    disabled={loading}
                  >
                    <RefreshIcon className="w-4 h-4" />
                    <span>
                      <Trans id="6exX-8" /* Regenerate */ />
                    </span>
                  </Button>
                )}
              </Stack>
            ) : null}
            {isLicenseRequired ? (
              <Stack textAlign="center" my="4">
                <Button
                  data-element-id="chat-error-buy-license-button"
                  onClick={() => setOpenBuy(true)}
                  type="submit"
                  variant="success"
                  rounded="full"
                  weight="semibold"
                  layout="inlineRow"
                  gap="2"
                  focusRing
                  scale="base"
                  padding="y2"
                  className="px-5"
                >
                  <GiftIcon className="w-4 h-4" />
                  <span>
                    <Trans id="ldcOo7" /* Buy / Upgrade License */ />
                  </span>
                </Button>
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
    </Stack>
  );
}
