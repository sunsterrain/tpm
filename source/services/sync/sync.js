import Cookies from "js-cookie";
import { captureException } from "@sentry/browser";
import { createSyncProgressReporter, parseSyncResponse } from "./SyncResponseParser.js";
import { buildSyncChangeSet } from "../../features/backup/syncChanges.js";
import { exceedsStorageAllowance } from "../../features/attachments/attachmentUploads.js";
import { defaultExportSelections, SYNC_SECTIONS } from "../../features/backup/dataTypes.js";
import { tryParseJson } from "../../shared/utils/data.js";
import ExampleChatData from "../../features/chat/history/ExampleChatData.js";
import { i18n as CoreI18n } from "@lingui/core";
import { deleteAllSyncBases } from "./deleteAllSyncBases.js";
import { prepareChatUploads } from "./prepareChatUploads.js";
import { decodeJwtOrNull } from "../../features/plugins/toolboxHelpers.js";
import { fetchSyncEndpoint } from "../../features/plugins/Toolbox.js";
import { thereErrorSyncingDataMessage } from "./thereErrorSyncingDataMessage.js";
import * as Lodash from "lodash";
import { getLocalStorage } from "../storage/Storage.js";
import { saveSyncBases } from "./saveSyncBases.js";
import { settleChatUploads } from "./settleChatUploads.js";
import { SyncUploadError } from "./Session.js";

import { mergeRemoteChats } from "./mergeRemoteChats.js";
import { applyRemoteItems } from "./applyRemoteItems.js";
import { applyRemoteUserSettings } from "./applyRemoteUserSettings.js";
import { resendItemsMissingOnServer } from "./resendItemsMissingOnServer.js";
import { buildSyncRequest } from "./buildSyncRequest.js";
import { handleSyncErrorResponse } from "./handleSyncErrorResponse.js";
import {
  checkChatUploads,
  markChatsUnsynced,
  markUploadedChatsSynced,
} from "./checkChatUploads.js";

/** Items the server has deleted no longer have to be reported as deleted. */
function clearAcknowledgedDeletions(allData, setters) {
  for (const [dataKey, storageKey, setDeletedIDs] of [
    ["deletedChatIDs", "TM_useDeletedChatIDs", setters.setDeletedChatIDs],
    ["deletedFolderIDs", "TM_useDeletedFolderIDs", setters.setDeletedFolderIDs],
    ["deletedPromptIDs", "TM_useDeletedPromptIDs", setters.setDeletedPromptIDs],
    ["deletedCharacterIDs", "TM_useDeletedCharacterIDs", setters.setDeletedCharacterIDs],
    ["deletedPluginIDs", "TM_useDeletedPluginIDs", setters.setDeletedPluginIDs],
    ["deletedMemoryIDs", "TM_useDeletedMemoryIDs", setters.setDeletedMemoryIDs],
  ]) {
    const changedItems = allData[dataKey];
    if (changedItems?.length) {
      setDeletedIDs(() =>
        Lodash.default.difference(
          tryParseJson(getLocalStorage().getItem(storageKey)) || [],
          changedItems,
        ),
      );
    }
  }
}

/** What the account and storage screens show after a sync. */
function getSyncStats({ syncResponse, syncStats, settingsEnabledMap }) {
  return {
    lastSyncAt: syncResponse.lastSyncAt,
    totalUsageBytes: syncResponse.totalUsageBytes,
    totalKBUsageBytes: syncResponse.totalKBUsageBytes,
    limitUsageBytes: syncResponse.limitUsageBytes,
    isPaid: syncResponse.isPaid,
    apis: syncResponse.apis,
    storageBreakdown: syncResponse.storageBreakdown,
    lastSyncBySections: SYNC_SECTIONS.reduce(
      (accumulator, item) => ({
        ...accumulator,
        [item]: settingsEnabledMap[item]
          ? syncStats?.lastSyncAt
          : syncStats?.lastSyncBySections
            ? syncStats?.lastSyncBySections[item]
            : null,
      }),
      {},
    ),
  };
}

/** Everything that changed on this device since the last sync. */
async function collectLocalChanges({
  exampleChats,
  isOverStorageAllowance,
  lastSyncAt,
  lastSyncBySections,
  resync,
  serverHostConfig,
  settingsEnabledMap,
  userSettings,
}) {
  return buildSyncChangeSet({
    resync,
    settingsEnabledMap,
    lastSyncAt,
    userSettings,
    lastSyncBySections,
    checkIsExampleChat: (chatID) =>
      (exampleChats?.length ? exampleChats : ExampleChatData.chats)
        .map((exampleChat) => exampleChat.chatID)
        .includes(chatID),
    skipAPIKeys:
      serverHostConfig?.managed &&
      !serverHostConfig?.allowGuests &&
      !serverHostConfig?.allowUserAPIKey,
    skipChatUploads: isOverStorageAllowance,
  });
}

export async function sync(context, lastSyncAt, { resync = false, lastSyncBySections } = {}) {
  const {
    scheduleSync,
    handleUploadLocalBlobs,
    exampleChats,
    i18n,
    appliedRemoteSettingsRef,
    eventEmitterRef,
    serverHostConfig,
    setDefaultModelParameters,
    setSyncLoading,
    setProviderSettings,
    setSyncDetails,
    setSyncError,
    setStateUpdateHistory,
    setSyncInitiatedOnDevice,
    setSyncStats,
    setSyncStatus,
    setUserInstalledModelIDs,
    syncSettingsEnabledMap,
    syncStats,
    userSettings,
  } = context;
  let jwtOrNull;
  const cloudToken = Cookies.get("typingmindcloud_token");
  if (!cloudToken) return;
  try {
    jwtOrNull = decodeJwtOrNull(cloudToken);
  } catch (error) {
    console.error("Failed to parse token", error);
    captureException(error, {
      extra: {
        source: "sync-decode-token",
        partsCount: cloudToken.split(".").length,
      },
    });
    return;
  }
  setSyncStatus("started");
  eventEmitterRef.current?.emit("syncStarted");
  const syncProgressReporter = createSyncProgressReporter({
    onProgress: (progress) => eventEmitterRef.current?.emit("syncProgress", progress),
  });
  const isFirstSync = new Date(lastSyncAt).getTime() === 0;
  const settingsEnabledMap = {
    ...defaultExportSelections,
    ...syncSettingsEnabledMap,
  };
  const userID = jwtOrNull?.user?.id;
  const stopWithError = (message) => {
    setSyncError(message);
    setSyncStatus("error");
    setSyncInitiatedOnDevice(true);
    setSyncLoading(false);
  };
  try {
    let allData;
    setSyncLoading(true);
    setSyncError("");
    let blobUploadStatus = null;
    const isOverStorageAllowance = exceedsStorageAllowance(syncStats || {});
    if (settingsEnabledMap.attachments && !isOverStorageAllowance) {
      blobUploadStatus = await handleUploadLocalBlobs();
    }
    try {
      allData = await collectLocalChanges({
        exampleChats,
        isOverStorageAllowance,
        lastSyncAt,
        lastSyncBySections,
        resync,
        serverHostConfig,
        settingsEnabledMap,
        userSettings,
      });
    } catch (error) {
      console.error("fail to get sync data", error);
      captureException(error, {
        extra: {
          source: "sync-get-dataerror",
        },
      });
      setSyncError(
        CoreI18n._({
          id: "rl6b8I" /* Sorry, there has been a problem with the sync data. Open the Console might clarify the iss... */,
        }),
      );
      setSyncStatus("error");
      return;
    }
    if (resync) {
      await deleteAllSyncBases();
    }
    let chatUploads = await prepareChatUploads({
      chats: allData.chats || [],
      epoch: syncStats?.apis?.chatPatch,
      resync,
    });
    if (allData.chats) {
      allData = {
        ...allData,
        ...chatUploads.requestFields,
      };
    }
    allData.supportsUploadAck = true;
    allData.supportsSubscriptionsEndpoint = true;
    if (isFirstSync) {
      allData.includeChatsToDownload = true;
    }
    setSyncDetails((previousRecord) => ({
      unsyncedChats: previousRecord.unsyncedChats,
      pendingChangesCount: allData.changesCount,
      blobUploadStatus,
    }));
    const prepared = await buildSyncRequest({
      allData,
      chatUploads,
      lastSyncAt,
      serverHostConfig,
      syncApis: syncStats?.apis,
      userID,
    });
    ({ allData, chatUploads } = prepared);
    const syncEndpoint = await fetchSyncEndpoint(prepared.request);
    if (syncEndpoint.status >= 400) {
      await handleSyncErrorResponse({
        syncEndpoint,
        userID,
        i18n,
        syncStats,
        setSyncStats,
        stopWithError,
      });
      return;
    }
    if (!syncEndpoint.ok) {
      stopWithError(i18n._(thereErrorSyncingDataMessage));
      return;
    }
    const syncResponse = await parseSyncResponse(syncEndpoint, {
      onItem: syncProgressReporter.onItemReceived,
    });
    if (!syncResponse.lastSyncAt) {
      console.error("lastSyncAt is missing, probably due to interupted request", syncResponse);
      stopWithError("Sync request is interrupted, please try again.");
      return;
    }
    clearAcknowledgedDeletions(allData, context);
    const {
      updatedFolders,
      updatedPrompts,
      updatedChats,
      updatedCharacters,
      updatedPlugins,
      updatedMemories,
      newToken,
      updatedUserSettings,
      updatedHistory,
      checksumMatched,
      checksumServerDiff,
    } = syncResponse;
    const uploadCheck = checkChatUploads({ allData, chatUploads, syncResponse });
    const { ackedChatIDs, chatIDsToSync, retryChatIDs, unackedPatchChatIdSet } = uploadCheck;
    if (newToken) {
      Cookies.set("typingmindcloud_token", newToken, {
        expires: 180,
        sameSite: "lax",
        secure: true,
      });
    }
    syncProgressReporter.onSavingStarted({
      chatsCount: updatedChats?.length || 0,
    });
    await saveSyncBases({
      epoch: syncResponse.apis?.chatPatch,
      updatedChats,
    });
    if (updatedChats && updatedChats.length) {
      await mergeRemoteChats({
        updatedChats,
        chatIDsToSync,
        eventEmitterRef,
        onChatSaved: syncProgressReporter.onChatSaved,
      });
    }
    const syncedChatsCount = await markUploadedChatsSynced({
      uploadedChats: uploadCheck.uploadedChats,
      ackedChatIDs,
      chatIDsToSync,
      updatedChatByID: uploadCheck.updatedChatByID,
      syncedAt: syncResponse.lastSyncAt,
    });
    const { droppedBasesDeleted } = await settleChatUploads({
      chatUploads,
      ackedChatIDs,
      retryChatIDs,
      resync,
    });
    await applyRemoteItems(syncResponse, context);
    if (updatedUserSettings) {
      applyRemoteUserSettings({
        updatedUserSettings,
        updatedHistory,
        userSettings,
        settingsEnabledMap,
        appliedRemoteSettingsRef,
        setDefaultModelParameters,
        setProviderSettings,
        setStateUpdateHistory,
        setUserInstalledModelIDs,
      });
    }
    const unsyncedChats = Array.from(uploadCheck.failedChatReasons, ([chatID, reason]) => ({
      chatID,
      reason,
    }));
    if (resync && chatIDsToSync.size) {
      await markChatsUnsynced(chatIDsToSync);
    }
    setSyncDetails((previousRecord) => ({
      unsyncedChats: Lodash.default.isEqual(previousRecord.unsyncedChats, unsyncedChats)
        ? previousRecord.unsyncedChats
        : unsyncedChats,
      blobUploadStatus,
    }));
    setSyncStats(getSyncStats({ syncResponse, syncStats, settingsEnabledMap }));
    syncProgressReporter.onFinished();
    setSyncStatus("ready");
    setSyncInitiatedOnDevice(true);
    const isBackWithinAllowance = isOverStorageAllowance && !exceedsStorageAllowance(syncResponse);
    const needsFullResend = unackedPatchChatIdSet.size > 0 && droppedBasesDeleted;
    if (isBackWithinAllowance || needsFullResend) {
      scheduleSync();
    }
    const chatsChanged = !!updatedChats?.length || syncedChatsCount > 0;
    setTimeout(() => {
      eventEmitterRef.current?.emit("syncCompleted", {
        chatsChanged,
      });
    }, 100);
    const receivedItemsCount =
      (updatedFolders?.length || 0) +
      (updatedPrompts?.length || 0) +
      (updatedChats?.length || 0) +
      (updatedCharacters?.length || 0) +
      (updatedPlugins?.length || 0) +
      (updatedMemories?.length || 0);
    if (
      receivedItemsCount === 0 &&
      allData.changesCount === 0 &&
      checksumMatched === false &&
      checksumServerDiff
    ) {
      await resendItemsMissingOnServer(checksumServerDiff, context);
    }
  } catch (error) {
    if (error instanceof SyncUploadError) {
      stopWithError(error.message);
      return;
    }
    console.error("sync error", error);
    captureException(error, {
      extra: {
        source: "sync-error",
        userID,
      },
    });
    setSyncError(
      CoreI18n._({
        id: "cNnfG2" /* Sorry, there has been a problem with the sync process. Open the Console might clarify the... */,
      }),
    );
    setSyncStatus("error");
  }
  setSyncLoading(false);
}
