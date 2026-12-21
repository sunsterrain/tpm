import * as React from "react";
import { ToolboxSection6 } from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { ConversationMessages } from "../MessageContent.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { AttachmentViewerProvider } from "../chat/AttachmentAndImageViewer.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../state/ApplicationConstants.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { Trans } from "@lingui/react";
import { MessageUserAvatarButtonView } from "./MessageUserAvatarButtonView.jsx";
import { ChatAvatarContainerView } from "./ChatAvatarContainerView.jsx";
import { MultiResponseGroup } from "./MultiResponseGroup.jsx";
import { ToolCallDetails } from "./ToolCallDetails.jsx";
export function CharacterSummary({
  chat,
  overrideUserAvatar,
  botAvatar,
  shouldShowInteractiveHTML,
  collapseArtifacts,
  showKnowledgeBaseResults,
  showOpenInCodePen,
  showThinkingBlock,
}) {
  let [hideTrainingMessages, setHideTrainingMessages] = React.useState(true),
    [toolCall, setToolCall] = React.useState(null),
    [m, x] = React.useState(() => new Set()),
    p = chat?.character,
    { getModelInfo } = InstalledModelsHook(),
    b = (chat?.messages || []).find((e) => "system" === e.role),
    j = React.useMemo(() => chat?.linkedPlugins || b?.plugins || [], [chat, b]),
    v = chat.userProfilePicURL || b?.userProfilePicURL || overrideUserAvatar,
    w = React.useMemo(
      () =>
        (chat?.messages || []).filter((e) => "training-message" === e.type)
          .length,
      [chat],
    ),
    y = React.useMemo(
      () =>
        new Map(
          (chat.messages || [])
            .flatMap((e) =>
              "tm_multi_responses" === e.type
                ? (e.responses || []).flatMap((e) => e?.messages || [])
                : e,
            )
            .filter((e) => e?.role === "tool" && e.tool_call_id)
            .map((e) => [e.tool_call_id, e]),
        ),
      [chat.messages],
    ),
    k = React.useCallback((e) => y.get(e?.id), [y]),
    N = React.useCallback(({ toolCall: e }) => {
      setToolCall(e);
    }, []),
    C = React.useCallback((e) => {
      x((t) => new Set(t).add(e));
    }, []),
    _ = React.useCallback(
      (e) => {
        let t = [
          ...BuiltInPluginCatalog,
          ...j,
          SEARCH_KB_PLUGIN,
          READ_KB_DOCUMENT_PLUGIN,
          ATTACHMENTS_PLUGIN,
          ToolboxSection6.f,
        ];
        if (e.pluginUUID) {
          let s = t.find((t) => t.uuid === e.pluginUUID);
          if (s) return s;
        }
        if (e.function)
          return t.find((t) =>
            Array.isArray(t.mcpDetails?.tools)
              ? t.mcpDetails.tools.some((t) => t === e.function.name)
              : t.id === e.function.name ||
                getPluginFunctions(t).some(
                  (t) => t.openaiSpec?.name === e.function.name,
                ),
          );
      },
      [j],
    ),
    O = React.useCallback(
      (e) => ({
        id: e,
      }),
      [],
    ),
    S = React.useCallback(
      (t, a) => (
        <MessageUserAvatarButtonView
          message={t}
          fallbackCharacter={p}
          fallbackModel={chat.model}
          fallbackAvatarURL={a || botAvatar}
          findCharacterByID={O}
          userProfilePicURL={v}
          lookupPluginByCallParam={_}
        />
      ),
      [p, chat.model, botAvatar, O, v, _],
    );
  return (
    <AttachmentViewerProvider attachmentRegistry={chat.attachmentRegistry}>
      <div>
        {p ? (
          <div
            data-element-id="current-character"
            className="px-4 flex items-center justify-center mb-8 max-w-md mx-auto"
          >
            <div className="flex items-center justify-center gap-4 flex-col">
              <ResolvedImageAndCharacterAvatar character={p} size="default" />
              <div className="text-center">
                <div className="text-lg font-semibold text-balance">
                  {p.title}
                </div>{" "}
                {p.description ? (
                  <div
                    data-element-id="current-character-description"
                    className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-line"
                  >
                    {p.description}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}
        {w > 0 && hideTrainingMessages ? (
          <div className="px-2 flex items-center justify-center mt-8 mb-2 text-gray-500 font-semibold text-sm gap-2">
            <Trans
              id="fmLRjM"
              values={{
                trainingMessagesCount: w,
              }}
            />
            <button
              data-element-id="simple-chat-show-training-messages-button"
              className="text-blue-500 hover:underline font-semibold"
              onClick={() => setHideTrainingMessages(false)}
            >
              <Trans id="fNqU0V" />
            </button>
          </div>
        ) : null}
        <div className="chat-messages-container mx-auto w-full pb-10">
          <ChatAvatarContainerView
            messages={chat.messages}
            showThinkingBlock={showThinkingBlock}
            renderAvatar={S}
            activityGroupClassName="px-4 max-w-2xl mx-auto"
            lookupPluginByCallParam={_}
            renderMessage={({ message, index, renderOnly, suppressAvatar }) => {
              let u = ({
                message: s,
                responseID,
                renderOnly: c,
                suppressAvatar: u,
                showAvatar = true,
              }) => {
                let g = message.responses?.find((e) => e?.id === responseID),
                  b = s.model || g?.model || chat.model,
                  v = g?.modelInfo || getModelInfo(b),
                  w = collapseArtifacts && !m.has(s.uuid);
                return (
                  <div className="mb-2">
                    <ConversationMessages
                      fontSize="small"
                      showSystemMessage={!p}
                      hideTrainingMessages={hideTrainingMessages}
                      modelLabel={v?.title || b}
                      message={s}
                      renderOnlyPart={c}
                      showAvatar={showAvatar}
                      invisibleAvatar={u}
                      showActions={false}
                      renderAvatar={(e) =>
                        S(
                          {
                            ...e,
                            model: e.model || b,
                          },
                          v?.iconUrl,
                        )
                      }
                      functionInfo={
                        s.function_call || "function" === s.role
                          ? j.find(
                              (e) =>
                                e.id === s.function_call?.name ||
                                e.id === s.name,
                            )
                          : null
                      }
                      lookupPluginByCallParam={_}
                      getToolResultMessage={k}
                      onToolCallClick={N}
                      shouldShowInteractiveHTML={shouldShowInteractiveHTML}
                      artifactsPinned={w}
                      showPinArtifact={w}
                      onArtifactSelect={C}
                      showKnowledgeBaseResults={showKnowledgeBaseResults}
                      showOpenInCodePen={showOpenInCodePen}
                      showThinkingBlock={showThinkingBlock}
                    />
                  </div>
                );
              };
              return "tm_multi_responses" === message.type ? (
                <MultiResponseGroup
                  readOnly={true}
                  showThinkingBlock={showThinkingBlock}
                  message={message}
                  getModelInfo={getModelInfo}
                  renderMessage={u}
                  renderAvatar={S}
                  lookupPluginByCallParam={_}
                  key={message.uuid || index}
                />
              ) : (
                <div
                  className="px-4 rounded-lg max-w-2xl mx-auto"
                  key={message.uuid || index}
                >
                  {u({
                    message,
                    renderOnly,
                    suppressAvatar,
                  })}
                </div>
              );
            }}
          />
        </div>
        <div className="py-10 text-center text-xs text-gray-500">
          <Trans id="oGPAOk" />
        </div>
        <AppDialog
          data-element-id="simple-chat-tool-call-dialog"
          open={toolCall}
          setOpen={setToolCall}
          wide2={true}
          position="top"
        >
          {toolCall ? (
            <ToolCallDetails
              toolCall={toolCall}
              lookupPluginByCallParam={_}
              getToolResultMessage={k}
            />
          ) : null}
        </AppDialog>
      </div>
    </AttachmentViewerProvider>
  );
}
