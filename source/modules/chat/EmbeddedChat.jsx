import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { MessageContentApi as MessageContentApiImport } from "../MessageContent.jsx";
import { AttachmentAndImageViewerSection4 as AttachmentAndImageViewerSection4Import } from "./AttachmentAndImageViewer.jsx";
import { ModelResponseApi as ModelResponseApiImport } from "../ModelResponse.jsx";
import { ScreenWakeLockAndIconApi as ScreenWakeLockAndIconApiImport } from "../state/ScreenWakeLockAndIcon.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { ScreenWakeLockAndIconSection1 as ScreenWakeLockAndIconSection1Import } from "../state/ScreenWakeLockAndIcon.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { ModelSelectorApi as ModelSelectorApiImport } from "../providers/ModelSelector.jsx";
import { PluginIconApi as PluginIconApiImport } from "../plugins/PluginIcon.jsx";
import { DocumentUploadAndTextInputApi as DocumentUploadAndTextInputApiImport } from "../attachments/DocumentUploadAndTextInput.jsx";
let EmbeddedChatApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var MessageContentApi = MessageContentApiImport;
var AttachmentAndImageViewerSection4 = AttachmentAndImageViewerSection4Import;
var ModelResponseApi = ModelResponseApiImport;
var ScreenWakeLockAndIconApi = ScreenWakeLockAndIconApiImport;
var React = ReactImport;
var ThemedButtonApi = ThemedButtonApiImport;
var ScreenWakeLockAndIconSection1 = ScreenWakeLockAndIconSection1Import;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var ModelSelectorApi = ModelSelectorApiImport;
var PluginIconApi = PluginIconApiImport;
var DocumentUploadAndTextInputApi = DocumentUploadAndTextInputApiImport;
EmbeddedChatApi = {
  f: function ({
    plugins = [],
    pluginsUserSettings = {},
    onToolCallDetailsClick,
    defaultModel = "gpt-4o",
    onModelChange,
    withBorders = true,
    showRegenerate = true,
    showModelPicker = true,
    maxHeight,
    emptyPlaceholder,
    defaultInputText,
    implicitHistoryMessages = [],
    initialAttachmentRegistry = {},
    onEscapeWithoutContent
  }) {
    let {
        _: S
      } = (0, LinguiReact.z)(),
      [model, setModel] = (0, React.useState)(defaultModel),
      [E, P] = (0, React.useState)(false),
      [I, R] = (0, React.useState)([]),
      [attachmentRegistry, setAttachmentRegistry] = (0, React.useState)(initialAttachmentRegistry),
      L = (0, React.useRef)(attachmentRegistry),
      [U, z] = (0, React.useState)(UuidUtilitiesApi.f),
      [$, F] = (0, React.useState)(null);
    (0, ScreenWakeLockAndIconApi.f)(E);
    let divRef = (0, React.useRef)(),
      G = (0, React.useRef)(null),
      W = (0, React.useRef)(null),
      {
        availableModels,
        createGenerator
      } = (0, ModelResponseApi.f)(),
      K = (0, React.useCallback)(() => {
        divRef.current && setTimeout(() => {
          divRef.current.scrollTo({
            top: divRef.current.scrollHeight,
            behavior: "smooth"
          });
        }, 100);
      }, []),
      X = (0, React.useCallback)(() => {
        G.current && G.current.stop();
        let t = createGenerator({
          chatID: U,
          pluginsUserSettings,
          plugins,
          getChatAttachmentRegistry: async () => L.current,
          saveChatAttachments: async e => {
            if (G.current !== t) return e;
            let n = {
              ...L.current
            };
            for (let t of e) n[t.id] ||= t;
            return L.current = n, setAttachmentRegistry(n), e;
          }
        });
        G.current = t;
        let n = [];
        function s(e, s) {
          t.on(e, s), n.push(() => t.off(e, s));
        }
        return s("messagesAdded", e => {
          R(t => [...t, ...e]), K();
        }), s("closed", () => {
          P(false), setTimeout(() => {
            W.current?.focus();
          }, 100);
        }), s("error", e => {
          console.error("Error in generator:", e), F(e?.message || S({
            id: "Vw8l6h"
          }));
        }), t;
      }, [U, plugins, pluginsUserSettings, K, createGenerator, S]);
    (0, React.useEffect)(() => () => {
      G.current?.stop();
    }, []);
    let Y = (0, React.useCallback)(e => I.find(t => "tool" === t.role && t.tool_call_id === e?.id), [I]),
      J = (0, React.useCallback)(({
        toolCall
      }) => {
        let t = Y(toolCall);
        onToolCallDetailsClick?.({
          functionArguments: (0, ChatUtilitiesApi.tryParseJson)(toolCall.function.arguments),
          toolResponse: (0, ChatUtilitiesApi.o_)(t),
          error: t?.format === "error" ? t.content || S({
            id: "OvFVjH"
          }) : null
        });
      }, [Y, onToolCallDetailsClick, S]),
      Z = (0, React.useCallback)(t => t.pluginUUID ? plugins.find(e => e.uuid === t.pluginUUID) : t.function ? plugins.find(e => Array.isArray(e.mcpDetails?.tools) ? e.mcpDetails.tools.some(e => e === t.function.name) : e.id === t.function.name) : void 0, [plugins]),
      Q = I.slice().reverse().find(e => "user" === e.role),
      ee = <div className={(0, ChatUtilitiesApi.joinClassNames)("bg-white p-4 flex flex-col gap-4 h-full dark:bg-white/5 ", withBorders ? "border border-slate-200 dark:border-white/10 rounded-xl" : "")} style={{
        maxHeight: maxHeight || "80vh"
      }}>
          {[plugins.length || showModelPicker ? <div className={"flex items-center justify-between gap-4 flex-wrap"}>
                {[plugins.length ? <div className={"space-y-1"}>
                      {[<div className={"text-xs font-semibold"}>
                          {<LinguiReact.O id={"SQGxEV"} />}
                        </div>, <div className={"flex items-center justify-start gap-4 flex-wrap"}>
                          {plugins.map(e => <div className={"text-sm text-slate-500 inline-flex items-center justify-start gap-2"} key={e.uuid}>
                              {[<PluginIconApi.f plugin={e} />, <span>{e.title}</span>]}
                            </div>)}
                        </div>]}
                    </div> : <div />, showModelPicker ? <div className={"flex items-center justify-end"}>
                      {<div className={"flex items-center justify-end gap-2 max-w-sm"}>
                          {[<ModelSelectorApi.f model={model} setModel={e => {
                setModel(e), onModelChange?.(e);
              }} allModels={availableModels} size={"small"} />, <ThemedButton data-element-id={"simple-chat-clear-context-button"} onClick={() => {
                z((0, UuidUtilitiesApi.f)()), R([]), F(""), P(false), G.current?.stop(), G.current = null, L.current = initialAttachmentRegistry, setAttachmentRegistry(initialAttachmentRegistry);
              }} theme={"white"} className={"!w-10 !px-0 !aspect-square"} data-tooltip-id={"global"} data-tooltip-content={S({
                id: "B3nz9K"
              })}>
                              {<ScreenWakeLockAndIconSection1.f className={"w-5 h-5"} />}
                            </ThemedButton>]}
                        </div>}
                    </div> : null]}
              </div> : null, <div ref={divRef} className={"max-w-2xl mx-auto w-full flex-grow overflow-y-auto custom-scrollbar"}>
              {[0 === I.length ? <div className={"text-center text-slate-500 dark:text-slate-400 px-4 pb-4 pt-1 italic text-sm"}>
                    {emptyPlaceholder || S({
              id: "lOG7Xw"
            })}
                  </div> : null, I.map((e, n) => <div className={"px-4 rounded-lg mb-2"} key={n}>
                    {<MessageContentApi.f fontSize={"small"} message={e} showActions={false} showAvatar={false} showThinkingBlock={true} onToolCallClick={J} getToolResultMessage={Y} lookupPluginByCallParam={Z} />}
                  </div>), $ ? <div className={"px-4 py-2 bg-red-100 text-red-800 rounded-lg mb-2"}>
                    {<p className={"text-sm"}>{$}</p>}
                  </div> : null, E ? <div className={"px-6 my-4"}>{<LoadingSpinner />}</div> : null]}
            </div>, <div>
              {<DocumentUploadAndTextInputApi.f ref={W} onSend={t => {
            (t => {
              if (E || !t) return;
              let n = "string" == typeof t || Array.isArray(t) ? {
                role: "user",
                content: t
              } : null;
              n ? (X().run({
                model,
                pluginUUIDs: plugins.map(e => e.uuid),
                historyMessages: [...implicitHistoryMessages, ...I, n],
                contextVariables: {
                  chatID: U
                }
              }), R(e => [...e, n]), K(), P(true), F(null)) : F(S({
                id: "vxdlS2"
              }));
            })(t);
          }} showRegenerate={showRegenerate && !!Q} onRegenerate={() => {
            if (E) return;
            let t = I.slice().reverse().find(e => "user" === e.role);
            if (!t) return;
            let n = I.lastIndexOf(t),
              s = I.slice(0, n + 1);
            X().run({
              model,
              pluginUUIDs: plugins.map(e => e.uuid),
              historyMessages: s,
              contextVariables: {
                chatID: U
              }
            }), R(s), F(""), P(true);
          }} disabled={E} defaultInputText={defaultInputText} onEscapeWithoutContent={onEscapeWithoutContent} />}
            </div>]}
        </div>;
    return <AttachmentAndImageViewerSection4.U attachmentRegistry={attachmentRegistry}>{ee}</AttachmentAndImageViewerSection4.U>;
  }
};
export { EmbeddedChatApi };
