import { formatBytes } from "../../../shared/utils/text.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import { listMessageEntries } from "../chatStorageHelpers.js";
import { saveBlob, chatStorage } from "../ChatStorage.jsx";
import { dataUrlToFile } from "../../../features/attachments/AttachmentContentBuilders.js";
import { v4 as uuidv4 } from "uuid";
import { Base64DataUrlParser } from "../../../features/attachments/Base64DataUrlParser.js";
import { getLocalStorage } from "../Storage.js";
import { captureException } from "@sentry/browser";

export const migrateBlobStorage = async () => {
  if (getLocalStorage().getItem("TM_MIGRATE_BLOB") !== "done") {
    try {
      const allChatIDs = await chatStorage.getAllChatIDs();
      const updatedChatIDs = [];
      for (const item of allChatIDs) {
        const chatData = await chatStorage.getChatData(item);
        if (!chatData) continue;
        const blobsToStore = [];
        for (const { message, path } of listMessageEntries(chatData)) {
          if (Array.isArray(message.content)) {
            for (const contentPart of message.content) {
              let dataUrlToFileResult;
              const url = contentPart?.image_url?.url?.startsWith("data:image/")
                ? contentPart.image_url.url
                : contentPart.metadata?.base64;
              if (!url) continue;
              const { mimeType } = Base64DataUrlParser(url);
              const id = contentPart.id || uuidv4();
              try {
                dataUrlToFileResult = dataUrlToFile(
                  url,
                  contentPart.metadata?.name,
                );
              } catch (error) {
                console.warn(
                  `Error converting base64 to file for chat ${chatData.chatID}, message path ${path}:`,
                  error,
                );
                captureException(
                  Error("Migration error: base64 to file conversion failed"),
                );
              }
              const blob = new Blob([dataUrlToFileResult], {
                type: mimeType || contentPart.metadata?.type,
              });
              if (contentPart?.image_url?.url) {
                contentPart.image_url = undefined;
                contentPart.type = "tm_image_file";
                contentPart.metadata = {
                  localBlobID: id,
                  type: mimeType,
                };
                const found = message.pluginResponse?.data?.content?.find(
                  (part) => part?.image_url?.url === url,
                );
                if (found) {
                  found.image_url = undefined;
                  found.type = "tm_image_file";
                  found.metadata = {
                    localBlobID: id,
                    type: mimeType,
                  };
                }
              } else {
                contentPart.metadata.localBlobID = id;
                contentPart.metadata.base64 = undefined;
              }
              console.log(
                `Found base64 content in chat ${chatData.chatID}, message path ${path} (${formatBytes(blob.size || 0)})`,
                contentPart,
              );
              updatedChatIDs.push(chatData.chatID);
              blobsToStore.push({
                id,
                blob,
              });
            }
          }
          if (message.pluginResponse?.data?.cards) {
            for (const card of message.pluginResponse.data.cards) {
              if (
                card.type === "image" &&
                card.image?.url?.startsWith("data:image/")
              ) {
                let dataUrlToFileResult;
                const url = card.image.url;
                const { mimeType } = Base64DataUrlParser(url);
                const uuidv4Result = uuidv4();
                try {
                  dataUrlToFileResult = dataUrlToFile(
                    url,
                    "plugin-output-" + uuidv4Result,
                  );
                } catch (error) {
                  console.warn(
                    `Error converting base64 to file for chat ${chatData.chatID}, message path ${path}, card image:`,
                    error,
                  );
                  captureException(
                    Error(
                      "Migration error: base64 to file conversion failed in pluginResponse cards",
                    ),
                  );
                  continue;
                }
                const blob = new Blob([dataUrlToFileResult], {
                  type: mimeType,
                });
                card.image.url = undefined;
                card.type = "tm_image_file";
                card.metadata = {
                  localBlobID: uuidv4Result,
                  type: mimeType,
                };
                console.log(
                  `Found base64 content in pluginResponse card for chat ${chatData.chatID}, message path ${path} (${formatBytes(blob.size || 0)})`,
                  card,
                );
                if (!updatedChatIDs.includes(chatData.chatID)) {
                  updatedChatIDs.push(chatData.chatID);
                }
                blobsToStore.push({
                  id: uuidv4Result,
                  blob,
                });
              }
            }
          }
          if (Array.isArray(message.pluginResponse?.data?.content)) {
            message.pluginResponse.data.content.forEach(
              (contentPart, index) => {
                let dataUrlToFileResult;
                const url = contentPart?.image_url?.url?.startsWith(
                  "data:image/",
                )
                  ? contentPart.image_url.url
                  : contentPart.metadata?.base64;
                if (!url) return;
                const { mimeType } = Base64DataUrlParser(url);
                const id = contentPart.id || uuidv4();
                try {
                  dataUrlToFileResult = dataUrlToFile(
                    url,
                    contentPart.metadata?.name,
                  );
                } catch (error) {
                  console.warn(
                    `Error converting base64 to file for chat ${chatData.chatID}, path ${path.join(".")}.pluginResponse.data.content.${index}:`,
                    error,
                  );
                  captureException(
                    Error("Migration error: base64 to file conversion failed"),
                  );
                  return;
                }
                const blob = new Blob([dataUrlToFileResult], {
                  type: mimeType || contentPart.metadata?.type,
                });
                if (contentPart?.image_url?.url) {
                  contentPart.image_url = undefined;
                  contentPart.type = "tm_image_file";
                  contentPart.metadata = {
                    localBlobID: id,
                    type: mimeType,
                  };
                } else {
                  contentPart.metadata.localBlobID = id;
                  contentPart.metadata.base64 = undefined;
                }
                console.log(
                  `Found base64 content in pluginResponse for chat ${chatData.chatID}, path ${path.join(".")}.pluginResponse.data.content.${index} (${formatBytes(blob.size || 0)})`,
                  contentPart,
                );
                if (!updatedChatIDs.includes(chatData.chatID)) {
                  updatedChatIDs.push(chatData.chatID);
                }
                blobsToStore.push({
                  id,
                  blob,
                });
              },
            );
          }
          if (Array.isArray(message.threads)) {
            message.threads.forEach((thread, index) => {
              if (Array.isArray(thread.userMessageContent)) {
                thread.userMessageContent.forEach(
                  (contentPart, contentIndex) => {
                    let dataUrlToFileResult;
                    const url = contentPart?.image_url?.url?.startsWith(
                      "data:image/",
                    )
                      ? contentPart.image_url.url
                      : contentPart.metadata?.base64;
                    if (!url) return;
                    const { mimeType } = Base64DataUrlParser(url);
                    const id = contentPart.id || uuidv4();
                    try {
                      dataUrlToFileResult = dataUrlToFile(
                        url,
                        contentPart.metadata?.name,
                      );
                    } catch (error) {
                      console.warn(
                        `Error converting base64 to file for chat ${chatData.chatID}, path ${path.join(".")}.threads.${index}.userMessageContent.${contentIndex}:`,
                        error,
                      );
                      captureException(
                        Error(
                          "Migration error: base64 to file conversion failed",
                        ),
                      );
                      return;
                    }
                    const blob = new Blob([dataUrlToFileResult], {
                      type: mimeType || contentPart.metadata?.type,
                    });
                    if (contentPart?.image_url?.url) {
                      contentPart.image_url = undefined;
                      contentPart.type = "tm_image_file";
                      contentPart.metadata = {
                        localBlobID: id,
                        type: mimeType,
                      };
                    } else {
                      contentPart.metadata.localBlobID = id;
                      contentPart.metadata.base64 = undefined;
                    }
                    console.log(
                      `Found base64 content in userMessageContent for chat ${chatData.chatID}, path ${path.join(".")}.threads.${index}.userMessageContent.${contentIndex} (${formatBytes(blob.size || 0)})`,
                      contentPart,
                    );
                    if (!updatedChatIDs.includes(chatData.chatID)) {
                      updatedChatIDs.push(chatData.chatID);
                    }
                    blobsToStore.push({
                      id,
                      blob,
                    });
                  },
                );
              }
            });
          }
        }
        if (blobsToStore.length > 0) {
          await chatStorage.bulkUpdateChatFields({
            [chatData.chatID]: {
              messages: chatData.messages,
              syncedAt: null,
            },
          });
          await Promise.all(
            blobsToStore.map(({ id, blob }) =>
              saveBlob({
                id,
                blob,
              }),
            ),
          );
        }
      }
      if (updatedChatIDs.length > 0) {
        console.log("Updated chats:", updatedChatIDs);
      }
      const allAgents = await chatStorage.getAllAgents();
      const updatedAgentIDs = [];
      for (const agent of allAgents) {
        for (const trainingFile of agent.trainingFiles || []) {
          if (trainingFile.metadata?.base64) {
            let dataUrlToFileResult;
            const id = trainingFile.id || uuidv4();
            try {
              dataUrlToFileResult = dataUrlToFile(
                trainingFile.metadata?.base64,
                trainingFile.metadata.name,
              );
            } catch (error) {
              console.warn(
                `Error converting base64 to file for agent ${agent.id}, attachment ${dataUrlToFileResult.id}:`,
                error,
              );
              captureException(
                Error("Migration error: base64 to file conversion failed"),
              );
              trainingFile.metadata.base64 = undefined;
            }
            const blob = new Blob([dataUrlToFileResult], {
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
      const storedFolders = tryParseJson(
        getLocalStorage().getItem("TM_useFolderList"),
      );
      if (storedFolders && Array.isArray(storedFolders)) {
        for (const item of storedFolders) {
          const files = item?.settings?.files || [];
          const blobsToStore = [];
          for (const file of files) {
            if (file.metadata?.base64) {
              let dataUrlToFileResult;
              console.log(
                `Found base64 content in project ${item.id}, file ${file.id} (${formatBytes(file.metadata.size || 0)})`,
                file,
              );
              const id = file.id || uuidv4();
              try {
                dataUrlToFileResult = dataUrlToFile(
                  file.metadata.base64,
                  file.metadata.name,
                );
              } catch (error) {
                console.warn(
                  `Error converting base64 to file for project ${item.id}, file ${file.id}:`,
                  error,
                );
                captureException(
                  Error("Migration error: base64 to file conversion failed"),
                );
                continue;
              }
              file.metadata.localBlobID = id;
              const blob = new Blob([dataUrlToFileResult], {
                type: file.metadata.type,
              });
              blobsToStore.push({
                id,
                blob,
              });
            }
          }
          if (blobsToStore.length > 0) {
            item.syncedAt = null;
            let latestFolders =
              tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
            getLocalStorage().setItem(
              "TM_useFolderList",
              JSON.stringify(
                latestFolders.map((folder) =>
                  folder.id === item.id ? item : folder,
                ),
              ),
            );
            await Promise.all(
              blobsToStore.map(({ id, blob }) =>
                saveBlob({
                  id,
                  blob,
                }),
              ),
            );
            item.settings.files.forEach((file) => {
              if (file.metadata?.localBlobID && file.metadata?.base64) {
                file.metadata.base64 = undefined;
              }
              return file;
            });
            latestFolders =
              tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
            getLocalStorage().setItem(
              "TM_useFolderList",
              JSON.stringify(
                latestFolders.map((folder) =>
                  folder.id === item.id ? item : folder,
                ),
              ),
            );
          }
        }
      }
      getLocalStorage().setItem("TM_MIGRATE_BLOB", "done");
    } catch (error) {
      console.error("Error migrating blob storage:", error);
      captureException(error);
    }
  }
};
