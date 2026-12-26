import { getChatId } from "./getChatId.ts";
import { buildChatUploadFields } from "./buildChatUploadFields.ts";
import {
  chatStorage,
  isValidSyncEpoch,
  appendRandomHexSuffix,
  MAX_PATCHES_PER_EPOCH,
  isRevisionDerivedFrom,
  MAX_DELTA_UPLOADS_BEFORE_FULL,
  buildChatPatch,
} from "../storage/ChatStorage.ts";
import type { Chat } from "../../shared/types";

function tryBuildChatPatch({
  chat,
  base,
  epoch,
  revision,
}: {
  chat: Chat;
  base: any;
  epoch: string;
  revision: string;
}) {
  if (
    !(
      base &&
      isRevisionDerivedFrom(base.revision, epoch) &&
      Array.isArray(base.messageHashes) &&
      Number.isInteger(base.uploadsSinceFull) &&
      base.uploadsSinceFull < MAX_DELTA_UPLOADS_BEFORE_FULL &&
      Array.isArray(chat.messages)
    )
  )
    return null;
  try {
    const { patch, messageHashes, patchSize, chatSize } = buildChatPatch({
      chat,
      baseRevision: base.revision,
      baseMessageHashes: base.messageHashes,
      revision,
    });
    if (patchSize >= 0.5 * chatSize) return null;
    return {
      patch,
      messageHashes,
    };
  } catch (error) {
    console.error("Failed to build a chat patch", getChatId(chat), error);
    return null;
  }
}

export const prepareChatUploads = async ({
  chats,
  epoch,
  resync,
}: {
  chats: Chat[];
  epoch: string;
  resync: boolean;
}) => {
  const patchesEnabled = isValidSyncEpoch(epoch);
  if (!patchesEnabled) {
    const fullUploads = chats.map((chat: Chat) => ({
      chat,
      chatID: getChatId(chat),
      revision: null,
      patch: null,
      baseUploadsSinceFull: 0,
    }));
    return {
      uploads: fullUploads,
      patchesEnabled,
      requestFields: buildChatUploadFields({
        uploads: fullUploads,
        patchesEnabled,
      }),
    };
  }
  const options = resync
    ? {}
    : await chatStorage.getSyncBases(chats.map(getChatId)).catch((error) => {
        console.error("Failed to read the chats sync bases", error);
        return {};
      });
  let count = 0;
  const chatUploads = chats.map((chat: Chat) => {
    const chatId = getChatId(chat);
    const option = options[chatId];
    const uniqueSuffix = appendRandomHexSuffix(epoch);
    const upload =
      count < MAX_PATCHES_PER_EPOCH
        ? tryBuildChatPatch({
            chat,
            base: option,
            epoch,
            revision: uniqueSuffix,
          })
        : null;
    if (upload) {
      count++;
    }
    return {
      chat,
      chatID: chatId,
      revision: uniqueSuffix,
      patch: upload?.patch || null,
      messageHashes: upload?.messageHashes,
      baseUploadsSinceFull: upload ? option.uploadsSinceFull : 0,
    };
  });
  return {
    uploads: chatUploads,
    patchesEnabled,
    requestFields: buildChatUploadFields({
      uploads: chatUploads,
      patchesEnabled,
    }),
  };
};
