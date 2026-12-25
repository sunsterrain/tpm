import { chatStorage } from "../storage/ChatStorage.js";
import { collectMatchingResourceIds } from "../../features/backup/syncChanges.js";

const markUnsynced = (list, itemID, idKey = "id") =>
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
  checksumServerDiff,
  { setFolderList, setInstalledPlugins, setUserCharacters, setUserMemories, setUserPrompts },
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
      setFolderList((previousFolderList) => markUnsynced(previousFolderList, id));
    } else if (type === "prompt") {
      await setUserPrompts((previousPrompts) => markUnsynced(previousPrompts, id));
    } else if (type === "character") {
      await setUserCharacters((previousUserCharacters) => markUnsynced(previousUserCharacters, id));
    } else if (type === "plugin") {
      await setInstalledPlugins((previousInstalledPlugins) =>
        markUnsynced(previousInstalledPlugins, id, "uuid"),
      );
    } else if (type === "memory") {
      await setUserMemories((previousUserMemories) =>
        markUnsynced(Array.isArray(previousUserMemories) ? previousUserMemories : [], id),
      );
    }
  }
}
