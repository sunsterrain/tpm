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
import { useState } from "react";
import { CloudShare } from "./CloudShare.tsx";
import { TranscriptExport } from "./TranscriptExport.tsx";
import { FineTuneExport } from "./FineTuneExport.tsx";
import { DialogHeading } from "../../../shared/ui/DialogHeading.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import { ActionButton } from "../../../shared/ui/ActionButton.tsx";
import { TextLink } from "../../../shared/ui/TextLink.tsx";
import type { Message, Model } from "../../../shared/types";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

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
        <Stack mt="2">
          <FeatureUpgradeNotice />
        </Stack>
      ) : (
        <Stack textSize="lg" weight="semibold" textAlign="center">
          <Trans id="D0hPsf" /* How do you want to share this chat? */ />
        </Stack>
      )}
      <Stack my="4">
        <ResponsiveGrid columns={2} gap={4} align="center">
          <Row justify="end">
            <ActionButton
              icon={<CloudIcon className="h-5 w-5" />}
              data-element-id="share-chat-secret-link-button"
              disabled={isDisabled}
              onClick={() => setShareMode("typingmind")}
              gap="space1"
            >
              <Trans id="WNypG5" /* Secret Link */ />
            </ActionButton>
          </Row>
          <div>
            <Trans
              id="qedMtm" /* Upload and create a secret link that can be viewed by anyone who has the link. */
            />
          </div>
          <Row justify="end">
            <ActionButton
              icon={<DocumentTextIcon className="h-5 w-5" />}
              data-element-id="share-chat-markdown-button"
              disabled={isDisabled}
              onClick={() => setShareMode("text")}
              gap="space1"
            >
              <Trans id="yJvxHg" /* Text (Markdown) */ />
            </ActionButton>
          </Row>
          <div>
            <Trans id="TwWdwu" /* Share conversation in Markdown text format */ />
          </div>
          <Row justify="end">
            <ActionButton
              icon={<JsonFileIcon className="h-5 w-5" />}
              data-element-id="share-chat-json-button"
              disabled={isDisabled}
              onClick={() => setShareMode("json-fine-tune")}
              gap="space1"
            >
              <Trans id="B2Zb_F" /* JSON */ />
            </ActionButton>
          </Row>
          <div>
            <Trans
              id="XJyskP"
              /* Download as JSON file that can be used for <0>fine-tuning</0> */ components={{
                0: (
                  <TextLink
                    data-element-id="share-chat-fine-tuning-docs-link"
                    href="https://platform.openai.com/docs/guides/fine-tuning/fine-tuning-examples"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="link"
                    weight="semibold"
                  />
                ),
              }}
            />
          </div>
          <Row justify="end">
            <ActionButton
              icon={<DocumentTextIcon className="h-5 w-5" />}
              data-element-id="share-chat-html-button"
              disabled={isDisabled}
              onClick={() => setShareMode("html")}
              gap="space1"
            >
              <Trans id="94nlq2" /* HTML Webpage */ />
            </ActionButton>
          </Row>
          <div>
            <Trans id="5zYChD" /* Share conversation in HTML format */ />
          </div>
          {!IS_TYPINGMIND_MAC_APP && (
            <>
              <Row justify="end">
                <ActionButton
                  icon={<PdfFileIcon className="h-5 w-5" />}
                  data-element-id="share-chat-print-button"
                  disabled={isDisabled}
                  onClick={onPrint}
                  gap="space1"
                >
                  <Trans id="R3vQ4L" /* Print / PDF */ />
                </ActionButton>
              </Row>
              <div>
                <Trans id="8AUk5H" /* Print this page or save as PDF */ />
              </div>
            </>
          )}
        </ResponsiveGrid>
      </Stack>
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
      <DialogHeading>
        <Trans id="uD5_Z-" /* Share This Chat */ />
      </DialogHeading>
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
