import type { Plugin, Agent } from "../../shared/types";
import { getLocalStorage } from "../storage/Storage.ts";
import { tryParseJson } from "../../shared/utils/data.ts";

/** Remote items first, then the local ones: each item once, without the ones deleted on either side. */
function mergeRemoteItems({
  remoteItems,
  localItems,
  deletedIDs,
  idKey = "id",
}: {
  remoteItems: any[];
  localItems: Agent[] | Plugin[];
  deletedIDs: string[];
  idKey?: string;
}) {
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

function mergeRemoteFolders({
  updatedFolders,
  setFolderList,
}: {
  updatedFolders: any[];
  setFolderList: (value: any[]) => void;
}) {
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
  {
    updatedFolders,
    updatedPrompts,
    updatedCharacters,
    updatedPlugins,
    updatedMemories,
  }: {
    updatedFolders: any[];
    updatedPrompts: any[];
    updatedCharacters: any[];
    updatedPlugins: any[];
    updatedMemories: any[];
  },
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
  }: {
    deletedCharacterIDs: string[];
    deletedMemoryIDs: string[];
    deletedPluginIDs: string[];
    deletedPromptIDs: string[];
    setFolderList: (value: any) => void;
    setInstalledPlugins: (value: any) => void;
    setUserCharacters: (value: any) => void;
    setUserMemories: (value: any) => void;
    setUserPrompts: (value: any) => void;
  },
) {
  if (updatedFolders && updatedFolders.length) {
    mergeRemoteFolders({ updatedFolders, setFolderList });
  }
  if (updatedPrompts && updatedPrompts.length) {
    await setUserPrompts((previousPrompts: any[]) =>
      mergeRemoteItems({
        remoteItems: updatedPrompts,
        localItems: previousPrompts,
        deletedIDs: deletedPromptIDs,
      }),
    );
  }
  if (updatedCharacters && updatedCharacters.length) {
    await setUserCharacters((previousUserCharacters: Agent[]) =>
      mergeRemoteItems({
        remoteItems: updatedCharacters,
        localItems: previousUserCharacters,
        deletedIDs: deletedCharacterIDs,
      }),
    );
  }
  if (updatedPlugins && updatedPlugins.length) {
    await setInstalledPlugins((previousInstalledPlugins: Plugin[]) =>
      mergeRemoteItems({
        remoteItems: updatedPlugins,
        localItems: previousInstalledPlugins,
        deletedIDs: deletedPluginIDs,
        idKey: "uuid",
      }),
    );
  }
  if (updatedMemories && updatedMemories.length) {
    await setUserMemories((previousUserMemories: any[]) =>
      mergeRemoteItems({
        remoteItems: updatedMemories,
        localItems: Array.isArray(previousUserMemories) ? previousUserMemories : [],
        deletedIDs: deletedMemoryIDs,
      }),
    );
  }
}
