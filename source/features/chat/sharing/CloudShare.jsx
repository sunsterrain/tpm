import { CloudShareResult } from "./CloudShareResult.jsx";
import { CloudShareForm } from "./CloudShareForm.jsx";
import { ObjectPathPatcher } from "../../../shared/utils/ObjectPathPatcher.js";
import { useState } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.js";

import { collectLocalBlobAttachments } from "../../../services/storage/chatStorageHelpers.js";
import { getBlobAsDataURL, getPluginFunctions } from "../../../services/storage/ChatStorage.js";
import { collectReferencedAttachmentIds } from "../../attachments/AttachmentReferenceResolver.js";
import { cloneValue } from "../../../shared/utils/data.js";
import { md5Hash } from "../../../shared/utils/encryption.js";
import { getApiOrigin } from "../../../services/api/appUrls.js";
import { useAvailablePlugins } from "../../agents/SkillArchiveUtilities.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useLingui } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { handleMessagesIsHiddenToolCall } from "../generation/handleMessagesIsHiddenToolCall.js";
import pick from "lodash/pick";
import stableStringify from "fast-json-stable-stringify";

function findPluginOfToolCall({ plugins, toolCall }) {
  if (toolCall?.pluginUUID) return plugins.find((plugin) => plugin.uuid === toolCall.pluginUUID);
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

export function CloudShare({ chatData, onOpenManageSharedLinks, showManageSharedLinks }) {
  const [responseData, setResponseData] = useState(null);
  const [isShareLinkCopied, setIsShareLinkCopied] = useState(false);
  const [isDeleteLinkCopied, setIsDeleteLinkCopied] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [userMessage, setUserMessage] = useState(null);
  const [hasConfirmedPublic, setHasConfirmedPublic] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const { i18n } = useLingui();
  const { allPlugins } = useAvailablePlugins();
  const shareChat = async () => {
    setIsSharing(true);
    setUserMessage("");
    try {
      const apiOrigin = getApiOrigin(chatRuntimeContext.serverHostConfig?.orgURL);
      const clonedValue = cloneValue(chatData);
      clonedValue.messages = hidePluginUsageInMessages({
        messages: clonedValue.messages,
        plugins: allPlugins,
      });
      clonedValue.attachmentRegistry = pick(
        clonedValue.attachmentRegistry,
        collectReferencedAttachmentIds(clonedValue.messages),
      );
      let hasMissingAttachment = false;
      for (const localBlobAttachment of collectLocalBlobAttachments(clonedValue)) {
        const blobAsDataURL = await getBlobAsDataURL(localBlobAttachment.localBlobID).catch(
          (error) => {
            console.error("Failed to read shared chat attachment", error);
            return null;
          },
        );
        for (const path of [localBlobAttachment.path, localBlobAttachment.duplicateBlobPath].filter(
          Boolean,
        ))
          ObjectPathPatcher({
            object: clonedValue,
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
      const contentChecksum = md5Hash(stableStringify(clonedValue));
      const response = await fetch(apiOrigin + "/api/share", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
        body: JSON.stringify({
          chatData: clonedValue,
          c: contentChecksum,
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
        setUserMessage(responseData.userMessage || i18n._(somethingWentWrongMessage));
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
        <CloudShareResult
          showManageSharedLinks={showManageSharedLinks}
          onOpenManageSharedLinks={onOpenManageSharedLinks}
          isShareLinkCopied={isShareLinkCopied}
          setIsShareLinkCopied={setIsShareLinkCopied}
          apiOrigin={apiOrigin}
          responseData={responseData}
          isDeleteLinkCopied={isDeleteLinkCopied}
          setIsDeleteLinkCopied={setIsDeleteLinkCopied}
        />
      ) : (
        <CloudShareForm
          chatRuntimeContext={chatRuntimeContext}
          userMessage={userMessage}
          hasConfirmedPublic={hasConfirmedPublic}
          setHasConfirmedPublic={setHasConfirmedPublic}
          isSharing={isSharing}
          shareChat={shareChat}
        />
      )}
    </div>
  );
}
