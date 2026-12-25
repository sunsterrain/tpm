import Cookies from "js-cookie";
import { captureException } from "@sentry/browser";
import { uploadChatFile } from "../../features/attachments/attachmentUploads.js";
import { SYNC_CONTENT_ENCODING_HEADER } from "../../shared/constants/ApplicationConstants.js";
import { handleUploadsPatchesEnabled } from "./handleUploadsPatchesEnabled.js";
import { SyncUploadError, UnexpectedUploadError } from "./Session.js";

const gzipText = (text) =>
  new Response(new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"))).blob();

/** Uploads the changed items as a temporary file, for changes that are too large for one request. */
async function uploadSyncBuffer({ allData, gzipSyncBuffer }) {
  const json = JSON.stringify({
    chats: allData.chats,
    folders: allData.folders,
    userPrompts: allData.userPrompts,
    userCharacters: allData.userCharacters,
    plugins: allData.plugins,
    userMemories: allData.userMemories,
  });
  const file = gzipSyncBuffer
    ? new File([await gzipText(json)], "buffer-data.json.gz", {
        type: "application/gzip",
      })
    : new File([json], "buffer-data.json", {
        type: "application/json",
      });
  const { blobKey, error, errorMessage } = await uploadChatFile({
    file,
    saveToUser: false,
    temporary: true,
  });
  if (errorMessage) {
    if (error) throw new SyncUploadError(errorMessage);
    else throw new UnexpectedUploadError("Unexpected error: " + errorMessage);
  }
  return "BLOB_BUFFER/" + blobKey;
}

/** Sends every changed chat as a whole instead of only its changed messages. */
function replacePatchesWithFullChats(chatUploads) {
  const uploads = chatUploads.uploads.map((upload) => ({
    ...upload,
    patch: null,
    messageHashes: undefined,
    baseUploadsSinceFull: 0,
  }));
  return {
    ...chatUploads,
    uploads,
    requestFields: handleUploadsPatchesEnabled({
      uploads,
      patchesEnabled: chatUploads.patchesEnabled,
    }),
  };
}

/**
 * The request for the sync endpoint. Changes that don't fit into one request are uploaded first; the chat uploads and
 * the data that were really sent come back with the request.
 */
export async function buildSyncRequest({
  allData,
  chatUploads,
  lastSyncAt,
  serverHostConfig,
  syncApis,
  userID,
}) {
  const maxSyncPayloadSize = serverHostConfig?.maxSyncPayloadSize || 4e6;
  const gzipUpload = syncApis?.gzipUpload && typeof CompressionStream !== "undefined";
  const gzipSyncBuffer = syncApis?.gzipSyncBuffer && typeof CompressionStream !== "undefined";
  const encodeBody = async (content) => {
    const json = JSON.stringify(content);
    return gzipUpload ? gzipText(json) : json;
  };
  let body = await encodeBody({ allData, lastSyncAt });
  if ((typeof body == "string" ? body.length : body.size) > maxSyncPayloadSize) {
    if (allData.chatPatches?.length) {
      chatUploads = replacePatchesWithFullChats(chatUploads);
      allData = {
        ...allData,
        ...chatUploads.requestFields,
      };
      body = await encodeBody({ allData, lastSyncAt });
    }
    try {
      const syncBufferID = await uploadSyncBuffer({ allData, gzipSyncBuffer });
      body = await encodeBody({
        allData: {
          ...allData,
          chats: [],
          folders: [],
          userPrompts: [],
          userCharacters: [],
          plugins: [],
          userMemories: [],
        },
        syncBufferID,
        lastSyncAt,
      });
    } catch (error) {
      if (error instanceof SyncUploadError) throw error;
      console.error("failed to send buffer", error);
      captureException(error, {
        extra: {
          source: "sync-send-buffer",
          userID,
        },
      });
    }
  }
  return {
    allData,
    chatUploads,
    request: {
      path: "/api/sync-v2/sync",
      init: {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          ...(gzipUpload
            ? {
                [SYNC_CONTENT_ENCODING_HEADER]: "gzip",
                "Content-Encoding": "gzip",
              }
            : {}),
        },
        body,
      },
    },
  };
}
