import { ObjectPathPatcher } from "../../../shared/utils/ObjectPathPatcher.js";
import { useState } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";
import { ShareOutlineIcon } from "../../../shared/icons/ReactIconsMediumPack.js";
import { collectLocalBlobAttachments } from "../../../services/storage/chatStorageHelpers.js";
import {
  getBlobAsDataURL,
  getPluginFunctions,
} from "../../../services/storage/ChatStorage.jsx";
import { collectReferencedAttachmentIds } from "../../attachments/AttachmentReferenceResolver.js";
import { cloneValue } from "../../../shared/utils/data.js";
import { md5Hash } from "../../../shared/utils/encryption.js";
import { getApiOrigin } from "../../../services/api/appUrls.js";
import { useAvailablePlugins } from "../../agents/SkillArchiveUtilities.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { handleMessagesIsHiddenToolCall } from "../generation/handleMessagesIsHiddenToolCall.js";
import pick from "lodash/pick";
import stableStringify from "fast-json-stable-stringify";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { ActionButton } from "../../../shared/ui/ActionButton.jsx";
import { LinkButton } from "../../../shared/ui/LinkButton.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { FieldLabel } from "../../../shared/ui/FieldLabel.jsx";
import { List } from "../../../shared/ui/List.jsx";
import { BoldErrorMessage } from "../../../shared/ui/layout/BoldErrorMessage.jsx";
import { RaisedTextField } from "../../../shared/ui/fields/RaisedTextField.jsx";
import { ShareDoneHeading } from "../../../shared/ui/layout/ShareDoneHeading.jsx";

function findPluginOfToolCall({ plugins, toolCall }) {
  if (toolCall?.pluginUUID)
    return plugins.find((plugin) => plugin.uuid === toolCall.pluginUUID);
  const name = toolCall?.function?.name;
  if (name)
    return plugins.find((plugin) =>
      Array.isArray(plugin.mcpDetails?.tools)
        ? plugin.mcpDetails.tools.includes(name)
        : plugin.id === name ||
          getPluginFunctions(plugin).some(
            (pluginFunction) => pluginFunction.openaiSpec?.name === name,
          ),
    );
}

function hidePluginUsageInMessages({ messages, plugins }) {
  const filteredPlugins = (plugins || []).filter(Boolean);
  return handleMessagesIsHiddenToolCall({
    messages,
    isHiddenToolCall: (toolCall) =>
      !!findPluginOfToolCall({
        plugins: filteredPlugins,
        toolCall,
      })?.hideUsageInUserConversation,
  });
}

export function CloudShare({
  chatData,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}) {
  const [responseData, setResponseData] = useState(null);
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
      cloneValueResult.messages = hidePluginUsageInMessages({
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
        setUserMessage(
          responseData.userMessage || i18n._(somethingWentWrongMessage),
        );
        setIsSharing(false);
        return;
      }
      if (!response.ok) {
        setUserMessage(i18n._(somethingWentWrongMessage));
        setIsSharing(false);
        return;
      }
      const responseData = await response.json();
      setResponseData(responseData);
      if (hasMissingAttachment) {
        toast(
          CoreI18n._({
            id: "Ixs_M0" /* Some attachments are not available in the shared chat. */,
          }),
        );
      }
    } catch (error) {
      setUserMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsSharing(false);
  };
  const apiOrigin = getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL);
  return (
    <div>
      {responseData ? (
        <div className={""}>
          <ShareDoneHeading>
            <Trans id="Uautv5" /* 🎉 It's done! */ />
          </ShareDoneHeading>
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
            <RaisedTextField
              data-element-id="cloud-share-share-link-input"
              onClick={() => {
                setIsShareLinkCopied(true);
                navigator.clipboard?.writeText(
                  apiOrigin + responseData.shareLink,
                );
              }}
              value={apiOrigin + responseData.shareLink}
              readOnly={true}
            />
          </Stack>
          <Stack my="4">
            <SplitRow>
              <BoldErrorMessage>
                <Trans id="J5C0cq" /* To delete the link above, go here: */ />
              </BoldErrorMessage>
              <div>
                {isDeleteLinkCopied
                  ? CoreI18n._({
                      id: "PiH3UR" /* Copied! */,
                    })
                  : ""}
              </div>
            </SplitRow>
            <RaisedTextField
              data-element-id="cloud-share-delete-link-input"
              onClick={() => {
                setIsDeleteLinkCopied(true);
                navigator.clipboard?.writeText(
                  apiOrigin + responseData.deleteLink,
                );
              }}
              value={apiOrigin + responseData.deleteLink}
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
                  0: <Text weight="semibold" tone="accentLight" />,
                }}
              />
            </b>
          </Paragraph>
          <List ps="4" marker="disc">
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
          </List>
          {userMessage && <BoldErrorMessage>{userMessage}</BoldErrorMessage>}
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
