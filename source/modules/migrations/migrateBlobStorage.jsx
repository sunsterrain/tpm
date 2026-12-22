import { formatBytes, tryParseJson } from "../ChatUtilities.jsx";
import { saveBlob } from "../ChatStorage.jsx";
import { dataUrlToFile } from "../attachments/AttachmentContentBuilders.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { Base64DataUrlParser } from "../attachments/Base64DataUrlParser.jsx";
import { listMessageEntries } from "../ChatStorage.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { getLocalStorage } from "../Storage.jsx";
import { captureException } from "@sentry/browser";
export const migrateBlobStorage = async () => {
  if (getLocalStorage().getItem("TM_MIGRATE_BLOB") !== "done")
    try {
      let items = await chatStorage.getAllChatIDs(),
        items2 = [];
      for (let item of items) {
        let value = await chatStorage.getChatData(item);
        if (!value) continue;
        let items3 = [];
        for (let { message, path } of listMessageEntries(value)) {
          if (Array.isArray(message.content))
            for (let item2 of message.content) {
              let dataUrlToFileResult,
                url = item2?.image_url?.url?.startsWith("data:image/")
                  ? item2.image_url.url
                  : item2.metadata?.base64;
              if (!url) continue;
              let { mimeType } = Base64DataUrlParser(url),
                id = item2.id || uuidv4();
              try {
                dataUrlToFileResult = dataUrlToFile(url, item2.metadata?.name);
              } catch (error) {
                console.warn(
                  `Error converting base64 to file for chat ${value.chatID}, message path ${path}:`,
                  error,
                );
                captureException(
                  Error("Migration error: base64 to file conversion failed"),
                );
              }
              let blob = new Blob([dataUrlToFileResult], {
                type: mimeType || item2.metadata?.type,
              });
              if (item2?.image_url?.url) {
                item2.image_url = undefined;
                item2.type = "tm_image_file";
                item2.metadata = {
                  localBlobID: id,
                  type: mimeType,
                };
                let found = message.pluginResponse?.data?.content?.find(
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
                `Found base64 content in chat ${value.chatID}, message path ${path} (${formatBytes(blob.size || 0)})`,
                item2,
              );
              items2.push(value.chatID);
              items3.push({
                id: id,
                blob: blob,
              });
            }
          if (message.pluginResponse?.data?.cards) {
            for (let item2 of message.pluginResponse.data.cards)
              if (
                item2.type === "image" &&
                item2.image?.url?.startsWith("data:image/")
              ) {
                let dataUrlToFileResult,
                  url = item2.image.url,
                  { mimeType } = Base64DataUrlParser(url),
                  uuidv4Result = uuidv4();
                try {
                  dataUrlToFileResult = dataUrlToFile(
                    url,
                    "plugin-output-" + uuidv4Result,
                  );
                } catch (error) {
                  console.warn(
                    `Error converting base64 to file for chat ${value.chatID}, message path ${path}, card image:`,
                    error,
                  );
                  captureException(
                    Error(
                      "Migration error: base64 to file conversion failed in pluginResponse cards",
                    ),
                  );
                  continue;
                }
                let blob = new Blob([dataUrlToFileResult], {
                  type: mimeType,
                });
                item2.image.url = undefined;
                item2.type = "tm_image_file";
                item2.metadata = {
                  localBlobID: uuidv4Result,
                  type: mimeType,
                };
                console.log(
                  `Found base64 content in pluginResponse card for chat ${value.chatID}, message path ${path} (${formatBytes(blob.size || 0)})`,
                  item2,
                );
                items2.includes(value.chatID) || items2.push(value.chatID);
                items3.push({
                  id: uuidv4Result,
                  blob: blob,
                });
              }
          }
          Array.isArray(message.pluginResponse?.data?.content) &&
            message.pluginResponse.data.content.forEach((item2, index) => {
              let dataUrlToFileResult,
                url = item2?.image_url?.url?.startsWith("data:image/")
                  ? item2.image_url.url
                  : item2.metadata?.base64;
              if (!url) return;
              let { mimeType } = Base64DataUrlParser(url),
                id = item2.id || uuidv4();
              try {
                dataUrlToFileResult = dataUrlToFile(url, item2.metadata?.name);
              } catch (error) {
                console.warn(
                  `Error converting base64 to file for chat ${value.chatID}, path ${path.join(".")}.pluginResponse.data.content.${index}:`,
                  error,
                );
                captureException(
                  Error("Migration error: base64 to file conversion failed"),
                );
                return;
              }
              let blob = new Blob([dataUrlToFileResult], {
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
                `Found base64 content in pluginResponse for chat ${value.chatID}, path ${path.join(".")}.pluginResponse.data.content.${index} (${formatBytes(blob.size || 0)})`,
                item2,
              );
              items2.includes(value.chatID) || items2.push(value.chatID);
              items3.push({
                id: id,
                blob: blob,
              });
            });
          Array.isArray(message.threads) &&
            message.threads.forEach((thread, index) => {
              Array.isArray(thread.userMessageContent) &&
                thread.userMessageContent.forEach((item2, index2) => {
                  let dataUrlToFileResult,
                    url = item2?.image_url?.url?.startsWith("data:image/")
                      ? item2.image_url.url
                      : item2.metadata?.base64;
                  if (!url) return;
                  let { mimeType } = Base64DataUrlParser(url),
                    id = item2.id || uuidv4();
                  try {
                    dataUrlToFileResult = dataUrlToFile(
                      url,
                      item2.metadata?.name,
                    );
                  } catch (error) {
                    console.warn(
                      `Error converting base64 to file for chat ${value.chatID}, path ${path.join(".")}.threads.${index}.userMessageContent.${index2}:`,
                      error,
                    );
                    captureException(
                      Error(
                        "Migration error: base64 to file conversion failed",
                      ),
                    );
                    return;
                  }
                  let blob = new Blob([dataUrlToFileResult], {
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
                    `Found base64 content in userMessageContent for chat ${value.chatID}, path ${path.join(".")}.threads.${index}.userMessageContent.${index2} (${formatBytes(blob.size || 0)})`,
                    item2,
                  );
                  items2.includes(value.chatID) || items2.push(value.chatID);
                  items3.push({
                    id: id,
                    blob: blob,
                  });
                });
            });
        }
        if (items3.length > 0) {
          await chatStorage.bulkUpdateChatFields({
            [value.chatID]: {
              messages: value.messages,
              syncedAt: null,
            },
          });
          await Promise.all(
            items3.map(({ id: id, blob }) =>
              saveBlob({
                id: id,
                blob,
              }),
            ),
          );
        }
      }
      items2.length > 0 && console.log("Updated chats:", items2);
      let items4 = await chatStorage.getAllAgents(),
        items5 = [];
      for (let item of items4)
        for (let item2 of item.trainingFiles || [])
          if (item2.metadata?.base64) {
            let dataUrlToFileResult,
              id = item2.id || uuidv4();
            try {
              dataUrlToFileResult = dataUrlToFile(
                item2.metadata?.base64,
                item2.metadata.name,
              );
            } catch (error) {
              console.warn(
                `Error converting base64 to file for agent ${item.id}, attachment ${dataUrlToFileResult.id}:`,
                error,
              );
              captureException(
                Error("Migration error: base64 to file conversion failed"),
              );
              item2.metadata.base64 = undefined;
            }
            let blob = new Blob([dataUrlToFileResult], {
              type: item2.metadata.type,
            });
            item2.metadata.localBlobID = id;
            item2.metadata.base64 = undefined;
            item.syncedAt = null;
            items5.push(item.id);
            await chatStorage.bulkUpdateAgents({
              [item.id]: item,
            });
            await saveBlob({
              id: id,
              blob: blob,
            });
          }
      items5.length > 0 && (await chatStorage.bulkUpdateAgents(items5));
      let value2 = tryParseJson(getLocalStorage().getItem("TM_useFolderList"));
      if (value2 && Array.isArray(value2))
        for (let item of value2) {
          let files = item?.settings?.files || [],
            items3 = [];
          for (let file of files)
            if (file.metadata?.base64) {
              let dataUrlToFileResult;
              console.log(
                `Found base64 content in project ${item.id}, file ${file.id} (${formatBytes(file.metadata.size || 0)})`,
                file,
              );
              let id = file.id || uuidv4();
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
              let blob = new Blob([dataUrlToFileResult], {
                type: file.metadata.type,
              });
              items3.push({
                id: id,
                blob: blob,
              });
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
              items3.map(({ id: id, blob }) =>
                saveBlob({
                  id: id,
                  blob,
                }),
              ),
            );
            item.settings.files.forEach((file) => {
              file.metadata?.localBlobID &&
                file.metadata?.base64 &&
                (file.metadata.base64 = undefined);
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
      getLocalStorage().setItem("TM_MIGRATE_BLOB", "done");
    } catch (error) {
      console.error("Error migrating blob storage:", error);
      captureException(error);
    }
};
