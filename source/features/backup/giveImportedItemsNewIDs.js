import { ObjectPathPatcher } from "../../shared/utils/ObjectPathPatcher.js";
import {
  listMessageEntries,
  collectLocalBlobAttachments,
} from "../../services/storage/chatStorageHelpers.js";
import { createShortId } from "../../shared/utils/text.js";
import { SKILL_RESOURCE_TYPE } from "../../shared/constants/ApplicationConstants.js";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.js";
import { v4 as uuidv4 } from "uuid";

/** Gives every imported item a new id and points all references at the new ids. Changes `allData` in place. */
export function giveImportedItemsNewIDs(allData, { restoresAttachments }) {
  const promptIDs = new Map();
  const agentIDs = new Map();
  const folderIDs = new Map();
  const pluginUUIDs = new Map();
  const pluginIDs = new Map();
  const blobIDs = new Map();
  const getNewBlobID = (localBlobID, restoredBlobIDs) => {
    if (!restoredBlobIDs.has(localBlobID)) {
      const restoredBlobID = uuidv4();
      restoredBlobIDs.set(localBlobID, restoredBlobID);
      const blobID = blobIDs.get(localBlobID) || [];
      blobID.push(restoredBlobID);
      blobIDs.set(localBlobID, blobID);
    }
    return restoredBlobIDs.get(localBlobID);
  };
  allData.userPrompts?.forEach((userPrompt) => {
    const newPromptID = "pr-" + uuidv4();
    promptIDs.set(userPrompt.id, newPromptID);
    userPrompt.id = newPromptID;
    userPrompt.syncedAt = null;
    delete userPrompt.deletedAt;
  });
  (allData.userCharacters || []).forEach((userCharacter) => {
    const newAgentID = "a-" + uuidv4();
    agentIDs.set(userCharacter.id, newAgentID);
    userCharacter.id = newAgentID;
    userCharacter.syncedAt = null;
    delete userCharacter.deletedAt;
  });
  allData.folders?.forEach((folder) => {
    const newFolderID = uuidv4();
    folderIDs.set(folder.id, newFolderID);
    folder.id = newFolderID;
    folder.syncedAt = null;
    delete folder.deletedAt;
  });
  allData.installedPlugins?.forEach((installedPlugin) => {
    const newPluginUUID = uuidv4();
    pluginUUIDs.set(installedPlugin.uuid, newPluginUUID);
    pluginIDs.set(installedPlugin.id, newPluginUUID);
    if (
      !installedPlugin.sourceUUID &&
      BuiltInPluginCatalog.some((item) => item.uuid === installedPlugin.uuid)
    ) {
      installedPlugin.sourceUUID = installedPlugin.uuid;
    }
    installedPlugin.uuid = newPluginUUID;
    installedPlugin.syncedAt = null;
    delete installedPlugin.deletedAt;
    if (restoresAttachments && installedPlugin.skill?.localBlobID) {
      installedPlugin.skill.localBlobID = getNewBlobID(
        installedPlugin.skill.localBlobID,
        new Map(),
      );
      delete installedPlugin.skill.sync;
    }
  });
  allData.userCharacters?.forEach((userCharacter) => {
    Object.values(userCharacter.assignedPlugins || {}).forEach((assignedPlugin) => {
      if (!assignedPlugin) return;
      const newPluginUUID = assignedPlugin.uuid
        ? pluginUUIDs.get(assignedPlugin.uuid)
        : pluginIDs.get(assignedPlugin.id);
      if (newPluginUUID) {
        assignedPlugin.uuid = newPluginUUID;
      }
    });
    if (restoresAttachments) {
      const restoredBlobIDs = new Map();
      userCharacter.trainingFiles?.forEach((trainingFile) => {
        if (trainingFile.metadata?.localBlobID) {
          trainingFile.metadata.localBlobID = getNewBlobID(
            trainingFile.metadata.localBlobID,
            restoredBlobIDs,
          );
        }
      });
    }
  });
  allData.folders?.forEach((folder) => {
    folder.parentID = folderIDs.get(folder.parentID) || folder.parentID;
    if (folder.settings?.assignedAgentID) {
      folder.settings.assignedAgentID =
        agentIDs.get(folder.settings.assignedAgentID) || folder.settings.assignedAgentID;
    }
    if (restoresAttachments) {
      const restoredBlobIDs = new Map();
      folder.settings?.files?.forEach((file) => {
        if (file.metadata?.localBlobID) {
          file.metadata.localBlobID = getNewBlobID(file.metadata.localBlobID, restoredBlobIDs);
        }
      });
    }
  });
  for (const [storeKey, idMap] of [
    ["characterSettings", agentIDs],
    ["promptSettings", promptIDs],
  ]) {
    if (allData[storeKey]) {
      allData[storeKey] = Object.fromEntries(
        Object.entries(allData[storeKey]).map(([key, entry]) => [idMap.get(key) || key, entry]),
      );
    }
  }
  if (Array.isArray(allData.pluginPresets)) {
    allData.pluginPresets.forEach((pluginPreset) => {
      pluginPreset.id = uuidv4();
      pluginPreset.pluginUUIDs = pluginPreset.pluginUUIDs?.map(
        (pluginUUID) => pluginUUIDs.get(pluginUUID) || pluginUUID,
      );
    });
  }
  allData.chats?.forEach((chat) =>
    giveChatNewIDs(chat, { agentIDs, folderIDs, pluginUUIDs, getNewBlobID, restoresAttachments }),
  );
  return { blobIDs };
}

function giveChatNewIDs(
  chat,
  { agentIDs, folderIDs, pluginUUIDs, getNewBlobID, restoresAttachments },
) {
  const shortId = createShortId();
  chat.id = shortId;
  chat.chatID = shortId;
  chat.syncedAt = null;
  delete chat.deletedAt;
  delete chat.syncMetadata;
  delete chat.savedControllerState;
  chat.folderID = folderIDs.get(chat.folderID) || chat.folderID;
  if (chat.character) {
    chat.character.id = agentIDs.get(chat.character.id) || chat.character.id;
  }
  chat.linkedPlugins?.forEach((linkedPlugin) => {
    linkedPlugin.uuid = pluginUUIDs.get(linkedPlugin.uuid) || linkedPlugin.uuid;
  });
  listMessageEntries(chat).forEach(({ message }) => {
    if (message.inlineCharacterInfo) {
      message.inlineCharacterInfo.id =
        agentIDs.get(message.inlineCharacterInfo.id) || message.inlineCharacterInfo.id;
    }
    if (message.pluginUUID) {
      message.pluginUUID = pluginUUIDs.get(message.pluginUUID) || message.pluginUUID;
    }
    message.tool_calls?.forEach((tool_call) => {
      if (tool_call.pluginUUID) {
        tool_call.pluginUUID = pluginUUIDs.get(tool_call.pluginUUID) || tool_call.pluginUUID;
      }
    });
    if (Array.isArray(message.content)) {
      message.content.forEach((item) => {
        if (item?.type === SKILL_RESOURCE_TYPE && item.skillUUID) {
          item.skillUUID = pluginUUIDs.get(item.skillUUID) || item.skillUUID;
        }
      });
    }
  });
  Object.values(chat.attachmentRegistry || {}).forEach((attachmentRegistry) => {
    if (attachmentRegistry?.source?.pluginUUID) {
      attachmentRegistry.source.pluginUUID =
        pluginUUIDs.get(attachmentRegistry.source.pluginUUID) ||
        attachmentRegistry.source.pluginUUID;
    }
  });
  if (restoresAttachments) {
    const restoredBlobIDs = new Map();
    for (const localBlobAttachment of collectLocalBlobAttachments(chat)) {
      const newBlobID = getNewBlobID(localBlobAttachment.localBlobID, restoredBlobIDs);
      for (const path of [localBlobAttachment.path, localBlobAttachment.duplicateBlobPath].filter(
        Boolean,
      )) {
        if (
          !ObjectPathPatcher({
            object: chat,
            path,
            patch: (attachment) => ({
              metadata: {
                ...attachment.metadata,
                localBlobID: newBlobID,
              },
            }),
          })
        )
          throw Error(`Content not found for imported blob at path: ${path}`);
      }
    }
  }
}
