import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import { useState } from "react";
import { messageFWsBTs7 } from "../ChatPage.jsx";
import { ShareOutlineIcon } from "../icons/ReactIconsMediumPack.jsx";
import {
  getBlobAsDataURL,
  collectLocalBlobAttachments,
  getPluginFunctions,
} from "../ChatStorage.jsx";
import { collectReferencedAttachmentIds } from "../chat/AttachmentReferenceResolver.jsx";
import { getApiOrigin, cloneValue, md5Hash } from "../ChatUtilities.jsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { handleMessagesIsHiddenToolCall } from "./handleMessagesIsHiddenToolCall.jsx";
import pick from "lodash/pick";
import stableStringify from "fast-json-stable-stringify";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
export function CloudShare({
  chatData,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  const [state, setState] = useState(null);
  const [isShareLinkCopied, setIsShareLinkCopied] = useState(false);
  const [isDeleteLinkCopied, setIsDeleteLinkCopied] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [userMessage, setUserMessage] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const { i18n } = useLingui();
  const { allPlugins } = useAvailablePlugins();
  const handleClick = async () => {
    setIsSharing(true);
    setUserMessage("");
    try {
      const apiOrigin = getApiOrigin(
        chatRuntimeContext.serverHostConfig?.orgURL,
      );
      const cloneValueResult = cloneValue(chatData);
      cloneValueResult.messages = (({ messages, plugins }) => {
        let filteredPlugins;
        return handleMessagesIsHiddenToolCall({
          messages,
          isHiddenToolCall:
            ((filteredPlugins = (plugins || []).filter(Boolean)),
            (toolCall) =>
              !!(({ plugins, toolCall }) => {
                if (toolCall?.pluginUUID)
                  return plugins.find(
                    (plugin) => plugin.uuid === toolCall.pluginUUID,
                  );
                const name = toolCall?.function?.name;
                if (name)
                  return plugins.find((plugin) =>
                    Array.isArray(plugin.mcpDetails?.tools)
                      ? plugin.mcpDetails.tools.includes(name)
                      : plugin.id === name ||
                        getPluginFunctions(plugin).some(
                          (pluginFunction) =>
                            pluginFunction.openaiSpec?.name === name,
                        ),
                  );
              })({
                plugins: filteredPlugins,
                toolCall,
              })?.hideUsageInUserConversation),
        });
      })({
        messages: cloneValueResult.messages,
        plugins: allPlugins,
      });
      cloneValueResult.attachmentRegistry = pick(
        cloneValueResult.attachmentRegistry,
        collectReferencedAttachmentIds(cloneValueResult.messages),
      );
      let hasMissingAttachment = false;
      for (const localBlobAttachment of collectLocalBlobAttachments(
        cloneValueResult,
      )) {
        const blobAsDataURL = await getBlobAsDataURL(
          localBlobAttachment.localBlobID,
        ).catch((error) => {
          console.error("Failed to read shared chat attachment", error);
          return null;
        });
        for (const path of [
          localBlobAttachment.path,
          localBlobAttachment.duplicateBlobPath,
        ].filter(Boolean))
          ObjectPathPatcher({
            object: cloneValueResult,
            path,
            patch: (attachment) => {
              const base64 = attachment.metadata?.base64 || blobAsDataURL;
              if (!(base64 || attachment.sync?.url || attachment.text)) {
                hasMissingAttachment = true;
              }
              return {
                metadata: {
                  ...attachment.metadata,
                  localBlobID: undefined,
                  base64,
                },
              };
            },
          });
      }
      const md5HashResult = md5Hash(stableStringify(cloneValueResult));
      const response = await fetch(apiOrigin + "/api/share", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
        body: JSON.stringify({
          chatData: cloneValueResult,
          c: md5HashResult,
        }),
      });
      if (response.status === 413) {
        setUserMessage(
          CoreI18n._({
            id: "3IkOye" /* Share failed: Your chat is too large to share. Please contact support. */,
          }),
        );
        setIsSharing(false);
        return;
      }
      if (response.status >= 400) {
        const responseData = await response.json();
        setUserMessage(responseData.userMessage || i18n._(messageFWsBTs7));
        setIsSharing(false);
        return;
      }
      if (!response.ok) {
        setUserMessage(i18n._(messageFWsBTs7));
        setIsSharing(false);
        return;
      }
      const responseData = await response.json();
      setState(responseData);
      if (hasMissingAttachment) {
        toast(
          CoreI18n._({
            id: "Ixs_M0" /* Some attachments are not available in the shared chat. */,
          }),
        );
      }
    } catch (error) {
      setUserMessage(i18n._(messageFWsBTs7));
      console.error(error);
    }
    setIsSharing(false);
  };
  const apiOrigin = getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL);
  return (
    <div>
      {state ? (
        <div className={""}>
          <Stack my="4" textSize="lg" textAlign="center" weight="bold">
            <Trans id="Uautv5" /* 🎉 It's done! */ />
          </Stack>
          {showManageSharedLinks ? (
            <Stack my="4" textAlign="start">
              <Trans
                id="V5qHtW"
                /* Please make a copy of the links below, you can also manage all previous shared links in <0... */ components={{
                  0: (
                    <LinkButton
                      data-element-id="cloud-share-manage-links-button"
                      onClick={onOpenManageSharedLinks}
                      weight="semibold"
                      layout="inlineCenter"
                      gap="1"
                    />
                  ),
                }}
              />
            </Stack>
          ) : (
            <Stack my="4" textAlign="center">
              <Trans
                id="36Sd6M" /* Please make a copy of the links below, they will not be shown again. */
              />
            </Stack>
          )}
          <Stack my="4">
            <SplitRow>
              <Stack textSize="sm" weight="semibold" my="2">
                <Trans
                  id="uYL3GC" /* Your Public Link: (tap below to copy) */
                />
              </Stack>
              <div>
                {isShareLinkCopied
                  ? CoreI18n._({
                      id: "PiH3UR" /* Copied! */,
                    })
                  : ""}
              </div>
            </SplitRow>
            <Field
              data-element-id="cloud-share-share-link-input"
              onClick={() => {
                setIsShareLinkCopied(true);
                navigator.clipboard?.writeText(apiOrigin + state.shareLink);
              }}
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              value={apiOrigin + state.shareLink}
              readOnly={true}
            />
          </Stack>
          <Stack my="4">
            <SplitRow>
              <Stack
                textSize="sm"
                weight="semibold"
                my="2"
                className="text-red-500"
              >
                <Trans id="J5C0cq" /* To delete the link above, go here: */ />
              </Stack>
              <div>
                {isDeleteLinkCopied
                  ? CoreI18n._({
                      id: "PiH3UR" /* Copied! */,
                    })
                  : ""}
              </div>
            </SplitRow>
            <Field
              data-element-id="cloud-share-delete-link-input"
              onClick={() => {
                setIsDeleteLinkCopied(true);
                navigator.clipboard?.writeText(apiOrigin + state.deleteLink);
              }}
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              value={apiOrigin + state.deleteLink}
              readOnly={true}
            />
          </Stack>
        </div>
      ) : (
        <div>
          <Paragraph my="2" scale="lg">
            <b>
              <Trans
                id="iUoYrq"
                /* Share to <0>Cloud</0> */ components={{
                  0: <Text weight="semibold" className="text-blue-500" />,
                }}
              />
            </b>
          </Paragraph>
          <ul className="list-disc ps-4">
            <Stack as="li" my="2">
              <Trans
                id="tAhtTZ"
                /* This will <0>upload</0> your chat conversation to <1>{0}</1> and become <2>publicly access... */ values={{
                  0:
                    getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL)
                      .replace("http://", "")
                      .replace("https://", "") || window.location.host,
                }}
                components={{
                  0: <b />,
                  1: <b />,
                  2: <b />,
                }}
              />
            </Stack>
            <Stack as="li" my="2">
              <Trans
                id="N1FnFw"
                /* If your chat contains an <0>uploaded document</0> or a custom <1>AI agent</1>, those will... */ components={{
                  0: <b />,
                  1: <b />,
                }}
              />
            </Stack>
            <Stack as="li" my="2">
              <Trans
                id="WQEjxZ"
                /* The shared chat only contains the messages <0>at the time it was created</0>. Future messa... */ components={{
                  0: <b />,
                }}
              />
            </Stack>
          </ul>
          {userMessage && (
            <Stack
              className="text-red-500"
              textSize="sm"
              weight="semibold"
              my="2"
            >
              {userMessage}
            </Stack>
          )}
          <CenteredRow>
            <FieldLabel layout="rowStart" gap="2">
              <input
                data-element-id="cloud-share-understand-checkbox"
                type="checkbox"
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
              />
              <span>
                <Trans
                  id="ow9Olb" /* I understand my chat will be made public */
                />
              </span>
            </FieldLabel>
          </CenteredRow>
          <Stack my="4" textAlign="center">
            <ActionButton
              data-element-id="cloud-share-create-button"
              disabled={isSharing || !isChecked}
              onClick={handleClick}
              gap="space1"
            >
              <ShareOutlineIcon className="w-4 h-4" />
              <span>
                <Trans id="QxxWAu" /* Share Now */ />
              </span>
            </ActionButton>
          </Stack>
        </div>
      )}
    </div>
  );
}
