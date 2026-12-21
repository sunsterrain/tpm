import "react/jsx-runtime";
import { getAppStorage, getLocalStorage } from "./Storage.jsx";
import {
  getMessageText,
  normalizeChats,
  tryParseJson,
} from "./ChatUtilities.jsx";
import * as Lodash from "lodash";
import { uuidv4 } from "./state/UuidUtilities.jsx";
import { fetchUrl } from "./state/PublicNetworkAddressValidation.jsx";
let ChatStorageSection8;
let ChatStorageSection5;
let ChatStorageSection4;
let ChatStorageSection3;
let ChatStorageSection2;
function BookmarkBookIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path
          d="M13,1.75h-4V6.5c0,.202,.122,.385,.309,.462,.187,.079,.401,.035,.545-.108l1.146-1.146,1.146,1.146c.096,.096,.224,.146,.354,.146,.064,0,.13-.012,.191-.038,.187-.077,.309-.26,.309-.462V1.75Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <line x1="6.25" y1="1.75" x2="6.25" y2="16.25" />
        <rect x="3.25" y="1.75" width="11.5" height="14.5" rx={2} ry={2} />
      </g>
    </svg>
  );
}
function PaperclipIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M15.758,9.134c-.293-.293-.768-.293-1.061,0l-4.773,4.773c-1.416,1.416-3.887,1.416-5.303,0-.708-.708-1.099-1.65-1.099-2.652s.391-1.943,1.099-2.651L9.57,3.654c.876-.876,2.305-.877,3.183,0,.877,.877,.877,2.305,0,3.182l-4.95,4.95c-.293,.292-.768,.292-1.061,0-.292-.292-.292-.769,0-1.061l4.772-4.773c.293-.293,.293-.768,0-1.061s-.768-.293-1.061,0l-4.772,4.773c-.425,.425-.659,.99-.659,1.591s.234,1.167,.659,1.591c.878,.877,2.306,.877,3.182,0l4.95-4.95c1.461-1.462,1.461-3.841,0-5.303-1.417-1.418-3.889-1.416-5.304,0L3.561,7.543c-.992,.991-1.538,2.31-1.538,3.712s.546,2.721,1.538,3.712c.991,.992,2.31,1.538,3.712,1.538s2.721-.546,3.712-1.538l4.773-4.773c.293-.293,.293-.768,0-1.061Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
function PencilLineIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M2.75 15.25C2.75 15.25 6.34901 14.682 7.29601 13.735C8.24301 12.788 14.623 6.40799 14.623 6.40799C15.46 5.57099 15.46 4.21399 14.623 3.37799C13.786 2.54099 12.429 2.54099 11.593 3.37799C11.593 3.37799 5.21301 9.75799 4.26601 10.705C3.31901 11.652 2.75101 15.251 2.75101 15.251L2.75 15.25Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M10 15.25H15.25"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function PlusIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M14.75,9.75H3.25c-.414,0-.75-.336-.75-.75s.336-.75,.75-.75H14.75c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75Z"
          fill="currentColor"
        />
        <path
          d="M9,15.5c-.414,0-.75-.336-.75-.75V3.25c0-.414,.336-.75,.75-.75s.75,.336,.75,.75V14.75c0,.414-.336,.75-.75,.75Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
function RefreshIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M16.25,9c0,4.004-3.246,7.25-7.25,7.25-3.031,0-5.627-1.86-6.71-4.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M1.75,9c0-4.004,3.246-7.25,7.25-7.25,3.031,0,5.627,1.86,6.71,4.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="1.88 14.695 2.288 11.75 5.232 12.157"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <polyline
          fill="none"
          points="16.12 3.305 15.712 6.25 12.768 5.843"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
function EqualsIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <circle cx="3.75" cy="5.25" r={2} />
        <circle cx="3.75" cy="12.75" r={2} />
        <line x1="8.75" y1="5.25" x2="16.25" y2="5.25" />
        <line x1="8.75" y1="12.75" x2="16.25" y2="12.75" />
      </g>
    </svg>
  );
}
function MagicWandIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      <g fill="currentColor">
        <rect
          x="1.168"
          y="7.414"
          width="15.653"
          height="3.182"
          rx={1}
          ry={1}
          transform="translate(-3.733 8.998) rotate(-45)"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <line
          x1="10.387"
          y1="5.363"
          x2="12.637"
          y2="7.613"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M7.243,3.492l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316,.947-.946,.315c-.153,.051-.257,.194-.257,.356s.104,.305,.257,.356l.946,.315,.316,.947c.051,.153,.194,.256,.355,.256s.305-.104,.355-.256l.316-.947,.946-.315c.153-.051,.257-.194,.257-.356s-.104-.305-.257-.356Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <path
          d="M16.658,11.99l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.421,1.263-1.263,.421c-.204,.068-.342,.259-.342,.474s.138,.406,.342,.474l1.263,.421,.421,1.263c.068,.204,.26,.342,.475,.342s.406-.138,.475-.342l.421-1.263,1.263-.421c.204-.068,.342-.259,.342-.474s-.138-.406-.342-.474Z"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
        <circle
          cx="9.25"
          cy="1.75"
          r=".75"
          fill="currentColor"
          data-stroke="none"
          stroke="none"
        />
      </g>
    </svg>
  );
}
const APP_VERSION = "";
let map = new Map();
let saveBlob = async ({ blob, id: id }) => {
  await getAppStorage().set("BLOB_" + id, blob);
};
let getAllBlobIDs = async () =>
  (await getAppStorage().keys())
    .filter((item) => item.startsWith("BLOB_"))
    .map((item) => item.replace("BLOB_", ""));
let getBlob = async (value) => await getAppStorage().get("BLOB_" + value);
let getBlobObjectURL = async (value) => {
  if (map.has(value)) return map.get(value);
  let blob = await getBlob(value);
  if (!blob) return null;
  let objectUrl = URL.createObjectURL(blob);
  map.set(value, objectUrl);
  return objectUrl;
};
let getBlobAsDataURL = async (value) => {
  let blob = await getBlob(value);
  return blob
    ? new Promise((resolve, reject) => {
        let fileReader = new FileReader();
        fileReader.onloadend = () => resolve(fileReader.result);
        fileReader.onerror = (value2) => reject(value2);
        fileReader.readAsDataURL(blob);
      })
    : null;
};
let getBlobAsFile = async (value, value2) => {
  let blob = await getBlob(value);
  return blob
    ? new File([blob], value2 || `file_${value}`, {
        type: blob.type,
      })
    : null;
};
let deleteBlob = async (value) => {
  map.delete(value);
  await getAppStorage().del("BLOB_" + value);
};
ChatStorageSection8 = {
  I: deleteBlob,
  A: getBlobAsFile,
  v: getBlobAsDataURL,
  G: getAllBlobIDs,
  E: getBlobObjectURL,
  W: getBlob,
  y: saveBlob,
};
let BLOCK_SOURCE = {
  USER_UPLOAD: "user_upload",
  PLUGIN_OUTPUT: "plugin_output",
  ASSISTANT_OUTPUT: "assistant_output",
  INTERNAL: "internal",
};
const createMessageBlock = ({ block, source }) => ({
  ...block,
  id: block.id || uuidv4(),
  createdAt: new Date(),
  source,
});
let createSearchRegex = (text) =>
  RegExp(`(${Lodash.default.escapeRegExp(text.trim())})`, "iu");
let callback = (value, value2) => -1 !== value.search(value2);
let callback2 = (value) => [
  value,
  ...(value?.responses || []).flatMap((item) => item?.messages || []),
];
let callback3 = (items) =>
  items
    .map((item) => getMessageText(item?.content))
    .filter(Boolean)
    .join("\n");
let callback4 = (value) =>
  value?.responses
    ? callback3(callback2(value))
    : getMessageText(value?.content);
let callback5 = (items, value) =>
  items.findIndex((item) => callback(callback4(item), value));
let ChatStorageView = (props, value) =>
  props.split(value).map((item, index) =>
    index % 2 == 1 ? (
      <span className="text-black bg-yellow-500" key={index}>
        {item}
      </span>
    ) : (
      item
    ),
  );
let callback6 = (value, value2) => {
  let value3,
    value4,
    value5,
    text,
    text2,
    chatTitle = value.chatTitle || "",
    callbackResult = callback(chatTitle, value2),
    messages = value.messages || [],
    callback5Result = callback5(messages, value2),
    text3 =
      -1 === callback5Result
        ? ((value6) => {
            let filtered = Object.values(
              value6.attachmentRegistry || {},
            ).filter((item) => item?.source?.kind !== BLOCK_SOURCE.INTERNAL);
            for (let item of value6.messages || [])
              for (let item2 of callback2(item))
                Array.isArray(item2?.content) &&
                  filtered.push(...item2.content);
            return filtered.map((item) => item?.metadata?.name).filter(Boolean);
          })(value).find((item) => callback(item, value2))
        : callback4(messages[callback5Result]);
  return callbackResult || void 0 !== text3
    ? {
        title: callbackResult ? ChatStorageView(chatTitle, value2) : void 0,
        preview:
          void 0 === text3
            ? void 0
            : ChatStorageView(
                ((value4 = Math.max(0, (value3 = text3.search(value2)) - 10)),
                (value5 = Math.min(text3.length, value3 + 100)),
                (text = value4 > 0 ? "..." : ""),
                (text2 = value5 < text3.length ? "..." : ""),
                text + text3.substring(value4, value5) + text2),
                value2,
              ),
      }
    : null;
};
let findSearchMatchInChat = (value, value2) => {
  let messages = value.messages || [],
    callback5Result = callback5(messages, value2);
  return -1 === callback5Result
    ? null
    : {
        messageIndex: callback5Result,
        matchedResponseID: (({ message, searchRegex }) => {
          let responses = message.responses || [],
            callback7 = (value3) =>
              callback(callback3(value3?.messages || []), searchRegex),
            found = responses.find(
              (response) => response?.id === message.primaryResponseID,
            );
          if (!(found && callback7(found))) return responses.find(callback7);
        })({
          message: messages[callback5Result],
          searchRegex: value2,
        })?.id,
      };
};
let options2 = {};
let callback8 = async (value, value2) => {
  options2[value] ||
    (options2[value] = {
      queue: [],
      isLocked: false,
    });
  let options2Entry = options2[value];
  return new Promise((resolve, reject) => {
    options2Entry.queue.push({
      asyncFn: value2,
      resolve: resolve,
      reject: reject,
    });
    callback9(value);
  });
};
let callback9 = async (value) => {
  let options2Entry = options2[value];
  if (!options2Entry.isLocked && options2Entry.queue.length > 0) {
    let { asyncFn, resolve, reject } = options2Entry.queue.shift();
    options2Entry.isLocked = true;
    try {
      let asyncFnResult = await asyncFn();
      resolve(asyncFnResult);
    } catch (error) {
      reject(error);
    } finally {
      options2Entry.isLocked = false;
      callback9(value);
    }
  }
};
let listMessageEntries = (value, { includeHistory = false } = {}) => {
  if (!value?.messages?.length) return [];
  let items = [],
    callback7 = (value2, items2, value3, items3) => {
      for (let index = 0; index < value2.length; index++) {
        let value2Entry = value2[index];
        if (!value2Entry) continue;
        let items4 = [...items2, index],
          items5 = includeHistory
            ? [...items3, ...value2.slice(0, index + 1)]
            : void 0;
        items.push({
          message: value2Entry,
          parentArray: value3,
          path: items4,
          ...(includeHistory && {
            history: items5,
          }),
        });
        Array.isArray(value2Entry.threads) &&
          value2Entry.threads.forEach((thread, index2) => {
            Array.isArray(thread.messages) &&
              callback7(
                thread.messages,
                [...items4, "threads", index2, "messages"],
                thread.messages,
                items5,
              );
          });
        if (Array.isArray(value2Entry.responses)) {
          let items6 = includeHistory
            ? [...items3, ...value2.slice(0, index)]
            : void 0;
          value2Entry.responses.forEach((response, index2) => {
            Array.isArray(response.messages) &&
              callback7(
                response.messages,
                [...items4, "responses", index2, "messages"],
                response.messages,
                items6,
              );
          });
        }
      }
    };
  callback7(value.messages, ["messages"], value.messages, []);
  return items;
};
let callback10 = (value) =>
  Object.entries(value?.attachmentRegistry || {}).map(([value2, value3]) => ({
    attachment: value3,
    path: ["attachmentRegistry", value2],
  }));
let collectLocalBlobAttachments = (value) => {
  let items = listMessageEntries(value),
    items2 = [];
  callback10(value).forEach(({ attachment, path: path2 }) => {
    attachment?.metadata?.localBlobID &&
      items2.push({
        localBlobID: attachment.metadata.localBlobID,
        metadata: attachment.metadata,
        path: path2,
      });
  });
  items.forEach(({ message, path: path2 }) => {
    Array.isArray(message.content) &&
      message.content.forEach((item, index) => {
        if (item.metadata?.localBlobID) {
          let options = {
            localBlobID: item.metadata.localBlobID,
            metadata: item.metadata,
            path: [...path2, "content", index],
            messageUUID: message.uuid,
          };
          if (
            "tool" === message.role &&
            Array.isArray(message.pluginResponse?.data?.content)
          ) {
            let index2 = message.pluginResponse.data.content.findIndex(
              (item2) =>
                item2.metadata?.localBlobID === item.metadata.localBlobID,
            );
            -1 !== index2 &&
              (options.duplicateBlobPath = [
                ...path2,
                "pluginResponse",
                "data",
                "content",
                index2,
              ]);
          }
          items2.push(options);
        }
      });
    Array.isArray(message.metaBlobs) &&
      message.metaBlobs.forEach((metaBlob, index) => {
        metaBlob.metadata?.localBlobID &&
          items2.push({
            localBlobID: metaBlob.metadata.localBlobID,
            metadata: metaBlob.metadata,
            path: [...path2, "metaBlobs", index],
            messageUUID: message.uuid,
          });
      });
    Array.isArray(message.pluginResponse?.data?.cards) &&
      message.pluginResponse.data.cards.forEach((card, index) => {
        card.metadata?.localBlobID &&
          items2.push({
            localBlobID: card.metadata.localBlobID,
            path: [...path2, "pluginResponse", "data", "cards", index],
          });
      });
    Array.isArray(message.threads) &&
      message.threads.forEach((thread, index) => {
        Array.isArray(thread.userMessageContent) &&
          thread.userMessageContent.forEach((item, index2) => {
            item.metadata?.localBlobID &&
              items2.push({
                localBlobID: item.metadata.localBlobID,
                metadata: item.metadata,
                path: [
                  ...path2,
                  "threads",
                  index,
                  "userMessageContent",
                  index2,
                ],
              });
          });
      });
  });
  return items2;
};
class value7 extends Error {}
let callback11 = (value, value2) => {
  let value3 = value;
  for (let index = 0; index < value2.length; index++) {
    let value2Entry = value2[index];
    if (!value3?.[value2Entry])
      throw new value7(
        "Invalid blobPath, cannot find target at path:" +
          value2.slice(0, index + 1),
      );
    value3 = value3[value2Entry];
  }
  return value3;
};
const recordBlobUploadOnChat = ({
  chat,
  localBlobID,
  blobPath,
  duplicateBlobPath,
  blobID,
  blobURL,
}) => {
  let callback11Result;
  if (!chat || !blobPath?.length || !localBlobID || !blobURL) return false;
  try {
    callback11Result = callback11(chat, blobPath);
  } catch (error) {
    if (error instanceof value7) {
      console.error(error.message, localBlobID, chat.chatID);
      callback11Result = null;
    } else throw error;
  }
  if (!callback11Result || !callback11Result.metadata) {
    console.error(
      "Invalid blobPath or target has no metadata:",
      blobPath,
      chat.chatID,
    );
    return false;
  }
  if (callback11Result.metadata.localBlobID !== localBlobID) {
    console.error(
      "Invalid blobPath or localBlobID mismatch:",
      "path:",
      blobPath,
      "expected localBlobID:",
      localBlobID,
      "found:",
      callback11Result?.metadata?.localBlobID,
    );
    return false;
  }
  let options = {
    at: new Date(),
    blobID,
    url: blobURL,
  };
  callback11Result.metadata.localBlobID = void 0;
  callback11Result.sync = options;
  if (Array.isArray(duplicateBlobPath) && duplicateBlobPath.length) {
    let callback11Result2 = callback11(chat, duplicateBlobPath);
    if (callback11Result2?.metadata?.localBlobID === localBlobID) {
      callback11Result2.metadata.localBlobID = void 0;
      callback11Result2.sync = options;
    } else
      callback11Result2 &&
        console.error(
          "Duplicate path localBlobID mismatch:",
          "path:",
          duplicateBlobPath,
          "expected localBlobID:",
          localBlobID,
          "found:",
          callback11Result2?.metadata?.localBlobID,
        );
  }
  return true;
};
const collectSyncedBlobs = (value) => {
  let items = listMessageEntries(value),
    items2 = [];
  callback10(value).forEach(({ attachment, path: path2 }) => {
    attachment?.sync?.blobID &&
      items2.push({
        blobID: attachment.sync.blobID,
        url: attachment.sync.url,
        syncedAt: attachment.sync.at,
        metadata: attachment.metadata,
        path: path2,
      });
  });
  items.forEach(({ message, path: path2 }) => {
    Array.isArray(message.content) &&
      message.content.forEach((item, index) => {
        item.sync?.blobID &&
          items2.push({
            blobID: item.sync.blobID,
            url: item.sync.url,
            syncedAt: item.sync.at,
            metadata: item.metadata,
            path: [...path2, "content", index],
            messageUUID: message.uuid,
          });
      });
    Array.isArray(message.metaBlobs) &&
      message.metaBlobs.forEach((metaBlob, index) => {
        metaBlob.sync?.blobID &&
          items2.push({
            blobID: metaBlob.sync.blobID,
            url: metaBlob.sync.url,
            syncedAt: metaBlob.sync.at,
            metadata: metaBlob.metadata,
            path: [...path2, "metaBlobs", index],
            messageUUID: message.uuid,
          });
      });
    Array.isArray(message.pluginResponse?.data?.cards) &&
      message.pluginResponse.data.cards.forEach((card, index) => {
        card.sync?.blobID &&
          items2.push({
            blobID: card.sync.blobID,
            url: card.sync.url,
            syncedAt: card.sync.at,
            metadata: card.metadata,
            path: [...path2, "pluginResponse", "data", "cards", index],
          });
      });
    Array.isArray(message.threads) &&
      message.threads.forEach((thread, index) => {
        Array.isArray(thread.userMessageContent) &&
          thread.userMessageContent.forEach((item, index2) => {
            item.sync?.blobID &&
              items2.push({
                blobID: item.sync.blobID,
                url: item.sync.url,
                syncedAt: item.sync.at,
                metadata: item.metadata,
                path: [
                  ...path2,
                  "threads",
                  index,
                  "userMessageContent",
                  index2,
                ],
              });
          });
      });
  });
  return items2;
};
let text4 = "SYNC_BASE_";
let _ = /^[A-Za-z0-9_-]{1,24}$/;
let callback12 = (value) => text4 + value;
let callback13 = (text) => "string" == typeof text && _.test(text);
let callback14 = (text) => {
  let number = 0xdeadbeef,
    number2 = 0x41c6ce57;
  for (let index = 0; index < text.length; index++) {
    let value = text.charCodeAt(index);
    number = Math.imul(number ^ value, 0x9e3779b1);
    number2 = Math.imul(number2 ^ value, 0x5f356495);
  }
  number =
    Math.imul(number ^ (number >>> 16), 0x85ebca6b) ^
    Math.imul(number2 ^ (number2 >>> 13), 0xc2b2ae35);
  return (
    0x100000000 *
      (2097151 &
        (number2 =
          Math.imul(number2 ^ (number2 >>> 16), 0x85ebca6b) ^
          Math.imul(number ^ (number >>> 13), 0xc2b2ae35))) +
    (number >>> 0)
  );
};
let callback15 = (value) => JSON.stringify(value) ?? "null";
let helper = (value) => callback14(callback15(value));
let callback16 = (items) =>
  items.reduce((accumulator, item) => accumulator + item.length + 1, 1);
let helper2 = (value) => ("string" == typeof value?.uuid ? value.uuid : null);
const MAX_CHATS_PER_DELTA_UPLOAD = 50;
const MAX_PATCHES_PER_EPOCH = 50;
const MAX_DELTA_UPLOADS_BEFORE_FULL = 50;
const buildChatPatch = ({
  chat,
  baseRevision,
  baseMessageHashes,
  revision,
}) => {
  let mapped = chat.messages.map(callback15),
    mapped2 = mapped.map(callback14),
    value = (({ messageHashes, baseMessageHashes: baseMessageHashes2 }) => {
      let value2 = Math.min(messageHashes.length, baseMessageHashes2.length),
        count = 0;
      for (
        ;
        count < value2 && messageHashes[count] === baseMessageHashes2[count];

      )
        count++;
      return count;
    })({
      messageHashes: mapped2,
      baseMessageHashes,
    }),
    length = JSON.stringify({
      ...chat,
      messages: [],
    }).length;
  return {
    chatSize: length + callback16(mapped),
    patchSize: length + callback16(mapped.slice(value)) + 256,
    patch: {
      baseRevision,
      revision,
      keepMessages: value,
      uuidsHash: callback14(JSON.stringify(chat.messages.map(helper2))),
      chat: {
        ...chat,
        messages: chat.messages.slice(value),
      },
    },
    messageHashes: mapped2,
  };
};
const hashMessages = (items) => items.map(helper);
const isRevisionDerivedFrom = (text, text2) =>
  callback13(text2) &&
  "string" == typeof text &&
  text.length <= 48 &&
  text.length > text2.length + 1 &&
  text.startsWith(text2 + ".");
const appendRandomHexSuffix = (value) => {
  let joined = Array.from(crypto.getRandomValues(new Uint8Array(11)), (item) =>
    item.toString(16).padStart(2, "0"),
  ).join("");
  return `${value}.${joined}`;
};
ChatStorageSection5 = {
  C: MAX_CHATS_PER_DELTA_UPLOAD,
  P: MAX_PATCHES_PER_EPOCH,
  $: MAX_DELTA_UPLOADS_BEFORE_FULL,
  q: text4,
  S: buildChatPatch,
  r: hashMessages,
  g: callback12,
  Y: isRevisionDerivedFrom,
  O: callback13,
  a: appendRandomHexSuffix,
};
let callback17 = async (value, value2) =>
  window.navigator.locks
    ? await window.navigator.locks.request(value, value2)
    : await callback8(value, value2);
let withChatLock = (value, value2) => callback17("CHAT_" + value, value2);
let chatStorage = new (class {
  getAllChatIDs = async () =>
    (await getAppStorage().keys())
      .filter((item) => item.startsWith("CHAT_"))
      .map((item) => item.replace("CHAT_", ""));
  searchChats = async (text, { limit = 50, onFilter } = {}) => {
    if (!text.trim())
      return {
        filteredChats: [],
        highlighted: {},
      };
    let searchRegex = createSearchRegex(text),
      filtered = (await this.getAllChatData()).filter(onFilter || (() => true));
    filtered.sort((left, right) => right.updatedAt - left.updatedAt);
    let options = {},
      items = [];
    for (let item of filtered) {
      if (items.length >= limit) break;
      let callback6Result = callback6(item, searchRegex);
      if (callback6Result) {
        options[item.id || item.chatID] = callback6Result;
        items.push(item);
      }
    }
    return {
      filteredChats: normalizeChats(items),
      highlighted: options,
    };
  };
  getAllChatData = async () => {
    let items = await this.getAllChatIDs();
    return (
      await getAppStorage().getMany(items.map((item) => "CHAT_" + item))
    ).filter(Boolean);
  };
  getAllChats = async ({ withArchived = false } = {}) => {
    let value = await this.getAllChatData(),
      filtered = normalizeChats(value).filter(
        (item) => !!withArchived || !item.archivedAt,
      );
    return Lodash.default.sortBy(filtered, (value2) => -value2.createdAt);
  };
  addChats = async (items) =>
    await Promise.all(
      items.map((item) =>
        getAppStorage().set("CHAT_" + item.id, {
          ...item,
          chatID: item.id,
        }),
      ),
    );
  getChatData = async (value) => await getAppStorage().get("CHAT_" + value);
  getChatDataWithLock = async (value, callback7) =>
    await withChatLock(value, async () =>
      callback7(await this.getChatData(value)),
    );
  bulkUpdateChatFields = async (record) => {
    let result = {};
    for (let [value, callback7] of Object.entries(record))
      await withChatLock(value, async () => {
        let value2 = await getAppStorage().get("CHAT_" + value);
        if (!value2) return;
        let callback7Result =
            "function" == typeof callback7
              ? await callback7(value2)
              : callback7,
          options = {
            ...value2,
            ...callback7Result,
          };
        await getAppStorage().set("CHAT_" + value, options);
        result[value] = options;
      });
    return result;
  };
  getChatTags = async () => {};
  deleteChatsByIDs = async (items) => {
    let value = await Promise.all(
      items.map((item) => getAppStorage().del("CHAT_" + item)),
    );
    await this.deleteSyncBases(items).catch((error) =>
      console.error("Failed to delete the sync bases of chats", error),
    );
    return value;
  };
  getSyncBases = async (items) => {
    if (!items.length) return {};
    let value = await getAppStorage().getMany(items.map(callback12));
    return Object.fromEntries(
      items.map((item, index) => [item, value[index] || null]),
    );
  };
  setSyncBases = async (record) => {
    let entries = Object.entries(record);
    entries.length &&
      (await getAppStorage().setMany(
        entries.map(([value, value2]) => [callback12(value), value2]),
      ));
  };
  deleteSyncBases = async (items) => {
    items.length && (await getAppStorage().delMany(items.map(callback12)));
  };
  deleteAllSyncBases = async () => {
    let filtered = (await getAppStorage().keys()).filter((item) =>
      String(item).startsWith(text4),
    );
    filtered.length && (await getAppStorage().delMany(filtered));
  };
  getChatsByIDs = async (items) =>
    (await getAppStorage().getMany(items.map((item) => "CHAT_" + item))).filter(
      Boolean,
    );
  scanAllChats = async (callback7) => {
    for (let item of await this.getAllChatIDs()) {
      let value = await this.getChatData(item);
      value && (await callback7(value));
    }
  };
  getAllAgents = async () =>
    (await getAppStorage().get("TM_useUserCharacters")) || [];
  bulkUpdateAgents = async (value) => {
    let mapped = (await this.getAllAgents()).map((item) => {
      let valueEntry = value[item.id];
      return valueEntry
        ? {
            ...item,
            ...valueEntry,
          }
        : item;
    });
    await getAppStorage().set("TM_useUserCharacters", mapped);
  };
  scanAllAgents = async (callback7) => {
    for (let item of (await getAppStorage().get("TM_useUserCharacters")) || [])
      await callback7(item);
  };
  scanAllProjects = async (callback7) => {
    for (let item of tryParseJson(
      getLocalStorage().getItem("TM_useFolderList"),
    ) || [])
      await callback7(item);
  };
  scanDraftLocalBlobs = async (callback7) => {
    let object = tryParseJson(getLocalStorage().getItem("TM_useDraftContent"));
    if (object && "object" == typeof object)
      for (let [value, value2] of Object.entries(object))
        for (let item of Array.isArray(value2?.attachmentFiles)
          ? value2.attachmentFiles
          : [])
          item.metadata?.localBlobID &&
            (await callback7({
              source: "blob_source_draft",
              chat: {
                id: value,
                chatID: value,
              },
              localBlobID: item.metadata.localBlobID,
              metadata: item.metadata,
              blobLocationDescription: `Draft ${value}`,
            }));
  };
  getAllInstalledPlugins = async () =>
    (await getAppStorage().get("TM_useInstalledPlugins")) || [];
  bulkUpdateInstalledPlugins = async (value) => {
    let mapped = (await this.getAllInstalledPlugins()).map((item) => {
      let valueEntry = value[item.uuid];
      return valueEntry
        ? {
            ...item,
            ...valueEntry,
          }
        : item;
    });
    await getAppStorage().set("TM_useInstalledPlugins", mapped);
  };
  scanAllInstalledPlugins = async (callback7) => {
    for (let item of await this.getAllInstalledPlugins()) await callback7(item);
  };
  scanAllLocalBlobs = async (callback7) => {
    await this.scanAllChats(async (value) => {
      for (let item of collectLocalBlobAttachments(value))
        await callback7({
          ...item,
          chat: {
            id: value.id,
            chatID: value.chatID,
          },
          source: "blob_source_chat",
          blobLocationDescription: `Chat ${value.id || value.chatID}`,
        });
    });
    await this.scanAllAgents(async (value) => {
      for (let item of value.trainingFiles || [])
        item.metadata?.localBlobID &&
          (await callback7({
            source: "blob_source_agent",
            agent: value,
            localBlobID: item.metadata.localBlobID,
            metadata: item.metadata,
            blobLocationDescription: `Agent ${value.title}`,
          }));
    });
    await this.scanAllProjects(async (value) => {
      for (let item of value.settings?.files || [])
        item.metadata?.localBlobID &&
          (await callback7({
            source: "blob_source_project",
            project: value,
            localBlobID: item.metadata.localBlobID,
            metadata: item.metadata,
            blobLocationDescription: `Project Folder ${value.title}`,
          }));
    });
    await this.scanDraftLocalBlobs(callback7);
    await this.scanAllInstalledPlugins(async (value) => {
      let localBlobID = value?.skill?.localBlobID;
      if (!localBlobID) return;
      let name = value.skill?.name || value.title || "unnamed";
      await callback7({
        source: "blob_source_skill",
        plugin: {
          uuid: value.uuid,
          title: value.title,
          skill: value.skill,
        },
        localBlobID: localBlobID,
        metadata: {
          name: `skills-resources-${name}.zip`,
        },
        blobLocationDescription: `Skill ${value.title || value.skill?.name || value.uuid}`,
      });
    });
  };
  cleanupZombieBlobs = async () => {
    let allBlobIDs = await getAllBlobIDs(),
      set = new Set();
    for (let item of (await this.scanAllLocalBlobs(async ({ localBlobID }) => {
      set.add(localBlobID);
    }),
    allBlobIDs))
      if (!set.has(item)) {
        console.debug("Deleting zombie blob:", item);
        await deleteBlob(item);
      }
  };
})();
let text5 = "eleven_flash_v2";
let options3 = {
  eleven_monolingual_v1: text5,
  eleven_multilingual_v1: "eleven_multilingual_v2",
};
function resolveElevenModelID(value) {
  return value ? (options3[value] ?? value) : text5;
}
ChatStorageSection4 = {
  z: text5,
  Y: resolveElevenModelID,
};
let handleFetchFnUrl = async ({ fetchFn, url, options, timeout }) => {
  let abortController = new AbortController(),
    setTimeoutResult = setTimeout(
      () => abortController.abort("Fetch timed out"),
      timeout,
    );
  return await fetchFn(url, {
    ...options,
    signal: abortController.signal,
  })
    .then((result) => {
      clearTimeout(setTimeoutResult);
      return result;
    })
    .catch((error) => {
      clearTimeout(setTimeoutResult);
      throw error;
    });
};
async function helper3(value, value2, value3 = 7e3) {
  return await handleFetchFnUrl({
    fetchFn: fetch,
    url: value,
    options: value2,
    timeout: value3,
  });
}
const fetchPublicUrl = ({ url, options, timeout }) =>
  handleFetchFnUrl({
    fetchFn: fetchUrl,
    url,
    options,
    timeout,
  });
ChatStorageSection3 = {
  A: fetchPublicUrl,
  q: helper3,
};
let flag = true;
flag = false;
ChatStorageSection2 = {
  f: flag,
};
const getPluginFunctions = (value) => {
  if (!value) return [];
  let isMissing = !value.implementationType;
  return [
    ...((value.pluginFunctions || []).find(
      (item) => "LEGACY_DEFAULT_FUNCTION" === item.id,
    ) || isMissing
      ? []
      : [
          {
            id: "LEGACY_DEFAULT_FUNCTION",
            name: value.openaiSpec?.name || "Default",
            implementationType: value.implementationType || "javascript",
            openaiSpec: value.openaiSpec,
            code: value.code || "",
            networkAccess: value.networkAccess,
            httpAction: value.httpAction,
            mcpDetails: value.mcpDetails,
            outputType: value.outputType || "respond_to_ai",
          },
        ]),
    ...(value.pluginFunctions || []),
  ];
};
export {
  ChatStorageSection2,
  ChatStorageSection3,
  ChatStorageSection4,
  ChatStorageSection5,
  ChatStorageSection8,
};
export { chatStorage, withChatLock };
export { findSearchMatchInChat, createSearchRegex };
export { BookmarkBookIcon };
export { PaperclipIcon };
export { PencilLineIcon };
export { PlusIcon };
export { RefreshIcon };
export { EqualsIcon };
export { MagicWandIcon };
export { APP_VERSION };
export {
  saveBlob,
  getBlob,
  getBlobAsDataURL,
  deleteBlob,
  getBlobAsFile,
  getBlobObjectURL,
  getAllBlobIDs,
};
export { createMessageBlock, BLOCK_SOURCE };
export {
  recordBlobUploadOnChat,
  collectSyncedBlobs,
  listMessageEntries,
  collectLocalBlobAttachments,
};
export {
  MAX_CHATS_PER_DELTA_UPLOAD,
  hashMessages,
  appendRandomHexSuffix,
  MAX_PATCHES_PER_EPOCH,
  isRevisionDerivedFrom,
  MAX_DELTA_UPLOADS_BEFORE_FULL,
  buildChatPatch,
};
export { resolveElevenModelID };
export { fetchPublicUrl };
export { getPluginFunctions };
