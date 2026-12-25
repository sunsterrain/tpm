import { getLocalStorage } from "../storage/Storage.js";
import { tryParseJson } from "../../shared/utils/data.js";

/** Remote items first, then the local ones: each item once, without the ones deleted on either side. */
function mergeRemoteItems({ remoteItems, localItems, deletedIDs, idKey = "id" }) {
  return [
    ...remoteItems.map((remoteItem) => ({
      ...remoteItem.data,
      deletedAt: remoteItem.deletedAt,
    })),
    ...localItems,
  ]
    .filter(
      (item, index, list) => index === list.findIndex((other) => other[idKey] === item[idKey]),
    )
    .filter((item) => !item.deletedAt)
    .filter((item) => deletedIDs.indexOf(item[idKey]) === -1);
}

function mergeRemoteFolders({ updatedFolders, setFolderList }) {
  const folders = mergeRemoteItems({
    remoteItems: updatedFolders,
    localItems: tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [],
    deletedIDs: tryParseJson(getLocalStorage().getItem("TM_useDeletedFolderIDs")) || [],
  }).map((folder) => ({
    ...folder,
    chatIDs: undefined,
  }));
  folders.sort((left, right) => left.order - right.order);
  setFolderList(folders);
}

/** Folders, prompts, AI agents, plugins and memories that came from the server. */
export async function applyRemoteItems(
  { updatedFolders, updatedPrompts, updatedCharacters, updatedPlugins, updatedMemories },
  {
    deletedCharacterIDs,
    deletedMemoryIDs,
    deletedPluginIDs,
    deletedPromptIDs,
    setFolderList,
    setInstalledPlugins,
    setUserCharacters,
    setUserMemories,
    setUserPrompts,
  },
) {
  if (updatedFolders && updatedFolders.length) {
    mergeRemoteFolders({ updatedFolders, setFolderList });
  }
  if (updatedPrompts && updatedPrompts.length) {
    await setUserPrompts((previousPrompts) =>
      mergeRemoteItems({
        remoteItems: updatedPrompts,
        localItems: previousPrompts,
        deletedIDs: deletedPromptIDs,
      }),
    );
  }
  if (updatedCharacters && updatedCharacters.length) {
    await setUserCharacters((previousUserCharacters) =>
      mergeRemoteItems({
        remoteItems: updatedCharacters,
        localItems: previousUserCharacters,
        deletedIDs: deletedCharacterIDs,
      }),
    );
  }
  if (updatedPlugins && updatedPlugins.length) {
    await setInstalledPlugins((previousInstalledPlugins) =>
      mergeRemoteItems({
        remoteItems: updatedPlugins,
        localItems: previousInstalledPlugins,
        deletedIDs: deletedPluginIDs,
        idKey: "uuid",
      }),
    );
  }
  if (updatedMemories && updatedMemories.length) {
    await setUserMemories((previousUserMemories) =>
      mergeRemoteItems({
        remoteItems: updatedMemories,
        localItems: Array.isArray(previousUserMemories) ? previousUserMemories : [],
        deletedIDs: deletedMemoryIDs,
      }),
    );
  }
}
