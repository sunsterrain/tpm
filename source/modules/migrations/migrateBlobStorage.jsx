import { formatBytes, tryParseJson } from "../ChatUtilities.jsx";
import { saveBlob } from "../ChatStorage.jsx";
import { dataUrlToFile } from "../attachments/AttachmentContentBuilders.jsx";
import { v4 as uuidv4 } from "uuid";
import { Base64DataUrlParser } from "../attachments/Base64DataUrlParser.jsx";
import { listMessageEntries } from "../ChatStorage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
import { captureException } from "@sentry/browser";
export const migrateBlobStorage = async () => {
  if (getLocalStorage().getItem("TM_MIGRATE_BLOB") !== "done") {
    try {
      const items = await chatStorage.getAllChatIDs();
      const items2 = [];
      for (const item of items) {
        const chatData = await chatStorage.getChatData(item);
        if (!chatData) continue;
        const items3 = [];
        for (const { message, path } of listMessageEntries(chatData)) {
          if (Array.isArray(message.content)) {
            for (const item2 of message.content) {
              let dataUrlToFileResult;
              const url = item2?.image_url?.url?.startsWith("data:image/")
                ? item2.image_url.url
                : item2.metadata?.base64;
              if (!url) continue;
              const { mimeType } = Base64DataUrlParser(url);
              const id = item2.id || uuidv4();
              try {
                dataUrlToFileResult = dataUrlToFile(url, item2.metadata?.name);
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
                type: mimeType || item2.metadata?.type,
              });
              if (item2?.image_url?.url) {
                item2.image_url = undefined;
                item2.type = "tm_image_file";
                item2.metadata = {
                  localBlobID: id,
                  type: mimeType,
                };
                const found = message.pluginResponse?.data?.content?.find(
                  (item3) => item3?.image_url?.url === url,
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
                item2.metadata.localBlobID = id;
                item2.metadata.base64 = undefined;
              }
              console.log(
                `Found base64 content in chat ${chatData.chatID}, message path ${path} (${formatBytes(blob.size || 0)})`,
                item2,
              );
              items2.push(chatData.chatID);
              items3.push({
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
                if (!items2.includes(chatData.chatID)) {
                  items2.push(chatData.chatID);
                }
                items3.push({
                  id: uuidv4Result,
                  blob,
                });
              }
            }
          }
          if (Array.isArray(message.pluginResponse?.data?.content)) {
            message.pluginResponse.data.content.forEach((item2, index) => {
              let dataUrlToFileResult;
              const url = item2?.image_url?.url?.startsWith("data:image/")
                ? item2.image_url.url
                : item2.metadata?.base64;
              if (!url) return;
              const { mimeType } = Base64DataUrlParser(url);
              const id = item2.id || uuidv4();
              try {
                dataUrlToFileResult = dataUrlToFile(url, item2.metadata?.name);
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
                type: mimeType || item2.metadata?.type,
              });
              if (item2?.image_url?.url) {
                item2.image_url = undefined;
                item2.type = "tm_image_file";
                item2.metadata = {
                  localBlobID: id,
                  type: mimeType,
                };
              } else {
                item2.metadata.localBlobID = id;
                item2.metadata.base64 = undefined;
              }
              console.log(
                `Found base64 content in pluginResponse for chat ${chatData.chatID}, path ${path.join(".")}.pluginResponse.data.content.${index} (${formatBytes(blob.size || 0)})`,
                item2,
              );
              if (!items2.includes(chatData.chatID)) {
                items2.push(chatData.chatID);
              }
              items3.push({
                id,
                blob,
              });
            });
          }
          if (Array.isArray(message.threads)) {
            message.threads.forEach((thread, index) => {
              if (Array.isArray(thread.userMessageContent)) {
                thread.userMessageContent.forEach((item2, index2) => {
                  let dataUrlToFileResult;
                  const url = item2?.image_url?.url?.startsWith("data:image/")
                    ? item2.image_url.url
                    : item2.metadata?.base64;
                  if (!url) return;
                  const { mimeType } = Base64DataUrlParser(url);
                  const id = item2.id || uuidv4();
                  try {
                    dataUrlToFileResult = dataUrlToFile(
                      url,
                      item2.metadata?.name,
                    );
                  } catch (error) {
                    console.warn(
                      `Error converting base64 to file for chat ${chatData.chatID}, path ${path.join(".")}.threads.${index}.userMessageContent.${index2}:`,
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
                    type: mimeType || item2.metadata?.type,
                  });
                  if (item2?.image_url?.url) {
                    item2.image_url = undefined;
                    item2.type = "tm_image_file";
                    item2.metadata = {
                      localBlobID: id,
                      type: mimeType,
                    };
                  } else {
                    item2.metadata.localBlobID = id;
                    item2.metadata.base64 = undefined;
                  }
                  console.log(
                    `Found base64 content in userMessageContent for chat ${chatData.chatID}, path ${path.join(".")}.threads.${index}.userMessageContent.${index2} (${formatBytes(blob.size || 0)})`,
                    item2,
                  );
                  if (!items2.includes(chatData.chatID)) {
                    items2.push(chatData.chatID);
                  }
                  items3.push({
                    id,
                    blob,
                  });
                });
              }
            });
          }
        }
        if (items3.length > 0) {
          await chatStorage.bulkUpdateChatFields({
            [chatData.chatID]: {
              messages: chatData.messages,
              syncedAt: null,
            },
          });
          await Promise.all(
            items3.map(({ id, blob }) =>
              saveBlob({
                id,
                blob,
              }),
            ),
          );
        }
      }
      if (items2.length > 0) {
        console.log("Updated chats:", items2);
      }
      const allAgents = await chatStorage.getAllAgents();
      const items5 = [];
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
            items5.push(agent.id);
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
      if (items5.length > 0) {
        await chatStorage.bulkUpdateAgents(items5);
      }
      const value2 = tryParseJson(
        getLocalStorage().getItem("TM_useFolderList"),
      );
      if (value2 && Array.isArray(value2)) {
        for (const item of value2) {
          const files = item?.settings?.files || [];
          const items3 = [];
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
              items3.push({
                id,
                blob,
              });
            }
          }
          if (items3.length > 0) {
            item.syncedAt = null;
            let items6 =
              tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
            getLocalStorage().setItem(
              "TM_useFolderList",
              JSON.stringify(
                items6.map((item2) => (item2.id === item.id ? item : item2)),
              ),
            );
            await Promise.all(
              items3.map(({ id, blob }) =>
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
            items6 =
              tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
            getLocalStorage().setItem(
              "TM_useFolderList",
              JSON.stringify(
                items6.map((item2) => (item2.id === item.id ? item : item2)),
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
