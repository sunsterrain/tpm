import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { useUserProfiles6, LazyShareChatHtml } from "../ChatPage.jsx";
import { IS_TYPINGMIND_MAC_APP } from "../ChatUtilities.jsx";
import { JsonFileIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import {
  CloudIcon,
  DocumentTextIcon,
  PdfFileIcon,
} from "../icons/ReactIconsLargeSolidPack.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { getAppStorage } from "../Storage.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
import { CloudShare } from "./CloudShare.jsx";
import { TextShareCopyButtonView } from "./TextShareCopyButtonView.jsx";
import { ShareFineTuneCopyButtonView } from "./ShareFineTuneCopyButtonView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function ShareChatLink({
  chatID,
  onPrint,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  let [userProfiles6] = useUserProfiles6([]),
    i = (userProfiles6 || []).find((e) => e.isCurrent),
    [r, l] = React.useState(""),
    [chatData, setChatData] = React.useState(null),
    { getModelInfo } = InstalledModelsHook(),
    u = useChatRuntimeContext(),
    { chatFeatures } = u.serverHostConfig;
  MountEffectHook(() => {
    (async () => {
      let t = await getAppStorage().get("CHAT_" + chatID);
      if (t) {
        let e = (e) => e && !e.source && !e.system,
          s = getModelInfo(t.model);
        setChatData({
          ...t,
          modelInfo: e(s)
            ? {
                title: s.title,
                iconUrl: s.iconUrl,
              }
            : void 0,
          character: t.character
            ? {
                id: t.character.id,
                title: t.character.title,
                description: t.character.description,
                avatarURL: t.character.avatarURL,
              }
            : void 0,
          messages: t.messages.map((t) => {
            if ("system" === t.role) {
              let { isPinned: e, threads: s, ...a } = t;
              return {
                ...a,
                content: t.originalContent,
              };
            }
            if ("tm_multi_responses" === t.type)
              return {
                uuid: t.uuid,
                type: t.type,
                primaryResponseID: t.primaryResponseID || null,
                responses: (t.responses || []).filter(Boolean).map((t) => {
                  let s = getModelInfo(t.model);
                  return {
                    id: t.id,
                    model: t.model,
                    ...(e(s)
                      ? {
                          modelInfo: {
                            title: s.title,
                            iconUrl: s.iconUrl,
                          },
                        }
                      : {}),
                    combined: t.combined,
                    finalizePrompt: t.finalizePrompt,
                    error: t.error,
                    messages: (t.messages || []).filter(Boolean).map((e) => {
                      let { isPinned: t, threads: s, ...a } = e;
                      return a;
                    }),
                  };
                }),
              };
            let { isPinned, threads, ...n } = t;
            return n;
          }),
          ...(i?.picURL
            ? {
                userProfilePicURL: i.picURL,
              }
            : {}),
        });
      }
    })();
  });
  let x = !u.userCanUse("share"),
    p = chatData
      ? {
          ...chatData,
          messages: chatData.messages.flatMap((e) => {
            if ("tm_multi_responses" === e.type) {
              let t =
                e.responses?.find(
                  (t) => t.id === (e.primaryResponseID || e.responses[0]?.id),
                ) || e.responses?.[0];
              return (t?.messages || []).filter(Boolean);
            }
            return e;
          }),
        }
      : null;
  return (
    <div>
      <h2 className="text-xl font-semibold text-center">
        <Trans id="uD5_Z-" />
      </h2>
      {"typingmind" === r ? (
        <CloudShare
          chatData={chatData}
          showManageSharedLinks={showManageSharedLinks}
          onOpenManageSharedLinks={onOpenManageSharedLinks}
        />
      ) : "text" === r ? (
        <TextShareCopyButtonView chatData={p} />
      ) : "html" === r ? (
        <LazyShareChatHtml chatData={p} />
      ) : "json-fine-tune" === r ? (
        <ShareFineTuneCopyButtonView chatData={p} />
      ) : (
        <div>
          {x ? (
            <div className="mt-2">
              <FeatureUpgradeNotice />
            </div>
          ) : (
            <div className="text-lg font-semibold text-center">
              <Trans id="D0hPsf" />
            </div>
          )}
          <div className="my-4">
            <div className="grid grid-cols-2 gap-4 items-center">
              <div className="flex items-center justify-end">
                <button
                  data-element-id="share-chat-secret-link-button"
                  disabled={x}
                  onClick={() => l("typingmind")}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
                >
                  <CloudIcon className="h-5 w-5" />
                  <span>
                    <Trans id="WNypG5" />
                  </span>
                </button>
              </div>
              <div>
                <Trans id="qedMtm" />
              </div>
              <div className="flex items-center justify-end">
                <button
                  data-element-id="share-chat-markdown-button"
                  disabled={x}
                  onClick={() => l("text")}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
                >
                  <DocumentTextIcon className="h-5 w-5" />
                  <span>
                    <Trans id="yJvxHg" />
                  </span>
                </button>
              </div>
              <div>
                <Trans id="TwWdwu" />
              </div>
              <div className="flex items-center justify-end">
                <button
                  data-element-id="share-chat-json-button"
                  disabled={x}
                  onClick={() => l("json-fine-tune")}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
                >
                  <JsonFileIcon className="h-5 w-5" />
                  <span>
                    <Trans id="B2Zb_F" />
                  </span>
                </button>
              </div>
              <div>
                <Trans
                  id="XJyskP"
                  components={{
                    0: (
                      <a
                        data-element-id="share-chat-fine-tuning-docs-link"
                        href="https://platform.openai.com/docs/guides/fine-tuning/fine-tuning-examples"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-blue-500 hover:underline"
                      />
                    ),
                  }}
                />
              </div>
              <div className="flex items-center justify-end">
                <button
                  data-element-id="share-chat-html-button"
                  disabled={x}
                  onClick={() => l("html")}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
                >
                  <DocumentTextIcon className="h-5 w-5" />
                  <span>
                    <Trans id="94nlq2" />
                  </span>
                </button>
              </div>
              <div>
                <Trans id="5zYChD" />
              </div>
              {!IS_TYPINGMIND_MAC_APP && (
                <ReactJsxRuntime.Fragment>
                  <div className="flex items-center justify-end">
                    <button
                      data-element-id="share-chat-print-button"
                      disabled={x}
                      onClick={onPrint}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-400"
                    >
                      <PdfFileIcon className="h-5 w-5" />
                      <span>
                        <Trans id="R3vQ4L" />
                      </span>
                    </button>
                  </div>
                  <div>
                    <Trans id="8AUk5H" />
                  </div>
                </ReactJsxRuntime.Fragment>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
