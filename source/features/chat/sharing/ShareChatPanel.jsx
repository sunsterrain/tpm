import { useMountEffect } from "../../../shared/hooks/useMountEffect.js";
import { useUserProfiles } from "../../account/accountPreferences.js";
import dynamic from "next/dynamic";
import { DynamicImportReloadButton } from "../../workspace/DynamicImportReloadButton.jsx";
import { IS_TYPINGMIND_MAC_APP } from "../../../shared/utils/browser.js";
import { JsonFileIcon } from "../../../shared/icons/JsonFileIcon.jsx";
import { CloudIcon } from "../../../shared/icons/CloudIcon.jsx";
import { DocumentTextIcon } from "../../../shared/icons/DocumentTextIcon.jsx";
import { PdfFileIcon } from "../../../shared/icons/PdfFileIcon.jsx";
import { FeatureUpgradeNotice } from "../../account/FeatureUpgradeNotice.jsx";
import { getAppStorage } from "../../../services/storage/Storage.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useInstalledModels } from "../../models/useInstalledModels.js";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { CloudShare } from "./CloudShare.jsx";
import { TranscriptExport } from "./TranscriptExport.jsx";
import { FineTuneExport } from "./FineTuneExport.jsx";
import { DialogHeading } from "../../../shared/ui/DialogHeading.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import { ActionButton } from "../../../shared/ui/ActionButton.jsx";
import { TextLink } from "../../../shared/ui/TextLink.jsx";

const LazyShareChatHtml = dynamic(
  () => import("./ShareChatHtml.jsx").then((module) => module.ShareChatHtmlApi),
  {
    loading: DynamicImportReloadButton,
  },
);

function ShareModeContent({
  shareMode,
  chatData,
  showManageSharedLinks,
  onOpenManageSharedLinks,
  exportedChatData,
  isDisabled,
  setShareMode,
  onPrint,
}) {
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
              data-element-id="share-chat-secret-link-button"
              disabled={isDisabled}
              onClick={() => setShareMode("typingmind")}
              gap="space1"
            >
              <CloudIcon className="h-5 w-5" />
              <span>
                <Trans id="WNypG5" /* Secret Link */ />
              </span>
            </ActionButton>
          </Row>
          <div>
            <Trans
              id="qedMtm" /* Upload and create a secret link that can be viewed by anyone who has the link. */
            />
          </div>
          <Row justify="end">
            <ActionButton
              data-element-id="share-chat-markdown-button"
              disabled={isDisabled}
              onClick={() => setShareMode("text")}
              gap="space1"
            >
              <DocumentTextIcon className="h-5 w-5" />
              <span>
                <Trans id="yJvxHg" /* Text (Markdown) */ />
              </span>
            </ActionButton>
          </Row>
          <div>
            <Trans id="TwWdwu" /* Share conversation in Markdown text format */ />
          </div>
          <Row justify="end">
            <ActionButton
              data-element-id="share-chat-json-button"
              disabled={isDisabled}
              onClick={() => setShareMode("json-fine-tune")}
              gap="space1"
            >
              <JsonFileIcon className="h-5 w-5" />
              <span>
                <Trans id="B2Zb_F" /* JSON */ />
              </span>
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
              data-element-id="share-chat-html-button"
              disabled={isDisabled}
              onClick={() => setShareMode("html")}
              gap="space1"
            >
              <DocumentTextIcon className="h-5 w-5" />
              <span>
                <Trans id="94nlq2" /* HTML Webpage */ />
              </span>
            </ActionButton>
          </Row>
          <div>
            <Trans id="5zYChD" /* Share conversation in HTML format */ />
          </div>
          {!IS_TYPINGMIND_MAC_APP && (
            <>
              <Row justify="end">
                <ActionButton
                  data-element-id="share-chat-print-button"
                  disabled={isDisabled}
                  onClick={onPrint}
                  gap="space1"
                >
                  <PdfFileIcon className="h-5 w-5" />
                  <span>
                    <Trans id="R3vQ4L" /* Print / PDF */ />
                  </span>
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

export function ShareChatPanel({
  chatID,
  onPrint,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  const [userProfiles] = useUserProfiles([]);
  const matchingUserProfile = (userProfiles || []).find((userProfile) => userProfile.isCurrent);
  const [shareMode, setShareMode] = useState("");
  const [chatData, setChatData] = useState(null);
  const { getModelInfo } = useInstalledModels();
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  useMountEffect(() => {
    (async () => {
      const storedChat = await getAppStorage().get("CHAT_" + chatID);
      if (storedChat) {
        const isPublicModel = (modelInfo) => modelInfo && !modelInfo.source && !modelInfo.system;
        const modelInfo = getModelInfo(storedChat.model);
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
          messages: storedChat.messages.map((message) => {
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
                  const modelInfo = getModelInfo(response.model);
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
        messages: chatData.messages.flatMap((message) => {
          if (message.type === "tm_multi_responses") {
            const found =
              message.responses?.find(
                (response) =>
                  response.id === (message.primaryResponseID || message.responses[0]?.id),
              ) || message.responses?.[0];
            return (found?.messages || []).filter(Boolean);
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
