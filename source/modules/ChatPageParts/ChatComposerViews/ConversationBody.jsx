import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import {
  AlignView,
  joinClassNames4,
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
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PinnedCharacters } from "../PinnedCharacters.jsx";
import { CurrentCharacter } from "../CurrentCharacter.jsx";
import { DynamicContextResultsExpandButtonView } from "../DynamicContextResultsExpandButtonView.jsx";
import { ContextLengthLimitButtonView } from "../ContextLengthLimitButtonView.jsx";
import { BingSearchIcon } from "../BingSearchIcon.jsx";
import { FallbackSearchIcon } from "../FallbackSearchIcon.jsx";
import { ApiKeyProviders } from "../ApiKeyProviders.jsx";
import * as Lodash from "lodash";
import { CorsErrorEnableProxyButtonView } from "../CorsErrorEnableProxyButtonView.jsx";
export function renderConversationBody({
  divRef3,
  isTemporaryChat,
  fallbackCharacter,
  e3,
  customBrandSection,
  td,
  welcomeMessage,
  showWelcomeMessage,
  contentWidth3,
  chatFeatures,
  orgForcedCharacter,
  systemCharacters,
  persisted,
  onNewChatRequested,
  rp,
  setOpenCharacterList,
  messages,
  allowResetCharacter,
  r_,
  l2,
  allPlugins,
  dq,
  i7,
  setModel,
  fallbackModel,
  initialChatSystemMessage,
  sI,
  results,
  lA,
  dM,
  t_,
  dH,
  dy,
  fontSize2,
  iM,
  _ViewlSRef,
  loading,
  deltaMessage,
  installedModels,
  edittingIndex,
  rz,
  searchTarget,
  showPlayButton,
  pinArtifacts,
  artifactVersions,
  showKnowledgeBaseResults,
  assistantTitle,
  selectMode,
  selectedMessageUUIDs,
  setSelectedMessageUUIDs,
  iA,
  dm,
  dR,
  getModelInfo,
  tc,
  dL,
  od,
  op,
  du,
  dU,
  dP,
  dE,
  dT,
  dW,
  onSpeechSettingClick,
  ou,
  dD,
  oh,
  om,
  dr,
  dc,
  dl,
  iI,
  dA,
  selectArtifact,
  setPinArtifacts,
  ah,
  dJ,
  divRef6,
  plugin,
  setPlugin,
  lX,
  skippedMessagesCount,
  searchEngine,
  dv,
  useClientSideModel,
  dw,
  dC,
  d_,
  l1,
  l5,
  rE,
  l9,
  eP,
  l0,
  aS,
  rI,
  i0,
  eT,
  os,
  oa,
  setOpenBuy,
  aM,
}) {
  return (
    <div
      ref={divRef3}
      data-element-id="chat-space-middle-part"
      className="flex-grow overflow-y-auto overflow-x-hidden w-full min-h-0 custom-scrollbar"
    >
      <div className="p-4 relative dynamic-chat-content-container">
        {isTemporaryChat ? (
          <div className="mx-auto p-4 text-center">
            <div className="bg-black text-white px-4 py-1 rounded-full font-medium w-fit mx-auto">
              <Trans id="fcu9l_" />
            </div>
            <div className="mt-2 text-gray-500 text-sm">
              <Trans id="NXJNUg" />
            </div>
          </div>
        ) : (
          <ReactJsxRuntime.Fragment>
            {fallbackCharacter || !e3 ? null : (
              <ReactJsxRuntime.Fragment>
                {customBrandSection ? (
                  customBrandSection(td)
                ) : (
                  <AlignView align={td} />
                )}
                {welcomeMessage && e3 && showWelcomeMessage && (
                  <div className="max-w-full flex justify-center">
                    <div
                      className="prose prose-sm dark:prose-invert px-10 mb-10 org-welcome-message text-center flex flex-col items-center"
                      style={{
                        maxWidth: contentWidth3,
                      }}
                    >
                      <MathRenderer
                        remarkPlugins={REMARK_PLUGINS}
                        rehypePlugins={REHYPE_PLUGINS}
                        components={MARKDOWN_COMPONENTS}
                      >
                        {welcomeMessage}
                      </MathRenderer>
                    </div>
                  </div>
                )}
              </ReactJsxRuntime.Fragment>
            )}
          </ReactJsxRuntime.Fragment>
        )}
        {e3 &&
        !fallbackCharacter &&
        isChatFeatureEnabled("pickCharacters", chatFeatures) &&
        !orgForcedCharacter ? (
          <PinnedCharacters
            systemCharacters={systemCharacters}
            onCharacterSelected={(e) => {
              e3 && !persisted
                ? onNewChatRequested({
                    character: e,
                  })
                : e3 && persisted && rp(e);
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
            showResetButtons={0 === messages.length && allowResetCharacter}
            onReset={() => {
              e3 && !persisted
                ? onNewChatRequested()
                : e3 && persisted && rp(null);
              let uRL = new URL(window.location.href);
              uRL.searchParams.has("agent") && r_.replace(uRL.pathname);
            }}
            onChange={() => {
              setOpenCharacterList(true);
              l2();
            }}
            allowChange={
              isChatFeatureEnabled("pickCharacters", chatFeatures) &&
              isChatFeatureEnabled("navBar", chatFeatures)
            }
            character={fallbackCharacter}
            installedPlugins={allPlugins}
            responseModels={dq}
            showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
            memories={i7}
            compact={messages.length > 0}
            contentWidth={contentWidth3}
            onOpenDetails={() => setModel(fallbackModel || true)}
          />
        ) : null}
        {initialChatSystemMessage ? (
          <div className="px-6 flex justify-center">
            <button
              data-element-id="chat-initial-context-button"
              onClick={() => sI(true)}
              className={joinClassNames4(
                "inline-flex items-center justify-start gap-2 bg-gray-100 hover:bg-gray-200 rounded-md p-2 text-gray-500 text-sm cursor-pointer dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-400",
              )}
            >
              <CheckIcon className="text-green-500" />
              <span>
                <Trans id="BjFC8p" />
              </span>
            </button>
          </div>
        ) : null}
        {results.length ? (
          <div
            className="mx-auto"
            style={{
              maxWidth: contentWidth3,
            }}
          >
            <DynamicContextResultsExpandButtonView results={results} />
          </div>
        ) : null}
        {0 === messages.length && lA().length
          ? lA().map((e, t) => (
              <div
                className={joinClassNames4("px-4 rounded-lg")}
                key={"prefillMessage-" + e.type + "-" + t}
              >
                <ConversationMessages
                  defaultShowAudio={false}
                  renderAvatar={dM}
                  modelLabel={`${t_.title} (${t_.modelID})`}
                  showActions={false}
                  message={{
                    role: "assistant",
                    model: fallbackModel,
                    content: e.content,
                    type: e.type,
                    uuid: e.uuid,
                  }}
                  onWebSearchSourcesClick={dH}
                  animateCharacters={true}
                  audioEnabled={dy}
                  fontSize={fontSize2}
                  contentWidth={contentWidth3}
                  showOpenInCodePen={iM}
                />
              </div>
            ))
          : null}
        <MemoizedMessageHistory
          ref={_ViewlSRef}
          messages={messages}
          loading={loading}
          deltaMessage={deltaMessage}
          model={fallbackModel}
          modelInfo={t_}
          renderAvatar={dM}
          character={fallbackCharacter}
          allPlugins={allPlugins}
          installedModels={installedModels}
          chatScrollerRef={divRef3}
          chatFeatures={chatFeatures}
          edittingIndex={edittingIndex}
          highlightedMessageIndex={rz}
          matchedResponseID={searchTarget?.matchedResponseID}
          showPlayButton={showPlayButton}
          audioEnabled={dy}
          artifactsPinned={pinArtifacts}
          artifactVersions={artifactVersions}
          showKnowledgeBaseResults={showKnowledgeBaseResults}
          showOpenInCodePen={iM}
          assistantTitle={assistantTitle}
          selectMode={selectMode}
          selectedMessageUUIDs={selectedMessageUUIDs}
          setSelectedMessageUUIDs={setSelectedMessageUUIDs}
          onToggleSelectMode={iA ? dm : void 0}
          getGeneratorByResponseID={dR}
          getModelInfo={getModelInfo}
          findCharacterByID={tc}
          lookupPluginByCallParam={dL}
          onDeleteMessage={od}
          onEditMessage={op}
          onPinMessage={du}
          onDeleteResponseItem={dU}
          onAddFinalizeResponseClicked={dP}
          onAddNewResponseClicked={dE}
          onResponseReplied={dT}
          onWebSearchSourcesClick={dH}
          onForkChat={dW}
          onSpeechSettingClick={onSpeechSettingClick}
          onRegenerateMessage={ou}
          onRegenerateResponseMessage={dD}
          onSetMessageThreadIndex={oh}
          onExcludeFromContext={om}
          onToolCallClick={dr}
          getToolResultMessage={dc}
          onShowResponseInfo={dl}
          showMultiResponseInfo={iI}
          setPrimaryResponse={dA}
          selectArtifact={selectArtifact}
          setArtifactsPinned={setPinArtifacts}
          onShareArtifact={ah ? void 0 : dJ}
        />
      </div>
      <div
        ref={divRef6}
        className="post-message-content relative mx-auto"
        style={{
          maxWidth: contentWidth3,
        }}
      >
        {plugin ? (
          <div className="px-4">
            <div className="relative p-4 text-sm rounded-md border border-gray-300 dark:border-gray-700 text-gray-500">
              <button
                data-element-id="chat-plugin-auth-dismiss-button"
                className="absolute end-2 top-2"
                aria-label={i18n._({
                  id: "UM7E_l",
                })}
                onClick={() => setPlugin(null)}
              >
                <ReactIconsFiveGlyphPack_t className="w-6 h-6 text-gray-500 hover:opacity-50" />
              </button>
              <div className=" flex items-center justify-start gap-4 mb-2">
                <PluginIcon size="regular" plugin={plugin} />
                <div className="font-bold">
                  <Trans
                    id="J_hVSQ"
                    values={{
                      0: plugin.title,
                    }}
                  />
                </div>
              </div>
              <PluginOAuthAuthentication
                onAuthenticated={() => {
                  setPlugin(null);
                  lX(messages);
                }}
                plugin={plugin}
              />
            </div>
          </div>
        ) : null}
        {skippedMessagesCount > 0 ? (
          <ContextLengthLimitButtonView
            skippedMessagesCount={skippedMessagesCount}
            model={fallbackModel}
          />
        ) : null}
        {!loading && t_.isUsingFallbackModel ? (
          <div className="text-xs text-orange-500 text-end italic pt-4 pe-4">
            <div>
              <Trans
                id="CH5FaG"
                values={{
                  0: t_.title || t_.modelID,
                }}
                components={{
                  0: <b />,
                }}
              />
            </div>
          </div>
        ) : null}
        {!loading && messages[messages.length - 1]?.keywords?.length ? (
          <div className="text-center my-4">
            <div className="text-xs font-semibold my-2">
              <Trans id="50DcYA" />
            </div>
            <div className="flex items-start justify-center flex-wrap gap-2 px-4">
              {messages[messages.length - 1]?.keywords?.map((e, t) => (
                <button
                  data-element-id="chat-search-keyword-button"
                  data-element-key={e}
                  onClick={(t) => {
                    let uRL = new URL(
                      "ddg" === searchEngine
                        ? "https://duckduckgo.com"
                        : "bing" === searchEngine
                          ? "https://www.bing.com/search"
                          : "brave" === searchEngine
                            ? "https://search.brave.com/search"
                            : "google" === searchEngine
                              ? "https://www.google.com/search"
                              : searchEngine,
                    );
                    uRL.searchParams.append("q", e);
                    let screenX = t.screenX,
                      screenY = t.screenY;
                    window.open(
                      uRL,
                      "_blank",
                      `width=800,height=600,left=${screenX},top=${screenY}`,
                    );
                  }}
                  className="rounded-full px-3 py-2 text-xs border border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2 dark:border-gray-500 dark:hover:bg-zinc-700"
                  key={t}
                >
                  {"google" === searchEngine ? (
                    <GoogleSearchIcon className="w-4 h-4" />
                  ) : "ddg" === searchEngine ? (
                    <DuckDuckGoSearchIcon className="w-4 h-4" />
                  ) : "bing" === searchEngine ? (
                    <BingSearchIcon className="w-4 h-4" />
                  ) : "brave" === searchEngine ? (
                    <BraveSearchIcon className="w-4 h-4" />
                  ) : (
                    <FallbackSearchIcon className="w-4 h-4" />
                  )}
                  <span>{e}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}
        {dv() ? (
          <div className="text-center my-8">
            <hr className="my-10" />
            <div className="text-sm text-gray-500">
              <Trans id="vBSaD3" />
            </div>
            <div className="text-center my-4">
              <button
                data-element-id="chat-start-new-chat-button"
                onClick={() => onNewChatRequested()}
                type="submit"
                className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
              >
                <span>→</span>
                <span>
                  <Trans id="vPF04k" />
                </span>
              </button>
            </div>
          </div>
        ) : null}
        {useClientSideModel && !dv() ? (
          <ApiKeyProviders providerID={t_.providerID} onCompleted={dw} />
        ) : null}
        {messages.length &&
        !loading &&
        !dC &&
        getToolCallsFromMessage(messages[messages.length - 1])?.length ? (
          <div className="ps-14 pe-4">
            <ThemedButton
              data-element-id="chat-continue-button"
              theme="slate"
              size="size10"
              onClick={() => {
                lX(messages);
              }}
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
              disabled={loading}
            >
              {"→ "}
              <span>
                <Trans id="xGVfLh" />
              </span>
            </ThemedButton>
          </div>
        ) : null}
        {d_ ? (
          <div className="ps-14 pe-4">
            <ThemedButton
              data-element-id="chat-continue-cutoff-button"
              theme="slate"
              size="size10"
              onClick={() => {
                if (!l1() || !l5()) return;
                let inlineCharacterInfo = rE.inlineCharacterInfo;
                l9({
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
                <Trans id="xGVfLh" />
              </span>
            </ThemedButton>
          </div>
        ) : null}
        {eP ? (
          <div className="mt-4">
            <div className="text-red-500 text-center text-sm px-4 font-medium">
              {eP}
            </div>
            {messages.length && l0 && !aS ? (
              <div className="text-center my-4">
                {!rI && i0 ? (
                  <CorsErrorEnableProxyButtonView
                    modelID={i0?.modelID}
                    modelInfo={t_}
                  />
                ) : null}
                {"max_execution_reached" === eT ? (
                  <button
                    data-element-id="chat-error-continue-button"
                    onClick={() => {
                      lX(messages);
                    }}
                    type="submit"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
                    disabled={loading}
                  >
                    {"→ "}
                    <span>
                      <Trans id="xGVfLh" />
                    </span>
                  </button>
                ) : "agent_not_found" === eT ? (
                  <button
                    data-element-id="chat-error-remove-agent-button"
                    onClick={() => {
                      l2();
                      os();
                    }}
                    type="submit"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
                    disabled={loading}
                  >
                    <CloseIcon className="w-4 h-4" />
                    <span>
                      <Trans
                        id="V69Ifk"
                        values={{
                          0: fallbackCharacter?.title,
                        }}
                      />
                    </span>
                  </button>
                ) : (
                  <button
                    data-element-id="chat-error-regenerate-button"
                    onClick={oa}
                    type="submit"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
                    disabled={loading}
                  >
                    <RefreshIcon className="w-4 h-4" />
                    <span>
                      <Trans id="6exX-8" />
                    </span>
                  </button>
                )}
              </div>
            ) : null}
            {aS ? (
              <div className="text-center my-4">
                <button
                  data-element-id="chat-error-buy-license-button"
                  onClick={() => setOpenBuy(true)}
                  type="submit"
                  className="inline-flex items-center px-5 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 gap-2"
                >
                  <GiftIcon className="w-4 h-4" />
                  <span>
                    <Trans id="ldcOo7" />
                  </span>
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      <div
        data-element-id="scroll-padding"
        style={{
          paddingBottom: aM || "100vh",
        }}
      />
    </div>
  );
}
