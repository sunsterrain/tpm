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
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Button } from "../components/ui/Button.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
export function ShareChatLink({
  chatID,
  onPrint,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  let [userProfiles6] = useUserProfiles6([]),
    found = (userProfiles6 || []).find((item) => item.isCurrent),
    [text, setText] = React.useState(""),
    [chatData, setChatData] = React.useState(null),
    { getModelInfo } = InstalledModelsHook(),
    chatRuntimeContext = useChatRuntimeContext(),
    { chatFeatures } = chatRuntimeContext.serverHostConfig;
  MountEffectHook(() => {
    (async () => {
      let value = await getAppStorage().get("CHAT_" + chatID);
      if (value) {
        let callback = (value2) => value2 && !value2.source && !value2.system,
          modelInfo = getModelInfo(value.model);
        setChatData({
          ...value,
          modelInfo: callback(modelInfo)
            ? {
                title: modelInfo.title,
                iconUrl: modelInfo.iconUrl,
              }
            : undefined,
          character: value.character
            ? {
                id: value.character.id,
                title: value.character.title,
                description: value.character.description,
                avatarURL: value.character.avatarURL,
              }
            : undefined,
          messages: value.messages.map((message) => {
            if (message.role === "system") {
              let {
                isPinned: isPinned2,
                threads: threads2,
                ...value2
              } = message;
              return {
                ...value2,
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
                  .map((item) => {
                    let modelInfo2 = getModelInfo(item.model);
                    return {
                      id: item.id,
                      model: item.model,
                      ...(callback(modelInfo2)
                        ? {
                            modelInfo: {
                              title: modelInfo2.title,
                              iconUrl: modelInfo2.iconUrl,
                            },
                          }
                        : {}),
                      combined: item.combined,
                      finalizePrompt: item.finalizePrompt,
                      error: item.error,
                      messages: (item.messages || [])
                        .filter(Boolean)
                        .map((item2) => {
                          let {
                            isPinned: isPinned2,
                            threads: threads2,
                            ...value2
                          } = item2;
                          return value2;
                        }),
                    };
                  }),
              };
            let { isPinned, threads, ...value3 } = message;
            return value3;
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
  let isDisabled = !chatRuntimeContext.userCanUse("share"),
    chatData2 = chatData
      ? {
          ...chatData,
          messages: chatData.messages.flatMap((message) => {
            if (message.type === "tm_multi_responses") {
              let found2 =
                message.responses?.find(
                  (response) =>
                    response.id ===
                    (message.primaryResponseID || message.responses[0]?.id),
                ) || message.responses?.[0];
              return (found2?.messages || []).filter(Boolean);
            }
            return message;
          }),
        }
      : null;
  return (
    <div>
      <Text as="h2" scale="xl" weight="semibold" layout="center">
        <Trans id="uD5_Z-" />
      </Text>
      {text === "typingmind" ? (
        <CloudShare
          chatData={chatData}
          showManageSharedLinks={showManageSharedLinks}
          onOpenManageSharedLinks={onOpenManageSharedLinks}
        />
      ) : text === "text" ? (
        <TextShareCopyButtonView chatData={chatData2} />
      ) : text === "html" ? (
        <LazyShareChatHtml chatData={chatData2} />
      ) : text === "json-fine-tune" ? (
        <ShareFineTuneCopyButtonView chatData={chatData2} />
      ) : (
        <div>
          {isDisabled ? (
            <Stack mt="2">
              <FeatureUpgradeNotice />
            </Stack>
          ) : (
            <Stack textSize="lg" weight="semibold" textAlign="center">
              <Trans id="D0hPsf" />
            </Stack>
          )}
          <Stack my="4">
            <ResponsiveGrid columns={2} gap={4} align="center">
              <Stack layout="row" align="center" justify="end">
                <Button
                  data-element-id="share-chat-secret-link-button"
                  disabled={isDisabled}
                  onClick={() => setText("typingmind")}
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="space1"
                  focusRing
                  scale="sm"
                  padding="md"
                >
                  <CloudIcon className="h-5 w-5" />
                  <span>
                    <Trans id="WNypG5" />
                  </span>
                </Button>
              </Stack>
              <div>
                <Trans id="qedMtm" />
              </div>
              <Stack layout="row" align="center" justify="end">
                <Button
                  data-element-id="share-chat-markdown-button"
                  disabled={isDisabled}
                  onClick={() => setText("text")}
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="space1"
                  focusRing
                  scale="sm"
                  padding="md"
                >
                  <DocumentTextIcon className="h-5 w-5" />
                  <span>
                    <Trans id="yJvxHg" />
                  </span>
                </Button>
              </Stack>
              <div>
                <Trans id="TwWdwu" />
              </div>
              <Stack layout="row" align="center" justify="end">
                <Button
                  data-element-id="share-chat-json-button"
                  disabled={isDisabled}
                  onClick={() => setText("json-fine-tune")}
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="space1"
                  focusRing
                  scale="sm"
                  padding="md"
                >
                  <JsonFileIcon className="h-5 w-5" />
                  <span>
                    <Trans id="B2Zb_F" />
                  </span>
                </Button>
              </Stack>
              <div>
                <Trans
                  id="XJyskP"
                  components={{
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
              <Stack layout="row" align="center" justify="end">
                <Button
                  data-element-id="share-chat-html-button"
                  disabled={isDisabled}
                  onClick={() => setText("html")}
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="space1"
                  focusRing
                  scale="sm"
                  padding="md"
                >
                  <DocumentTextIcon className="h-5 w-5" />
                  <span>
                    <Trans id="94nlq2" />
                  </span>
                </Button>
              </Stack>
              <div>
                <Trans id="5zYChD" />
              </div>
              {!IS_TYPINGMIND_MAC_APP && (
                <ReactJsxRuntime.Fragment>
                  <Stack layout="row" align="center" justify="end">
                    <Button
                      data-element-id="share-chat-print-button"
                      disabled={isDisabled}
                      onClick={onPrint}
                      variant="primary"
                      rounded="md"
                      weight="medium"
                      layout="inlineRow"
                      gap="space1"
                      focusRing
                      scale="sm"
                      padding="md"
                    >
                      <PdfFileIcon className="h-5 w-5" />
                      <span>
                        <Trans id="R3vQ4L" />
                      </span>
                    </Button>
                  </Stack>
                  <div>
                    <Trans id="8AUk5H" />
                  </div>
                </ReactJsxRuntime.Fragment>
              )}
            </ResponsiveGrid>
          </Stack>
        </div>
      )}
    </div>
  );
}
