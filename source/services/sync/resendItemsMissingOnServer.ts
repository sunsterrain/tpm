import type { Plugin, Agent } from "../../shared/types";
import { chatStorage } from "../storage/ChatStorage.ts";
import { collectMatchingResourceIds } from "../../features/backup/syncChanges.ts";

const markUnsynced = (list: any[], itemID: string, idKey = "id") =>
  list.map((item) =>
    item[idKey] === itemID
      ? {
          ...item,
          syncedAt: null,
        }
      : item,
  );

/** The server reported that it misses items this device has: mark them so the next sync sends them again. */
export async function resendItemsMissingOnServer(
  checksumServerDiff: any,
  {
    setFolderList,
    setInstalledPlugins,
    setUserCharacters,
    setUserMemories,
    setUserPrompts,
  }: {
    setFolderList: (value: any) => void;
    setInstalledPlugins: (value: any) => void;
    setUserCharacters: (value: any) => void;
    setUserMemories: (value: any) => void;
    setUserPrompts: (value: any) => void;
  },
) {
  console.debug("Inconsistent server/client data detected!", checksumServerDiff);
  const matchingResourceIds = await collectMatchingResourceIds(checksumServerDiff.missing);
  console.debug("server missing items", matchingResourceIds);
  for (const { type, id } of matchingResourceIds) {
    if (type === "chat") {
      await chatStorage.bulkUpdateChatFields({
        [id]: {
          syncedAt: null,
        },
      });
    } else if (type === "folder") {
      setFolderList((previousFolderList: any[]) => markUnsynced(previousFolderList, id));
    } else if (type === "prompt") {
      await setUserPrompts((previousPrompts: any[]) => markUnsynced(previousPrompts, id));
    } else if (type === "character") {
      await setUserCharacters((previousUserCharacters: Agent[]) =>
        markUnsynced(previousUserCharacters, id),
      );
    } else if (type === "plugin") {
      await setInstalledPlugins((previousInstalledPlugins: Plugin[]) =>
        markUnsynced(previousInstalledPlugins, id, "uuid"),
      );
    } else if (type === "memory") {
      await setUserMemories((previousUserMemories: any[]) =>
        markUnsynced(Array.isArray(previousUserMemories) ? previousUserMemories : [], id),
      );
    }
  }
}
