import { fetchAsCloudUser } from "../../../services/api/fetchAsCloudUser.ts";
import { getResponseError } from "../../../services/api/responseError.ts";
import { CloudShareResult } from "./CloudShareResult.tsx";
import { CloudShareForm } from "./CloudShareForm.tsx";
import { ObjectPathPatcher } from "../../../shared/utils/ObjectPathPatcher.ts";
import { useState } from "react";
import { somethingWentWrongMessage } from "../../../shared/constants/errorMessages.ts";

import { collectLocalBlobAttachments } from "../../../services/storage/chatStorageHelpers.ts";
import { getBlobAsDataURL, getPluginFunctions } from "../../../services/storage/ChatStorage.ts";
import { collectReferencedAttachmentIds } from "../../attachments/AttachmentReferenceResolver.ts";
import { cloneValue } from "../../../shared/utils/data.ts";
import { md5Hash } from "../../../shared/utils/encryption.ts";
import { getApiOrigin } from "../../../services/api/appUrls.ts";
import { useAvailablePlugins } from "../../agents/SkillArchiveUtilities.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { removeHiddenToolCalls } from "../generation/removeHiddenToolCalls.ts";
import pick from "lodash/pick";
import stableStringify from "fast-json-stable-stringify";
import type { Message, Plugin, ToolCall } from "../../../shared/types";
import type { MouseEventHandler } from "react";

function findPluginOfToolCall({ plugins, toolCall }: { plugins: Plugin[]; toolCall: ToolCall }) {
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

function hidePluginUsageInMessages({
  messages,
  plugins,
}: {
  messages: Message[];
  plugins: Plugin[];
}) {
  const filteredPlugins = (plugins || []).filter(Boolean);
  return removeHiddenToolCalls({
    messages,
    isHiddenToolCall: (toolCall) =>
      !!findPluginOfToolCall({
        plugins: filteredPlugins,
        toolCall,
      })?.hideUsageInUserConversation,
  });
}

interface CloudShareProps {
  chatData: any;
  onOpenManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
  showManageSharedLinks: boolean;
}

export function CloudShare({
  chatData,
  onOpenManageSharedLinks,
  showManageSharedLinks,
}: CloudShareProps) {
  const [responseData, setResponseData] = useState<any>(null);
  const [isShareLinkCopied, setIsShareLinkCopied] = useState(false);
  const [isDeleteLinkCopied, setIsDeleteLinkCopied] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [userMessage, setUserMessage] = useState<string | null>(null);
  const [hasConfirmedPublic, setHasConfirmedPublic] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const { i18n }: any = useLingui();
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
      const response = await fetchAsCloudUser(apiOrigin + "/api/share", {
        method: "POST",
        body: {
          chatData: clonedValue,
          c: contentChecksum,
        },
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
      const responseError = await getResponseError({ i18n, response, translate: false });
      if (responseError) {
        setUserMessage(responseError);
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
