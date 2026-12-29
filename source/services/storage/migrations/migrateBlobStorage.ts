import { formatBytes } from "../../../shared/utils/text.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import { listMessageEntries } from "../chatStorageHelpers.ts";
import { saveBlob, chatStorage } from "../ChatStorage.ts";
import { dataUrlToFile } from "../../../features/attachments/AttachmentContentBuilders.ts";
import { v4 as uuidv4 } from "uuid";
import { Base64DataUrlParser } from "../../../features/attachments/Base64DataUrlParser.ts";
import { getLocalStorage } from "../Storage.ts";
import { captureException } from "@sentry/browser";
import type { ContentPart, Message, MessageThread } from "../../../shared/types";
import type { Folder } from "../../../shared/types";

const FOLDERS_KEY = "TM_useFolderList";
const MIGRATION_KEY = "TM_MIGRATE_BLOB";

const reportConversionFailure = (location: string, error: any, suffix = "") => {
  console.warn(`Error converting base64 to file for ${location}:`, error);
  captureException(Error("Migration error: base64 to file conversion failed" + suffix));
};

/**
 * Take the base64 data out of one part of a message.
 *
 * Returns the blob to store, or nothing when the part holds no base64 data or the data can't be read.
 */
function extractBlobFromContentPart(
  contentPart: any,
  {
    location,
    foundIn = location,
    continueOnFailure = false,
    onImageMoved,
  }: {
    location: string;
    foundIn?: string;
    continueOnFailure?: boolean;
    onImageMoved?: (...args: any[]) => void;
  },
) {
  let file;
  const url = contentPart?.image_url?.url?.startsWith("data:image/")
    ? contentPart.image_url.url
    : contentPart.metadata?.base64;
  if (!url) return;
  const { mimeType } = Base64DataUrlParser(url);
  const id = contentPart.id || uuidv4();
  try {
    file = dataUrlToFile(url, contentPart.metadata?.name);
  } catch (error) {
    reportConversionFailure(location, error);
    if (!continueOnFailure) return;
  }
  const blob = new Blob([file!], {
    type: mimeType || contentPart.metadata?.type,
  });
  if (contentPart?.image_url?.url) {
    turnIntoStoredImage(contentPart, { id, mimeType });
    onImageMoved?.({ url, id, mimeType });
  } else {
    contentPart.metadata!.localBlobID = id;
    contentPart.metadata!.base64 = undefined;
  }
  console.log(`Found base64 content in ${foundIn} (${formatBytes(blob.size || 0)})`, contentPart);
  return { id, blob };
}

function turnIntoStoredImage(
  part: ContentPart,
  { id, mimeType }: { id: string; mimeType: string },
) {
  part.image_url = undefined;
  part.type = "tm_image_file";
  part.metadata = {
    localBlobID: id,
    type: mimeType,
  };
}

/** Take the base64 image out of a card made by a plugin. */
function extractBlobFromCard(card: any, location: string) {
  if (card.type !== "image" || !card.image?.url?.startsWith("data:image/")) return;
  let file;
  const url = card.image.url;
  const { mimeType } = Base64DataUrlParser(url);
  const id = uuidv4();
  try {
    file = dataUrlToFile(url, "plugin-output-" + id);
  } catch (error) {
    reportConversionFailure(`${location}, card image`, error, " in pluginResponse cards");
    return;
  }
  const blob = new Blob([file!], {
    type: mimeType,
  });
  card.image.url = undefined;
  card.type = "tm_image_file";
  card.metadata = {
    localBlobID: id,
    type: mimeType,
  };
  console.log(
    `Found base64 content in pluginResponse card for ${location} (${formatBytes(blob.size || 0)})`,
    card,
  );
  return { id, blob };
}

/** Take all base64 data out of a message: its content, plugin results and side threads. */
function extractBlobsFromMessage(message: Message, path: (string | number)[], chatID: string) {
  const blobs = [];
  const messageLocation = `chat ${chatID}, message path ${path}`;
  const pluginResponse = message.pluginResponse?.data;
  if (Array.isArray(message.content)) {
    for (const contentPart of message.content) {
      blobs.push(
        extractBlobFromContentPart(contentPart, {
          location: messageLocation,
          continueOnFailure: true,
          onImageMoved: ({ url, id, mimeType }: { url: string; id: string; mimeType: string }) => {
            const sameImage = pluginResponse?.content?.find(
              (part: any) => part?.image_url?.url === url,
            );
            if (sameImage) {
              turnIntoStoredImage(sameImage, { id, mimeType });
            }
          },
        }),
      );
    }
  }
  if (pluginResponse?.cards) {
    for (const card of pluginResponse.cards) {
      blobs.push(extractBlobFromCard(card, messageLocation));
    }
  }
  if (Array.isArray(pluginResponse?.content)) {
    pluginResponse.content.forEach((contentPart, index: number) => {
      const location = `chat ${chatID}, path ${path.join(".")}.pluginResponse.data.content.${index}`;
      blobs.push(
        extractBlobFromContentPart(contentPart, {
          location,
          foundIn: `pluginResponse for ${location}`,
        }),
      );
    });
  }
  if (Array.isArray(message.threads)) {
    message.threads.forEach((thread: MessageThread, threadIndex: number) => {
      if (!Array.isArray(thread.userMessageContent)) return;
      thread.userMessageContent.forEach((contentPart, contentIndex: number) => {
        const location = `chat ${chatID}, path ${path.join(".")}.threads.${threadIndex}.userMessageContent.${contentIndex}`;
        blobs.push(
          extractBlobFromContentPart(contentPart, {
            location,
            foundIn: `userMessageContent for ${location}`,
          }),
        );
      });
    });
  }
  return blobs.filter(Boolean);
}

const saveBlobs = (
  blobs: ({ id: string; blob: Blob } | undefined)[] | { id: string; blob: Blob }[],
) => Promise.all(blobs.map(({ id, blob }: any) => saveBlob({ id, blob })));

async function migrateChats() {
  const updatedChatIDs = [];
  for (const storedChatID of await chatStorage.getAllChatIDs()) {
    const chatData = await chatStorage.getChatData(storedChatID);
    if (!chatData) continue;
    const blobs = [];
    for (const { message, path } of listMessageEntries(chatData)) {
      blobs.push(...extractBlobsFromMessage(message, path, chatData.chatID!));
    }
    if (blobs.length > 0) {
      updatedChatIDs.push(chatData.chatID);
      await chatStorage.bulkUpdateChatFields({
        [chatData.chatID!]: {
          messages: chatData.messages,
          syncedAt: null,
        },
      });
      await saveBlobs(blobs);
    }
  }
  if (updatedChatIDs.length > 0) {
    console.log("Updated chats:", updatedChatIDs);
  }
}

async function migrateAgents() {
  const allAgents = await chatStorage.getAllAgents();
  const updatedAgentIDs = [];
  for (const agent of allAgents) {
    for (const trainingFile of agent.trainingFiles || []) {
      if (trainingFile.metadata?.base64) {
        let file;
        const id = trainingFile.id || uuidv4();
        try {
          file = dataUrlToFile(trainingFile.metadata?.base64, trainingFile.metadata.name);
        } catch (error) {
          console.warn(
            `Error converting base64 to file for agent ${agent.id}, attachment ${(file as any).id}:`,
            error,
          );
          captureException(Error("Migration error: base64 to file conversion failed"));
          trainingFile.metadata.base64 = undefined;
        }
        const blob = new Blob([file!], {
          type: trainingFile.metadata.type,
        });
        trainingFile.metadata.localBlobID = id;
        trainingFile.metadata.base64 = undefined;
        agent.syncedAt = null;
        updatedAgentIDs.push(agent.id);
        await chatStorage.bulkUpdateAgents({
          [agent.id]: agent,
        });
        await saveBlob({
          id,
          blob,
        });
      }
    }
  }
  if (updatedAgentIDs.length > 0) {
    await chatStorage.bulkUpdateAgents(updatedAgentIDs);
  }
}

/** Write one folder back without touching the changes made to other folders in the meantime. */
function replaceStoredFolder(updatedFolder: Folder) {
  const latestFolders = tryParseJson(getLocalStorage().getItem(FOLDERS_KEY)) || [];
  getLocalStorage().setItem(
    FOLDERS_KEY,
    JSON.stringify(
      latestFolders.map((folder: Folder) =>
        folder.id === updatedFolder.id ? updatedFolder : folder,
      ),
    ),
  );
}

async function migrateFolders() {
  const storedFolders = tryParseJson(getLocalStorage().getItem(FOLDERS_KEY));
  if (!Array.isArray(storedFolders)) return;

  for (const folder of storedFolders) {
    const files = folder?.settings?.files || [];
    const blobs = [];
    for (const file of files) {
      if (file.metadata?.base64) {
        let convertedFile;
        console.log(
          `Found base64 content in project ${folder.id}, file ${file.id} (${formatBytes(file.metadata.size || 0)})`,
          file,
        );
        const id = file.id || uuidv4();
        try {
          convertedFile = dataUrlToFile(file.metadata.base64, file.metadata.name);
        } catch (error) {
          reportConversionFailure(`project ${folder.id}, file ${file.id}`, error);
          continue;
        }
        file.metadata.localBlobID = id;
        const blob = new Blob([convertedFile], {
          type: file.metadata.type,
        });
        blobs.push({
          id,
          blob,
        });
      }
    }
    if (blobs.length > 0) {
      folder.syncedAt = null;
      replaceStoredFolder(folder);
      await saveBlobs(blobs);
      folder.settings.files.forEach((file: any) => {
        if (file.metadata?.localBlobID && file.metadata?.base64) {
          file.metadata.base64 = undefined;
        }
      });
      replaceStoredFolder(folder);
    }
  }
}

/** Move files that older versions kept inside chats, agents and folders to the blob store. Runs once. */
export const migrateBlobStorage = async () => {
  if (getLocalStorage().getItem(MIGRATION_KEY) === "done") return;
  try {
    await migrateChats();
    await migrateAgents();
    await migrateFolders();
    getLocalStorage().setItem(MIGRATION_KEY, "done");
  } catch (error) {
    console.error("Error migrating blob storage:", error);
    captureException(error);
  }
};
