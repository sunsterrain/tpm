import { getAppStorage, getLocalStorage } from "./Storage.jsx";
import {
  getMessageText,
  normalizeChats,
  tryParseJson,
} from "./ChatUtilities.jsx";
import * as Lodash from "lodash";
import { v4 as uuidv4 } from "uuid";
import { fetchUrl } from "./state/PublicNetworkAddressValidation.jsx";
import { StrokePath } from "./components/ui/StrokePath.jsx";
import { SvgIcon } from "./components/ui/SvgIcon.jsx";
import { searchChats } from "./ChatStorageMembers/searchChats.jsx";
import { scanAllLocalBlobs } from "./ChatStorageMembers/scanAllLocalBlobs.jsx";
import { MagicWandIconSection } from "./ChatStorageSections/MagicWandIconSection.jsx";
import { Text } from "./components/ui/Text.jsx";
function BookmarkBookIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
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
    </SvgIcon>
  );
}
function PaperclipIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <path
          d="M15.758,9.134c-.293-.293-.768-.293-1.061,0l-4.773,4.773c-1.416,1.416-3.887,1.416-5.303,0-.708-.708-1.099-1.65-1.099-2.652s.391-1.943,1.099-2.651L9.57,3.654c.876-.876,2.305-.877,3.183,0,.877,.877,.877,2.305,0,3.182l-4.95,4.95c-.293,.292-.768,.292-1.061,0-.292-.292-.292-.769,0-1.061l4.772-4.773c.293-.293,.293-.768,0-1.061s-.768-.293-1.061,0l-4.772,4.773c-.425,.425-.659,.99-.659,1.591s.234,1.167,.659,1.591c.878,.877,2.306,.877,3.182,0l4.95-4.95c1.461-1.462,1.461-3.841,0-5.303-1.417-1.418-3.889-1.416-5.304,0L3.561,7.543c-.992,.991-1.538,2.31-1.538,3.712s.546,2.721,1.538,3.712c.991,.992,2.31,1.538,3.712,1.538s2.721-.546,3.712-1.538l4.773-4.773c.293-.293,.293-.768,0-1.061Z"
          fill="currentColor"
        />
      </g>
    </SvgIcon>
  );
}
function PencilLineIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="M2.75 15.25C2.75 15.25 6.34901 14.682 7.29601 13.735C8.24301 12.788 14.623 6.40799 14.623 6.40799C15.46 5.57099 15.46 4.21399 14.623 3.37799C13.786 2.54099 12.429 2.54099 11.593 3.37799C11.593 3.37799 5.21301 9.75799 4.26601 10.705C3.31901 11.652 2.75101 15.251 2.75101 15.251L2.75 15.25Z" />
        <StrokePath d="M10 15.25H15.25" />
      </g>
    </SvgIcon>
  );
}
function PlusIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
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
    </SvgIcon>
  );
}
function RefreshIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g fill="currentColor">
        <StrokePath d="M16.25,9c0,4.004-3.246,7.25-7.25,7.25-3.031,0-5.627-1.86-6.71-4.5" />
        <StrokePath d="M1.75,9c0-4.004,3.246-7.25,7.25-7.25,3.031,0,5.627,1.86,6.71,4.5" />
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
    </SvgIcon>
  );
}
function EqualsIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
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
    </SvgIcon>
  );
}
function MagicWandIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <MagicWandIconSection />
    </SvgIcon>
  );
}
const APP_VERSION = "";
const map = new Map();
const saveBlob = async ({ blob, id }) => {
  await getAppStorage().set("BLOB_" + id, blob);
};
const getAllBlobIDs = async () =>
  (await getAppStorage().keys())
    .filter((item) => item.startsWith("BLOB_"))
    .map((item) => item.replace("BLOB_", ""));
const getBlob = async (localBlobID) =>
  await getAppStorage().get("BLOB_" + localBlobID);
const getBlobObjectURL = async (localBlobID) => {
  if (map.has(localBlobID)) return map.get(localBlobID);
  const blob = await getBlob(localBlobID);
  if (!blob) return null;
  const objectUrl = URL.createObjectURL(blob);
  map.set(localBlobID, objectUrl);
  return objectUrl;
};
const getBlobAsDataURL = async (localBlobID) => {
  const blob = await getBlob(localBlobID);
  return blob
    ? new Promise((resolve, reject) => {
        const fileReader = new FileReader();
        fileReader.onloadend = () => resolve(fileReader.result);
        fileReader.onerror = (error) => reject(error);
        fileReader.readAsDataURL(blob);
      })
    : null;
};
const getBlobAsFile = async (localBlobID, metadataName) => {
  const blob = await getBlob(localBlobID);
  return blob
    ? new File([blob], metadataName || `file_${localBlobID}`, {
        type: blob.type,
      })
    : null;
};
const deleteBlob = async (localBlobID) => {
  map.delete(localBlobID);
  await getAppStorage().del("BLOB_" + localBlobID);
};
const BLOCK_SOURCE = {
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
const createSearchRegex = (text) =>
  RegExp(`(${Lodash.default.escapeRegExp(text.trim())})`, "iu");
const matchesPattern = (chatTitle, searchRegex) =>
  chatTitle.search(searchRegex) !== -1;
const withResponseMessages = (message) => [
  message,
  ...(message?.responses || []).flatMap((response) => response?.messages || []),
];
const joinMessageTexts = (items) =>
  items
    .map((item) => getMessageText(item?.content))
    .filter(Boolean)
    .join("\n");
const getMessageText2 = (message) =>
  message?.responses
    ? joinMessageTexts(withResponseMessages(message))
    : getMessageText(message?.content);
const handleFindIndex = (items, searchRegex) =>
  items.findIndex((item) => matchesPattern(getMessageText2(item), searchRegex));
const ChatStorageView = (props, searchRegex) =>
  props.split(searchRegex).map((item, index) =>
    index % 2 == 1 ? (
      <Text tone="blackPlain" fill="yellow" key={index}>
        {item}
      </Text>
    ) : (
      item
    ),
  );
const getChatSearchMatch = (chat, searchRegex) => {
  let matchIndex;
  let excerptStart;
  let excerptEnd;
  let text;
  let suffix;
  const chatTitle = chat.chatTitle || "";
  const matchesPatternResult = matchesPattern(chatTitle, searchRegex);
  const messages = chat.messages || [];
  const callback5Result = handleFindIndex(messages, searchRegex);
  const messageText =
    callback5Result === -1
      ? ((matchedChat) => {
          const filtered = Object.values(
            matchedChat.attachmentRegistry || {},
          ).filter(
            (attachmentRegistry) =>
              attachmentRegistry?.source?.kind !== BLOCK_SOURCE.INTERNAL,
          );
          for (const message of matchedChat.messages || []) {
            for (const message2 of withResponseMessages(message)) {
              if (Array.isArray(message2?.content)) {
                filtered.push(...message2.content);
              }
            }
          }
          return filtered.map((item) => item?.metadata?.name).filter(Boolean);
        })(chat).find((item) => matchesPattern(item, searchRegex))
      : getMessageText2(messages[callback5Result]);
  return matchesPatternResult || messageText !== undefined
    ? {
        title: matchesPatternResult
          ? ChatStorageView(chatTitle, searchRegex)
          : undefined,
        preview:
          messageText === undefined
            ? undefined
            : ChatStorageView(
                ((excerptStart = Math.max(
                  0,
                  (matchIndex = messageText.search(searchRegex)) - 10,
                )),
                (excerptEnd = Math.min(messageText.length, matchIndex + 100)),
                (text = excerptStart > 0 ? "..." : ""),
                (suffix = excerptEnd < messageText.length ? "..." : ""),
                text +
                  messageText.substring(excerptStart, excerptEnd) +
                  suffix),
                searchRegex,
              ),
      }
    : null;
};
const findSearchMatchInChat = (chat, searchRegex) => {
  const messages = chat.messages || [];
  const callback5Result = handleFindIndex(messages, searchRegex);
  return callback5Result === -1
    ? null
    : {
        messageIndex: callback5Result,
        matchedResponseID: (({ message, searchRegex }) => {
          const responses = message.responses || [];
          const handleMatchesPattern = (found) =>
            matchesPattern(
              joinMessageTexts(found?.messages || []),
              searchRegex,
            );
          const found = responses.find(
            (response) => response?.id === message.primaryResponseID,
          );
          if (!(found && handleMatchesPattern(found)))
            return responses.find(handleMatchesPattern);
        })({
          message: messages[callback5Result],
          searchRegex,
        })?.id,
      };
};
const chatLocks = {};
const runWithChatLock = async (chatID, asyncFn) => {
  if (!chatLocks[chatID]) {
    chatLocks[chatID] = {
      queue: [],
      isLocked: false,
    };
  }
  const chatLock = chatLocks[chatID];
  return new Promise((resolve, reject) => {
    chatLock.queue.push({
      asyncFn,
      resolve,
      reject,
    });
    runNextLockedTask(chatID);
  });
};
const runNextLockedTask = async (chatID) => {
  const chatLock = chatLocks[chatID];
  if (!chatLock.isLocked && chatLock.queue.length > 0) {
    const { asyncFn, resolve, reject } = chatLock.queue.shift();
    chatLock.isLocked = true;
    try {
      const asyncFnResult = await asyncFn();
      resolve(asyncFnResult);
    } catch (error) {
      reject(error);
    } finally {
      chatLock.isLocked = false;
      runNextLockedTask(chatID);
    }
  }
};
const listMessageEntries = (chat, { includeHistory = false } = {}) => {
  if (!chat?.messages?.length) return [];
  const items = [];
  const listMessageEntries = (messages, parentPath, messages2, history) => {
    for (let index = 0; index < messages.length; index++) {
      const message = messages[index];
      if (!message) continue;
      const path = [...parentPath, index];
      const history2 = includeHistory
        ? [...history, ...messages.slice(0, index + 1)]
        : undefined;
      items.push({
        message,
        parentArray: messages2,
        path,
        ...(includeHistory && {
          history: history2,
        }),
      });
      if (Array.isArray(message.threads)) {
        message.threads.forEach((thread, index) => {
          if (Array.isArray(thread.messages)) {
            listMessageEntries(
              thread.messages,
              [...path, "threads", index, "messages"],
              thread.messages,
              history2,
            );
          }
        });
      }
      if (Array.isArray(message.responses)) {
        const history2 = includeHistory
          ? [...history, ...messages.slice(0, index)]
          : undefined;
        message.responses.forEach((response, index) => {
          if (Array.isArray(response.messages)) {
            listMessageEntries(
              response.messages,
              [...path, "responses", index, "messages"],
              response.messages,
              history2,
            );
          }
        });
      }
    }
  };
  listMessageEntries(chat.messages, ["messages"], chat.messages, []);
  return items;
};
const listRegistryAttachments = (chat) =>
  Object.entries(chat?.attachmentRegistry || {}).map(
    ([key, attachmentRegistryEntry]) => ({
      attachment: attachmentRegistryEntry,
      path: ["attachmentRegistry", key],
    }),
  );
const collectLocalBlobAttachments = (chat) => {
  const items = listMessageEntries(chat);
  const localBlobAttachments = [];
  listRegistryAttachments(chat).forEach(({ attachment, path }) => {
    if (attachment?.metadata?.localBlobID) {
      localBlobAttachments.push({
        localBlobID: attachment.metadata.localBlobID,
        metadata: attachment.metadata,
        path,
      });
    }
  });
  items.forEach(({ message, path }) => {
    if (Array.isArray(message.content)) {
      message.content.forEach((item, index) => {
        if (item.metadata?.localBlobID) {
          const options = {
            localBlobID: item.metadata.localBlobID,
            metadata: item.metadata,
            path: [...path, "content", index],
            messageUUID: message.uuid,
          };
          if (
            message.role === "tool" &&
            Array.isArray(message.pluginResponse?.data?.content)
          ) {
            const pluginResponseDataContentIndex =
              message.pluginResponse.data.content.findIndex(
                (contentPart) =>
                  contentPart.metadata?.localBlobID ===
                  item.metadata.localBlobID,
              );
            if (pluginResponseDataContentIndex !== -1) {
              options.duplicateBlobPath = [
                ...path,
                "pluginResponse",
                "data",
                "content",
                pluginResponseDataContentIndex,
              ];
            }
          }
          localBlobAttachments.push(options);
        }
      });
    }
    if (Array.isArray(message.metaBlobs)) {
      message.metaBlobs.forEach((metaBlob, index) => {
        if (metaBlob.metadata?.localBlobID) {
          localBlobAttachments.push({
            localBlobID: metaBlob.metadata.localBlobID,
            metadata: metaBlob.metadata,
            path: [...path, "metaBlobs", index],
            messageUUID: message.uuid,
          });
        }
      });
    }
    if (Array.isArray(message.pluginResponse?.data?.cards)) {
      message.pluginResponse.data.cards.forEach((card, index) => {
        if (card.metadata?.localBlobID) {
          localBlobAttachments.push({
            localBlobID: card.metadata.localBlobID,
            path: [...path, "pluginResponse", "data", "cards", index],
          });
        }
      });
    }
    if (Array.isArray(message.threads)) {
      message.threads.forEach((thread, index) => {
        if (Array.isArray(thread.userMessageContent)) {
          thread.userMessageContent.forEach((item, partIndex) => {
            if (item.metadata?.localBlobID) {
              localBlobAttachments.push({
                localBlobID: item.metadata.localBlobID,
                metadata: item.metadata,
                path: [
                  ...path,
                  "threads",
                  index,
                  "userMessageContent",
                  partIndex,
                ],
              });
            }
          });
        }
      });
    }
  });
  return localBlobAttachments;
};
class InvalidBlobPathError extends Error {}
const getTargetAtPath = (chat, duplicateBlobPath) => {
  let chat2 = chat;
  for (let index = 0; index < duplicateBlobPath.length; index++) {
    const duplicateBlobPathEntry = duplicateBlobPath[index];
    if (!chat2?.[duplicateBlobPathEntry])
      throw new InvalidBlobPathError(
        "Invalid blobPath, cannot find target at path:" +
          duplicateBlobPath.slice(0, index + 1),
      );
    chat2 = chat2[duplicateBlobPathEntry];
  }
  return chat2;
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
    callback11Result = getTargetAtPath(chat, blobPath);
  } catch (error) {
    if (error instanceof InvalidBlobPathError) {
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
  const sync = {
    at: new Date(),
    blobID,
    url: blobURL,
  };
  callback11Result.metadata.localBlobID = undefined;
  callback11Result.sync = sync;
  if (Array.isArray(duplicateBlobPath) && duplicateBlobPath.length) {
    const targetAtPath = getTargetAtPath(chat, duplicateBlobPath);
    if (targetAtPath?.metadata?.localBlobID === localBlobID) {
      targetAtPath.metadata.localBlobID = undefined;
      targetAtPath.sync = sync;
    } else if (targetAtPath) {
      console.error(
        "Duplicate path localBlobID mismatch:",
        "path:",
        duplicateBlobPath,
        "expected localBlobID:",
        localBlobID,
        "found:",
        targetAtPath?.metadata?.localBlobID,
      );
    }
  }
  return true;
};
const collectSyncedBlobs = (chat) => {
  const items = listMessageEntries(chat);
  const syncedBlobs = [];
  listRegistryAttachments(chat).forEach(({ attachment, path }) => {
    if (attachment?.sync?.blobID) {
      syncedBlobs.push({
        blobID: attachment.sync.blobID,
        url: attachment.sync.url,
        syncedAt: attachment.sync.at,
        metadata: attachment.metadata,
        path,
      });
    }
  });
  items.forEach(({ message, path }) => {
    if (Array.isArray(message.content)) {
      message.content.forEach((item, index) => {
        if (item.sync?.blobID) {
          syncedBlobs.push({
            blobID: item.sync.blobID,
            url: item.sync.url,
            syncedAt: item.sync.at,
            metadata: item.metadata,
            path: [...path, "content", index],
            messageUUID: message.uuid,
          });
        }
      });
    }
    if (Array.isArray(message.metaBlobs)) {
      message.metaBlobs.forEach((metaBlob, index) => {
        if (metaBlob.sync?.blobID) {
          syncedBlobs.push({
            blobID: metaBlob.sync.blobID,
            url: metaBlob.sync.url,
            syncedAt: metaBlob.sync.at,
            metadata: metaBlob.metadata,
            path: [...path, "metaBlobs", index],
            messageUUID: message.uuid,
          });
        }
      });
    }
    if (Array.isArray(message.pluginResponse?.data?.cards)) {
      message.pluginResponse.data.cards.forEach((card, index) => {
        if (card.sync?.blobID) {
          syncedBlobs.push({
            blobID: card.sync.blobID,
            url: card.sync.url,
            syncedAt: card.sync.at,
            metadata: card.metadata,
            path: [...path, "pluginResponse", "data", "cards", index],
          });
        }
      });
    }
    if (Array.isArray(message.threads)) {
      message.threads.forEach((thread, index) => {
        if (Array.isArray(thread.userMessageContent)) {
          thread.userMessageContent.forEach((item, partIndex) => {
            if (item.sync?.blobID) {
              syncedBlobs.push({
                blobID: item.sync.blobID,
                url: item.sync.url,
                syncedAt: item.sync.at,
                metadata: item.metadata,
                path: [
                  ...path,
                  "threads",
                  index,
                  "userMessageContent",
                  partIndex,
                ],
              });
            }
          });
        }
      });
    }
  });
  return syncedBlobs;
};
const SYNC_BASE_PREFIX = "SYNC_BASE_";
const SYNC_EPOCH_REGEX = /^[A-Za-z0-9_-]{1,24}$/;
const getSyncBaseKey = (chatID) => SYNC_BASE_PREFIX + chatID;
const isValidSyncEpoch = (text) =>
  typeof text == "string" && SYNC_EPOCH_REGEX.test(text);
const hashString = (text) => {
  let number = 0xdeadbeef;
  let secondHash = 0x41c6ce57;
  for (let index = 0; index < text.length; index++) {
    const charCode = text.charCodeAt(index);
    number = Math.imul(number ^ charCode, 0x9e3779b1);
    secondHash = Math.imul(secondHash ^ charCode, 0x5f356495);
  }
  number =
    Math.imul(number ^ (number >>> 16), 0x85ebca6b) ^
    Math.imul(secondHash ^ (secondHash >>> 13), 0xc2b2ae35);
  secondHash =
    Math.imul(secondHash ^ (secondHash >>> 16), 0x85ebca6b) ^
    Math.imul(number ^ (number >>> 13), 0xc2b2ae35);
  return 0x100000000 * (2097151 & secondHash) + (number >>> 0);
};
const getJson = (value) => JSON.stringify(value) ?? "null";
const hashValue = (value) => hashString(getJson(value));
const sumLengths = (items) =>
  items.reduce((accumulator, item) => accumulator + item.length + 1, 1);
const getUuid = (entity) =>
  typeof entity?.uuid == "string" ? entity.uuid : null;
const MAX_CHATS_PER_DELTA_UPLOAD = 50;
const MAX_PATCHES_PER_EPOCH = 50;
const MAX_DELTA_UPLOADS_BEFORE_FULL = 50;
const buildChatPatch = ({
  chat,
  baseRevision,
  baseMessageHashes,
  revision,
}) => {
  const mapped = chat.messages.map(getJson);
  const mapped2 = mapped.map(hashString);
  const keepMessages = (({ messageHashes, baseMessageHashes }) => {
    const sharedLength = Math.min(
      messageHashes.length,
      baseMessageHashes.length,
    );
    let count = 0;
    for (
      ;
      count < sharedLength && messageHashes[count] === baseMessageHashes[count];

    )
      count++;
    return count;
  })({
    messageHashes: mapped2,
    baseMessageHashes,
  });
  const length = JSON.stringify({
    ...chat,
    messages: [],
  }).length;
  return {
    chatSize: length + sumLengths(mapped),
    patchSize: length + sumLengths(mapped.slice(keepMessages)) + 256,
    patch: {
      baseRevision,
      revision,
      keepMessages,
      uuidsHash: hashString(JSON.stringify(chat.messages.map(getUuid))),
      chat: {
        ...chat,
        messages: chat.messages.slice(keepMessages),
      },
    },
    messageHashes: mapped2,
  };
};
const hashMessages = (items) => items.map(hashValue);
const isRevisionDerivedFrom = (text, epoch) =>
  isValidSyncEpoch(epoch) &&
  typeof text == "string" &&
  text.length <= 48 &&
  text.length > epoch.length + 1 &&
  text.startsWith(epoch + ".");
const appendRandomHexSuffix = (epoch) => {
  const joined = Array.from(
    crypto.getRandomValues(new Uint8Array(11)),
    (item) => item.toString(16).padStart(2, "0"),
  ).join("");
  return `${epoch}.${joined}`;
};
const withNavigatorLock = async (lockName, asyncFn) =>
  window.navigator.locks
    ? await window.navigator.locks.request(lockName, asyncFn)
    : await runWithChatLock(lockName, asyncFn);
const withChatLock = (chatID, asyncFn) =>
  withNavigatorLock("CHAT_" + chatID, asyncFn);
const chatStorage = new (class {
  getAllChatIDs = async () =>
    (await getAppStorage().keys())
      .filter((item) => item.startsWith("CHAT_"))
      .map((item) => item.replace("CHAT_", ""));
  searchChats = (...args) => searchChats.call(this, ...args);
  getAllChatData = async () => {
    const items = await this.getAllChatIDs();
    return (
      await getAppStorage().getMany(items.map((item) => "CHAT_" + item))
    ).filter(Boolean);
  };
  getAllChats = async ({ withArchived = false } = {}) => {
    const allChatData = await this.getAllChatData();
    const filtered = normalizeChats(allChatData).filter(
      (chat) => !!withArchived || !chat.archivedAt,
    );
    return Lodash.default.sortBy(filtered, (chat) => -chat.createdAt);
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
  getChatData = async (chatID) => await getAppStorage().get("CHAT_" + chatID);
  getChatDataWithLock = async (chatID, readChat) =>
    await withChatLock(chatID, async () =>
      readChat(await this.getChatData(chatID)),
    );
  bulkUpdateChatFields = async (updatesByChatID) => {
    const result = {};
    for (const [key, update] of Object.entries(updatesByChatID))
      await withChatLock(key, async () => {
        const storedChat = await getAppStorage().get("CHAT_" + key);
        if (!storedChat) return;
        const callback7Result =
          typeof update == "function" ? await update(storedChat) : update;
        const options = {
          ...storedChat,
          ...callback7Result,
        };
        await getAppStorage().set("CHAT_" + key, options);
        result[key] = options;
      });
    return result;
  };
  getChatTags = async () => {};
  deleteChatsByIDs = async (items) => {
    const results = await Promise.all(
      items.map((item) => getAppStorage().del("CHAT_" + item)),
    );
    await this.deleteSyncBases(items).catch((error) =>
      console.error("Failed to delete the sync bases of chats", error),
    );
    return results;
  };
  getSyncBases = async (items) => {
    if (!items.length) return {};
    const storedBases = await getAppStorage().getMany(
      items.map(getSyncBaseKey),
    );
    return Object.fromEntries(
      items.map((item, index) => [item, storedBases[index] || null]),
    );
  };
  setSyncBases = async (syncBases) => {
    const entries = Object.entries(syncBases);
    if (entries.length) {
      await getAppStorage().setMany(
        entries.map(([chatID, syncBase]) => [getSyncBaseKey(chatID), syncBase]),
      );
    }
  };
  deleteSyncBases = async (items) => {
    if (items.length) {
      await getAppStorage().delMany(items.map(getSyncBaseKey));
    }
  };
  deleteAllSyncBases = async () => {
    const filtered = (await getAppStorage().keys()).filter((item) =>
      String(item).startsWith(SYNC_BASE_PREFIX),
    );
    if (filtered.length) {
      await getAppStorage().delMany(filtered);
    }
  };
  getChatsByIDs = async (items) =>
    (await getAppStorage().getMany(items.map((item) => "CHAT_" + item))).filter(
      Boolean,
    );
  scanAllChats = async (visit) => {
    for (const chatID of await this.getAllChatIDs()) {
      const chatData = await this.getChatData(chatID);
      if (chatData) {
        await visit(chatData);
      }
    }
  };
  getAllAgents = async () =>
    (await getAppStorage().get("TM_useUserCharacters")) || [];
  bulkUpdateAgents = async (updatesByID) => {
    const mapped = (await this.getAllAgents()).map((agent) => {
      const update = updatesByID[agent.id];
      return update
        ? {
            ...agent,
            ...update,
          }
        : agent;
    });
    await getAppStorage().set("TM_useUserCharacters", mapped);
  };
  scanAllAgents = async (visit) => {
    for (const userCharacter of (await getAppStorage().get(
      "TM_useUserCharacters",
    )) || [])
      await visit(userCharacter);
  };
  scanAllProjects = async (visit) => {
    for (const item of tryParseJson(
      getLocalStorage().getItem("TM_useFolderList"),
    ) || [])
      await visit(item);
  };
  scanDraftLocalBlobs = async (visit) => {
    const drafts = tryParseJson(
      getLocalStorage().getItem("TM_useDraftContent"),
    );
    if (drafts && typeof drafts == "object") {
      for (const [chatID, draft] of Object.entries(drafts)) {
        for (const attachmentFile of Array.isArray(draft?.attachmentFiles)
          ? draft.attachmentFiles
          : []) {
          if (attachmentFile.metadata?.localBlobID) {
            await visit({
              source: "blob_source_draft",
              chat: {
                id: chatID,
                chatID,
              },
              localBlobID: attachmentFile.metadata.localBlobID,
              metadata: attachmentFile.metadata,
              blobLocationDescription: `Draft ${chatID}`,
            });
          }
        }
      }
    }
  };
  getAllInstalledPlugins = async () =>
    (await getAppStorage().get("TM_useInstalledPlugins")) || [];
  bulkUpdateInstalledPlugins = async (updatesByUUID) => {
    const mapped = (await this.getAllInstalledPlugins()).map(
      (installedPlugin) => {
        const update = updatesByUUID[installedPlugin.uuid];
        return update
          ? {
              ...installedPlugin,
              ...update,
            }
          : installedPlugin;
      },
    );
    await getAppStorage().set("TM_useInstalledPlugins", mapped);
  };
  scanAllInstalledPlugins = async (visit) => {
    for (const installedPlugin of await this.getAllInstalledPlugins())
      await visit(installedPlugin);
  };
  scanAllLocalBlobs = (visitBlob) => scanAllLocalBlobs.call(this, visitBlob);
  cleanupZombieBlobs = async () => {
    const allBlobIDs = await getAllBlobIDs();
    const set = new Set();
    for (const item of (await this.scanAllLocalBlobs(
      async ({ localBlobID }) => {
        set.add(localBlobID);
      },
    ),
    allBlobIDs)) {
      if (!set.has(item)) {
        console.debug("Deleting zombie blob:", item);
        await deleteBlob(item);
      }
    }
  };
})();
const DEFAULT_ELEVEN_MODEL_ID = "eleven_flash_v2";
const LEGACY_ELEVEN_MODEL_IDS = {
  eleven_monolingual_v1: DEFAULT_ELEVEN_MODEL_ID,
  eleven_multilingual_v1: "eleven_multilingual_v2",
};
function resolveElevenModelID(elevenModelID) {
  return elevenModelID
    ? (LEGACY_ELEVEN_MODEL_IDS[elevenModelID] ?? elevenModelID)
    : DEFAULT_ELEVEN_MODEL_ID;
}
const handleFetchFnUrl = async ({ fetchFn, url, options, timeout }) => {
  const abortController = new AbortController();
  const setTimeoutResult = setTimeout(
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
async function fetchWithTimeout(url, requestOptions, timeout = 7e3) {
  return await handleFetchFnUrl({
    fetchFn: fetch,
    url,
    options: requestOptions,
    timeout,
  });
}
const fetchPublicUrl = ({ url, options, timeout }) =>
  handleFetchFnUrl({
    fetchFn: fetchUrl,
    url,
    options,
    timeout,
  });
const IS_SELF_HOSTED_BUILD = false;
const getPluginFunctions = (pluginFunction) => {
  if (!pluginFunction) return [];
  const isMissing = !pluginFunction.implementationType;
  return [
    ...((pluginFunction.pluginFunctions || []).find(
      (pluginFunction) => pluginFunction.id === "LEGACY_DEFAULT_FUNCTION",
    ) || isMissing
      ? []
      : [
          {
            id: "LEGACY_DEFAULT_FUNCTION",
            name: pluginFunction.openaiSpec?.name || "Default",
            implementationType:
              pluginFunction.implementationType || "javascript",
            openaiSpec: pluginFunction.openaiSpec,
            code: pluginFunction.code || "",
            networkAccess: pluginFunction.networkAccess,
            httpAction: pluginFunction.httpAction,
            mcpDetails: pluginFunction.mcpDetails,
            outputType: pluginFunction.outputType || "respond_to_ai",
          },
        ]),
    ...(pluginFunction.pluginFunctions || []),
  ];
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
export { getChatSearchMatch };
export { IS_SELF_HOSTED_BUILD };
export { DEFAULT_ELEVEN_MODEL_ID };
export { fetchWithTimeout };
export { isValidSyncEpoch };
