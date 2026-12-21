import * as React from "react";
import { InstalledModelsHookApi, BuiltInPluginCatalogApi, ApplicationConstantsApi, ToolboxSection6, ChatStorageSection1, AttachmentAndImageViewerSection4, ResolvedImageAndCharacterAvatarApi, Translation, MessageContentApi, DialogApi } from "../ChatPage.jsx";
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
  showThinkingBlock
}) {
  let [hideTrainingMessages, setHideTrainingMessages] = (0, React.useState)(true),
    [toolCall, setToolCall] = (0, React.useState)(null),
    [m, x] = (0, React.useState)(() => new Set()),
    p = chat?.character,
    {
      getModelInfo
    } = (0, InstalledModelsHookApi.f)(),
    b = (chat?.messages || []).find(e => "system" === e.role),
    j = (0, React.useMemo)(() => chat?.linkedPlugins || b?.plugins || [], [chat, b]),
    v = chat.userProfilePicURL || b?.userProfilePicURL || overrideUserAvatar,
    w = (0, React.useMemo)(() => (chat?.messages || []).filter(e => "training-message" === e.type).length, [chat]),
    y = (0, React.useMemo)(() => new Map((chat.messages || []).flatMap(e => "tm_multi_responses" === e.type ? (e.responses || []).flatMap(e => e?.messages || []) : e).filter(e => e?.role === "tool" && e.tool_call_id).map(e => [e.tool_call_id, e])), [chat.messages]),
    k = (0, React.useCallback)(e => y.get(e?.id), [y]),
    N = (0, React.useCallback)(({
      toolCall: e
    }) => {
      setToolCall(e);
    }, []),
    C = (0, React.useCallback)(e => {
      x(t => new Set(t).add(e));
    }, []),
    _ = (0, React.useCallback)(e => {
      let t = [...BuiltInPluginCatalogApi.default, ...j, ApplicationConstantsApi.V, ApplicationConstantsApi.K, ApplicationConstantsApi.H, ToolboxSection6.f];
      if (e.pluginUUID) {
        let s = t.find(t => t.uuid === e.pluginUUID);
        if (s) return s;
      }
      if (e.function) return t.find(t => Array.isArray(t.mcpDetails?.tools) ? t.mcpDetails.tools.some(t => t === e.function.name) : t.id === e.function.name || (0, ChatStorageSection1.f)(t).some(t => t.openaiSpec?.name === e.function.name));
    }, [j]),
    O = (0, React.useCallback)(e => ({
      id: e
    }), []),
    S = (0, React.useCallback)((t, a) => <MessageUserAvatarButtonView message={t} fallbackCharacter={p} fallbackModel={chat.model} fallbackAvatarURL={a || botAvatar} findCharacterByID={O} userProfilePicURL={v} lookupPluginByCallParam={_} />, [p, chat.model, botAvatar, O, v, _]);
  return <AttachmentAndImageViewerSection4.U attachmentRegistry={chat.attachmentRegistry}>
      {<div>
          {[p ? <div data-element-id={"current-character"} className={"px-4 flex items-center justify-center mb-8 max-w-md mx-auto"}>
                {<div className={"flex items-center justify-center gap-4 flex-col"}>
                    {[<ResolvedImageAndCharacterAvatarApi.f character={p} size={"default"} />, <div className={"text-center"}>
                        {[<div className={"text-lg font-semibold text-balance"}>
                            {p.title}
                          </div>, " ", p.description ? <div data-element-id={"current-character-description"} className={"text-sm text-slate-600 dark:text-slate-400 whitespace-pre-line"}>
                              {p.description}
                            </div> : null]}
                      </div>]}
                  </div>}
              </div> : null, w > 0 && hideTrainingMessages ? <div className={"px-2 flex items-center justify-center mt-8 mb-2 text-gray-500 font-semibold text-sm gap-2"}>
                {[<Translation.O id={"fmLRjM"} values={{
          trainingMessagesCount: w
        }} />, <button data-element-id={"simple-chat-show-training-messages-button"} className={"text-blue-500 hover:underline font-semibold"} onClick={() => setHideTrainingMessages(false)}>
                    {<Translation.O id={"fNqU0V"} />}
                  </button>]}
              </div> : null, <div className={"chat-messages-container mx-auto w-full pb-10"}>
              {<ChatAvatarContainerView messages={chat.messages} showThinkingBlock={showThinkingBlock} renderAvatar={S} activityGroupClassName={"px-4 max-w-2xl mx-auto"} lookupPluginByCallParam={_} renderMessage={({
          message,
          index,
          renderOnly,
          suppressAvatar
        }) => {
          let u = ({
            message: s,
            responseID,
            renderOnly: c,
            suppressAvatar: u,
            showAvatar = true
          }) => {
            let g = message.responses?.find(e => e?.id === responseID),
              b = s.model || g?.model || chat.model,
              v = g?.modelInfo || getModelInfo(b),
              w = collapseArtifacts && !m.has(s.uuid);
            return <div className={"mb-2"}>
                          {<MessageContentApi.f fontSize={"small"} showSystemMessage={!p} hideTrainingMessages={hideTrainingMessages} modelLabel={v?.title || b} message={s} renderOnlyPart={c} showAvatar={showAvatar} invisibleAvatar={u} showActions={false} renderAvatar={e => S({
                ...e,
                model: e.model || b
              }, v?.iconUrl)} functionInfo={s.function_call || "function" === s.role ? j.find(e => e.id === s.function_call?.name || e.id === s.name) : null} lookupPluginByCallParam={_} getToolResultMessage={k} onToolCallClick={N} shouldShowInteractiveHTML={shouldShowInteractiveHTML} artifactsPinned={w} showPinArtifact={w} onArtifactSelect={C} showKnowledgeBaseResults={showKnowledgeBaseResults} showOpenInCodePen={showOpenInCodePen} showThinkingBlock={showThinkingBlock} />}
                        </div>;
          };
          return "tm_multi_responses" === message.type ? <MultiResponseGroup readOnly={true} showThinkingBlock={showThinkingBlock} message={message} getModelInfo={getModelInfo} renderMessage={u} renderAvatar={S} lookupPluginByCallParam={_} key={message.uuid || index} /> : <div className={"px-4 rounded-lg max-w-2xl mx-auto"} key={message.uuid || index}>
                        {u({
              message,
              renderOnly,
              suppressAvatar
            })}
                      </div>;
        }} />}
            </div>, <div className={"py-10 text-center text-xs text-gray-500"}>
              {<Translation.O id={"oGPAOk"} />}
            </div>, <DialogApi.f data-element-id={"simple-chat-tool-call-dialog"} open={toolCall} setOpen={setToolCall} wide2={true} position={"top"}>
              {toolCall ? <ToolCallDetails toolCall={toolCall} lookupPluginByCallParam={_} getToolResultMessage={k} /> : null}
            </DialogApi.f>]}
        </div>}
    </AttachmentAndImageViewerSection4.U>;
}
