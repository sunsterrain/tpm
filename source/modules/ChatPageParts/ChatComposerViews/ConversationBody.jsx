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
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function renderConversationBody({
  divRef3,
  isTemporaryChat,
  fallbackCharacter,
  e3: value,
  customBrandSection,
  td: td2,
  welcomeMessage,
  showWelcomeMessage,
  contentWidth3,
  chatFeatures,
  orgForcedCharacter,
  systemCharacters,
  persisted,
  onNewChatRequested,
  rp: rp2,
  setOpenCharacterList,
  messages,
  allowResetCharacter,
  r_: r_2,
  l2: callback,
  allPlugins,
  dq: dq2,
  i7: value2,
  setModel,
  fallbackModel,
  initialChatSystemMessage,
  sI: sI2,
  results,
  lA: lA2,
  dM: dM2,
  t_: t_2,
  dH: dH2,
  dy,
  fontSize2,
  iM: iM2,
  _ViewlSRef,
  loading,
  deltaMessage,
  installedModels,
  edittingIndex,
  rz: rz2,
  searchTarget,
  showPlayButton,
  pinArtifacts,
  artifactVersions,
  showKnowledgeBaseResults,
  assistantTitle,
  selectMode,
  selectedMessageUUIDs,
  setSelectedMessageUUIDs,
  iA: iA2,
  dm: dm2,
  dR: dR2,
  getModelInfo,
  tc: tc2,
  dL: dL2,
  od: od2,
  op: op2,
  du: du2,
  dU: dU2,
  dP: dP2,
  dE: dE2,
  dT: dT2,
  dW: dW2,
  onSpeechSettingClick,
  ou: ou2,
  dD: dD2,
  oh: oh2,
  om: om2,
  dr: dr2,
  dc: dc2,
  dl: dl2,
  iI: iI2,
  dA: dA2,
  selectArtifact,
  setPinArtifacts,
  ah: ah2,
  dJ: dJ2,
  divRef6,
  plugin,
  setPlugin,
  lX: lX2,
  skippedMessagesCount,
  searchEngine,
  dv: dv2,
  useClientSideModel,
  dw: dw2,
  dC: dC2,
  d_: d_2,
  l1: callback2,
  l5: callback3,
  rE: rE2,
  l9: callback4,
  eP: eP2,
  l0: value3,
  aS: aS2,
  rI: rI2,
  i0: value4,
  eT: eT2,
  os,
  oa: oa2,
  setOpenBuy,
  aM: aM2,
}) {
  return (
    <div
      ref={divRef3}
      data-element-id="chat-space-middle-part"
      className="flex-grow overflow-y-auto overflow-x-hidden w-full min-h-0 custom-scrollbar"
    >
      <Stack
        position="relative"
        padding="4"
        className="dynamic-chat-content-container"
      >
        {isTemporaryChat ? (
          <Stack padding="4" textAlign="center" className="mx-auto">
            <div className="bg-black text-white px-4 py-1 rounded-full font-medium w-fit mx-auto">
              <Trans id="fcu9l_" />
            </div>
            <div className="mt-2 text-gray-500 text-sm">
              <Trans id="NXJNUg" />
            </div>
          </Stack>
        ) : (
          <ReactJsxRuntime.Fragment>
            {fallbackCharacter || !value ? null : (
              <ReactJsxRuntime.Fragment>
                {customBrandSection ? (
                  customBrandSection(td2)
                ) : (
                  <AlignView align={td2} />
                )}
                {welcomeMessage && value && showWelcomeMessage && (
                  <Stack layout="row" justify="center" className="max-w-full">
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
                  </Stack>
                )}
              </ReactJsxRuntime.Fragment>
            )}
          </ReactJsxRuntime.Fragment>
        )}
        {value &&
        !fallbackCharacter &&
        isChatFeatureEnabled("pickCharacters", chatFeatures) &&
        !orgForcedCharacter ? (
          <PinnedCharacters
            systemCharacters={systemCharacters}
            onCharacterSelected={(event) => {
              value && !persisted
                ? onNewChatRequested({
                    character: event,
                  })
                : value && persisted && rp2(event);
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
              value && !persisted
                ? onNewChatRequested()
                : value && persisted && rp2(null);
              let uRL = new URL(window.location.href);
              uRL.searchParams.has("agent") && r_2.replace(uRL.pathname);
            }}
            onChange={() => {
              setOpenCharacterList(true);
              callback();
            }}
            allowChange={
              isChatFeatureEnabled("pickCharacters", chatFeatures) &&
              isChatFeatureEnabled("navBar", chatFeatures)
            }
            character={fallbackCharacter}
            installedPlugins={allPlugins}
            responseModels={dq2}
            showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
            memories={value2}
            compact={messages.length > 0}
            contentWidth={contentWidth3}
            onOpenDetails={() => setModel(fallbackModel || true)}
          />
        ) : null}
        {initialChatSystemMessage ? (
          <Stack layout="row" justify="center" className="px-6">
            <button
              data-element-id="chat-initial-context-button"
              onClick={() => sI2(true)}
              className={joinClassNames4(
                "inline-flex items-center justify-start gap-2 bg-gray-100 hover:bg-gray-200 rounded-md p-2 text-gray-500 text-sm cursor-pointer dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-400",
              )}
            >
              <CheckIcon className="text-green-500" />
              <span>
                <Trans id="BjFC8p" />
              </span>
            </button>
          </Stack>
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
        {0 === messages.length && lA2().length
          ? lA2().map((item, index) => (
              <div
                className={joinClassNames4("px-4 rounded-lg")}
                key={"prefillMessage-" + item.type + "-" + index}
              >
                <ConversationMessages
                  defaultShowAudio={false}
                  renderAvatar={dM2}
                  modelLabel={`${t_2.title} (${t_2.modelID})`}
                  showActions={false}
                  message={{
                    role: "assistant",
                    model: fallbackModel,
                    content: item.content,
                    type: item.type,
                    uuid: item.uuid,
                  }}
                  onWebSearchSourcesClick={dH2}
                  animateCharacters={true}
                  audioEnabled={dy}
                  fontSize={fontSize2}
                  contentWidth={contentWidth3}
                  showOpenInCodePen={iM2}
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
          modelInfo={t_2}
          renderAvatar={dM2}
          character={fallbackCharacter}
          allPlugins={allPlugins}
          installedModels={installedModels}
          chatScrollerRef={divRef3}
          chatFeatures={chatFeatures}
          edittingIndex={edittingIndex}
          highlightedMessageIndex={rz2}
          matchedResponseID={searchTarget?.matchedResponseID}
          showPlayButton={showPlayButton}
          audioEnabled={dy}
          artifactsPinned={pinArtifacts}
          artifactVersions={artifactVersions}
          showKnowledgeBaseResults={showKnowledgeBaseResults}
          showOpenInCodePen={iM2}
          assistantTitle={assistantTitle}
          selectMode={selectMode}
          selectedMessageUUIDs={selectedMessageUUIDs}
          setSelectedMessageUUIDs={setSelectedMessageUUIDs}
          onToggleSelectMode={iA2 ? dm2 : void 0}
          getGeneratorByResponseID={dR2}
          getModelInfo={getModelInfo}
          findCharacterByID={tc2}
          lookupPluginByCallParam={dL2}
          onDeleteMessage={od2}
          onEditMessage={op2}
          onPinMessage={du2}
          onDeleteResponseItem={dU2}
          onAddFinalizeResponseClicked={dP2}
          onAddNewResponseClicked={dE2}
          onResponseReplied={dT2}
          onWebSearchSourcesClick={dH2}
          onForkChat={dW2}
          onSpeechSettingClick={onSpeechSettingClick}
          onRegenerateMessage={ou2}
          onRegenerateResponseMessage={dD2}
          onSetMessageThreadIndex={oh2}
          onExcludeFromContext={om2}
          onToolCallClick={dr2}
          getToolResultMessage={dc2}
          onShowResponseInfo={dl2}
          showMultiResponseInfo={iI2}
          setPrimaryResponse={dA2}
          selectArtifact={selectArtifact}
          setArtifactsPinned={setPinArtifacts}
          onShareArtifact={ah2 ? void 0 : dJ2}
        />
      </Stack>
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
              <Stack
                layout="row"
                align="center"
                justify="start"
                gap="4"
                className="mb-2"
              >
                <PluginIcon size="regular" plugin={plugin} />
                <div className="font-bold">
                  <Trans
                    id="J_hVSQ"
                    values={{
                      0: plugin.title,
                    }}
                  />
                </div>
              </Stack>
              <PluginOAuthAuthentication
                onAuthenticated={() => {
                  setPlugin(null);
                  lX2(messages);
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
        {!loading && t_2.isUsingFallbackModel ? (
          <div className="text-xs text-orange-500 text-end italic pt-4 pe-4">
            <div>
              <Trans
                id="CH5FaG"
                values={{
                  0: t_2.title || t_2.modelID,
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
            <Stack textSize="xs" weight="semibold" className="my-2">
              <Trans id="50DcYA" />
            </Stack>
            <Stack
              layout="wrap"
              align="start"
              justify="center"
              gap="2"
              className="px-4"
            >
              {messages[messages.length - 1]?.keywords?.map(
                (value5, value6) => (
                  <Button
                    data-element-id="chat-search-keyword-button"
                    data-element-key={value5}
                    onClick={(event) => {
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
                      uRL.searchParams.append("q", value5);
                      let screenX = event.screenX,
                        screenY = event.screenY;
                      window.open(
                        uRL,
                        "_blank",
                        `width=800,height=600,left=${screenX},top=${screenY}`,
                      );
                    }}
                    rounded="full"
                    layout="rowCenter"
                    gap="2"
                    scale="xs"
                    padding="cozy"
                    border
                    className="border-gray-300 hover:bg-gray-50 dark:border-gray-500 dark:hover:bg-zinc-700"
                    key={value6}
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
                    <span>{value5}</span>
                  </Button>
                ),
              )}
            </Stack>
          </div>
        ) : null}
        {dv2() ? (
          <div className="text-center my-8">
            <hr className="my-10" />
            <div className="text-sm text-gray-500">
              <Trans id="vBSaD3" />
            </div>
            <div className="text-center my-4">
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
                  <Trans id="vPF04k" />
                </span>
              </Button>
            </div>
          </div>
        ) : null}
        {useClientSideModel && !dv2() ? (
          <ApiKeyProviders providerID={t_2.providerID} onCompleted={dw2} />
        ) : null}
        {messages.length &&
        !loading &&
        !dC2 &&
        getToolCallsFromMessage(messages[messages.length - 1])?.length ? (
          <div className="ps-14 pe-4">
            <ThemedButton
              data-element-id="chat-continue-button"
              theme="slate"
              size="size10"
              onClick={() => {
                lX2(messages);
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
        {d_2 ? (
          <div className="ps-14 pe-4">
            <ThemedButton
              data-element-id="chat-continue-cutoff-button"
              theme="slate"
              size="size10"
              onClick={() => {
                if (!callback2() || !callback3()) return;
                let inlineCharacterInfo = rE2.inlineCharacterInfo;
                callback4({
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
        {eP2 ? (
          <div className="mt-4">
            <div className="text-red-500 text-center text-sm px-4 font-medium">
              {eP2}
            </div>
            {messages.length && value3 && !aS2 ? (
              <div className="text-center my-4">
                {!rI2 && value4 ? (
                  <CorsErrorEnableProxyButtonView
                    modelID={value4?.modelID}
                    modelInfo={t_2}
                  />
                ) : null}
                {"max_execution_reached" === eT2 ? (
                  <Button
                    data-element-id="chat-error-continue-button"
                    onClick={() => {
                      lX2(messages);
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
                      <Trans id="xGVfLh" />
                    </span>
                  </Button>
                ) : "agent_not_found" === eT2 ? (
                  <Button
                    data-element-id="chat-error-remove-agent-button"
                    onClick={() => {
                      callback();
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
                        values={{
                          0: fallbackCharacter?.title,
                        }}
                      />
                    </span>
                  </Button>
                ) : (
                  <Button
                    data-element-id="chat-error-regenerate-button"
                    onClick={oa2}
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
                      <Trans id="6exX-8" />
                    </span>
                  </Button>
                )}
              </div>
            ) : null}
            {aS2 ? (
              <div className="text-center my-4">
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
                  className="px-5 py-2"
                >
                  <GiftIcon className="w-4 h-4" />
                  <span>
                    <Trans id="ldcOo7" />
                  </span>
                </Button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      <div
        data-element-id="scroll-padding"
        style={{
          paddingBottom: aM2 || "100vh",
        }}
      />
    </div>
  );
}
