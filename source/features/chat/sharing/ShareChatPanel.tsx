import { ShareOption } from "../../../shared/ui/ShareOption.tsx";
import { useMountEffect } from "../../../shared/hooks/useMountEffect.ts";
import { useUserProfiles } from "../../account/accountPreferences.ts";
import dynamic from "next/dynamic";
import { DynamicImportReloadButton } from "../../workspace/DynamicImportReloadButton.tsx";
import { IS_TYPINGMIND_MAC_APP } from "../../../shared/utils/browser.ts";
import {
  JsonFileIcon,
  CloudIcon,
  DocumentTextIcon,
  PdfFileIcon,
} from "../../../shared/icons/libraryIcons.ts";
import { FeatureUpgradeNotice } from "../../account/FeatureUpgradeNotice.tsx";
import { getAppStorage } from "../../../services/storage/Storage.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { Trans } from "@lingui/react";
import { useState, type Dispatch, type MouseEventHandler, type SetStateAction } from "react";
import { CloudShare } from "./CloudShare.tsx";
import { TranscriptExport } from "./TranscriptExport.tsx";
import { FineTuneExport } from "./FineTuneExport.tsx";

import type { Message, Model } from "../../../shared/types";

const LazyShareChatHtml = dynamic(
  () => import("./ShareChatHtml.tsx").then((module) => module.ShareChatHtmlApi),
  {
    loading: DynamicImportReloadButton,
  },
);

interface ShareModeContentProps {
  shareMode: string;
  chatData: any;
  showManageSharedLinks: boolean;
  onOpenManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
  exportedChatData: any;
  isDisabled: boolean;
  setShareMode: Dispatch<SetStateAction<string>>;
  onPrint: MouseEventHandler<HTMLButtonElement>;
}

function ShareModeContent({
  shareMode,
  chatData,
  showManageSharedLinks,
  onOpenManageSharedLinks,
  exportedChatData,
  isDisabled,
  setShareMode,
  onPrint,
}: ShareModeContentProps) {
  if (shareMode === "typingmind")
    return (
      <CloudShare
        chatData={chatData}
        showManageSharedLinks={showManageSharedLinks}
        onOpenManageSharedLinks={onOpenManageSharedLinks}
      />
    );
  if (shareMode === "text") return <TranscriptExport chatData={exportedChatData} />;
  if (shareMode === "html") return <LazyShareChatHtml chatData={exportedChatData} />;
  if (shareMode === "json-fine-tune") return <FineTuneExport chatData={exportedChatData} />;
  return (
    <div>
      {isDisabled ? (
        <div className="mt-2">
          <FeatureUpgradeNotice />
        </div>
      ) : (
        <div className="text-lg font-semibold text-center">
          <Trans id="How do you want to share this chat?" />
        </div>
      )}
      <div className="my-4">
        <div className="grid grid-cols-2 gap-4 items-center">
          <ShareOption
            icon={<CloudIcon className="h-5 w-5" />}
            elementID="share-chat-secret-link-button"
            disabled={isDisabled}
            onClick={() => setShareMode("typingmind")}
            label={<Trans id="Secret Link" />}
          >
            <Trans id="Upload and create a secret link that can be viewed by anyone who has the link." />
          </ShareOption>
          <ShareOption
            icon={<DocumentTextIcon className="h-5 w-5" />}
            elementID="share-chat-markdown-button"
            disabled={isDisabled}
            onClick={() => setShareMode("text")}
            label={<Trans id="Text (Markdown)" />}
          >
            <Trans id="Share conversation in Markdown text format" />
          </ShareOption>
          <ShareOption
            icon={<JsonFileIcon className="h-5 w-5" />}
            elementID="share-chat-json-button"
            disabled={isDisabled}
            onClick={() => setShareMode("json-fine-tune")}
            label={<Trans id="JSON" />}
          >
            <Trans
              id="Download as JSON file that can be used for <0>fine-tuning</0>"
              components={{
                0: (
                  <a
                    data-element-id="share-chat-fine-tuning-docs-link"
                    href="https://platform.openai.com/docs/guides/fine-tuning/fine-tuning-examples"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-blue-500 font-semibold"
                  />
                ),
              }}
            />
          </ShareOption>
          <ShareOption
            icon={<DocumentTextIcon className="h-5 w-5" />}
            elementID="share-chat-html-button"
            disabled={isDisabled}
            onClick={() => setShareMode("html")}
            label={<Trans id="HTML Webpage" />}
          >
            <Trans id="Share conversation in HTML format" />
          </ShareOption>
          {!IS_TYPINGMIND_MAC_APP && (
            <ShareOption
              icon={<PdfFileIcon className="h-5 w-5" />}
              elementID="share-chat-print-button"
              disabled={isDisabled}
              onClick={onPrint}
              label={<Trans id="Print / PDF" />}
            >
              <Trans id="Print this page or save as PDF" />
            </ShareOption>
          )}
        </div>
      </div>
    </div>
  );
}

interface ShareChatPanelProps {
  chatID: string;
  onPrint: MouseEventHandler<HTMLButtonElement>;
  onOpenManageSharedLinks: () => void;
  showManageSharedLinks: boolean;
}

export function ShareChatPanel({
  chatID,
  onPrint,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}: ShareChatPanelProps) {
  const [userProfiles] = useUserProfiles([]);
  const matchingUserProfile = (userProfiles || []).find((userProfile) => userProfile.isCurrent);
  const [shareMode, setShareMode] = useState("");
  const [chatData, setChatData] = useState<any>(null);
  const { getModelInfo } = useInstalledModels();
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  useMountEffect(() => {
    (async () => {
      const storedChat = await getAppStorage().get("CHAT_" + chatID);
      if (storedChat) {
        const isPublicModel = (modelInfo: Model) =>
          modelInfo && !modelInfo.source && !modelInfo.system;
        const modelInfo = getModelInfo(storedChat.model)!;
        setChatData({
          ...storedChat,
          modelInfo: isPublicModel(modelInfo)
            ? {
                title: modelInfo.title,
                iconUrl: modelInfo.iconUrl,
              }
            : undefined,
          character: storedChat.character
            ? {
                id: storedChat.character.id,
                title: storedChat.character.title,
                description: storedChat.character.description,
                avatarURL: storedChat.character.avatarURL,
              }
            : undefined,
          messages: storedChat.messages.map((message: Message) => {
            if (message.role === "system") {
              const { isPinned, threads, ...rest } = message;
              return {
                ...rest,
                content: message.originalContent,
              };
            }
            if (message.type === "tm_multi_responses")
              return {
                uuid: message.uuid,
                type: message.type,
                primaryResponseID: message.primaryResponseID || null,
                responses: (message.responses || []).filter(Boolean).map((response) => {
                  const modelInfo = getModelInfo(response.model)!;
                  return {
                    id: response.id,
                    model: response.model,
                    ...(isPublicModel(modelInfo)
                      ? {
                          modelInfo: {
                            title: modelInfo.title,
                            iconUrl: modelInfo.iconUrl,
                          },
                        }
                      : {}),
                    combined: response.combined,
                    finalizePrompt: response.finalizePrompt,
                    error: response.error,
                    messages: (response.messages || []).filter(Boolean).map((message) => {
                      const { isPinned, threads, ...rest } = message;
                      return rest;
                    }),
                  };
                }),
              };
            const { isPinned, threads, ...rest } = message;
            return rest;
          }),
          ...(matchingUserProfile?.picURL
            ? {
                userProfilePicURL: matchingUserProfile.picURL,
              }
            : {}),
        });
      }
    })();
  });
  const isDisabled = !chatRuntimeContext.userCanUse("share");
  const exportedChatData = chatData
    ? {
        ...chatData,
        messages: chatData.messages.flatMap((message: Message) => {
          if (message.type === "tm_multi_responses") {
            const shownResponse =
              message.responses?.find(
                (response) =>
                  response.id === (message.primaryResponseID || message.responses![0]?.id),
              ) || message.responses?.[0];
            return (shownResponse?.messages || []).filter(Boolean);
          }
          return message;
        }),
      }
    : null;
  return (
    <div>
      <h2 className="text-center text-xl font-semibold">
        <Trans id="Share This Chat" />
      </h2>
      <ShareModeContent
        shareMode={shareMode}
        chatData={chatData}
        showManageSharedLinks={showManageSharedLinks}
        onOpenManageSharedLinks={onOpenManageSharedLinks}
        exportedChatData={exportedChatData}
        isDisabled={isDisabled}
        setShareMode={setShareMode}
        onPrint={onPrint}
      />
    </div>
  );
}
