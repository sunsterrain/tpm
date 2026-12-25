import { useMountEffect } from "../ui/MountEffectHook.jsx";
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
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { CloudShare } from "./CloudShare.jsx";
import { TextShareCopyButton } from "./TextShareCopyButton.jsx";
import { ShareFineTuneCopyButton } from "./ShareFineTuneCopyButton.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
export function ShareChatLink({
  chatID,
  onPrint,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  const [userProfiles] = useUserProfiles6([]);
  const found = (userProfiles || []).find(
    (userProfile) => userProfile.isCurrent,
  );
  const [shareMode, setShareMode] = useState("");
  const [chatData, setChatData] = useState(null);
  const { getModelInfo } = useInstalledModels();
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  useMountEffect(() => {
    (async () => {
      const storedChat = await getAppStorage().get("CHAT_" + chatID);
      if (storedChat) {
        const isPublicModel = (modelInfo) =>
          modelInfo && !modelInfo.source && !modelInfo.system;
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
                responses: (message.responses || [])
                  .filter(Boolean)
                  .map((response) => {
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
                      messages: (response.messages || [])
                        .filter(Boolean)
                        .map((message) => {
                          const { isPinned, threads, ...rest } = message;
                          return rest;
                        }),
                    };
                  }),
              };
            const { isPinned, threads, ...rest } = message;
            return rest;
          }),
          ...(found?.picURL
            ? {
                userProfilePicURL: found.picURL,
              }
            : {}),
        });
      }
    })();
  });
  const isDisabled = !chatRuntimeContext.userCanUse("share");
  const chatData2 = chatData
    ? {
        ...chatData,
        messages: chatData.messages.flatMap((message) => {
          if (message.type === "tm_multi_responses") {
            const found =
              message.responses?.find(
                (response) =>
                  response.id ===
                  (message.primaryResponseID || message.responses[0]?.id),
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
      {shareMode === "typingmind" ? (
        <CloudShare
          chatData={chatData}
          showManageSharedLinks={showManageSharedLinks}
          onOpenManageSharedLinks={onOpenManageSharedLinks}
        />
      ) : shareMode === "text" ? (
        <TextShareCopyButton chatData={chatData2} />
      ) : shareMode === "html" ? (
        <LazyShareChatHtml chatData={chatData2} />
      ) : shareMode === "json-fine-tune" ? (
        <ShareFineTuneCopyButton chatData={chatData2} />
      ) : (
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
                <Trans
                  id="TwWdwu" /* Share conversation in Markdown text format */
                />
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
      )}
    </div>
  );
}
