import Cookies from "js-cookie";
import { captureException, metrics } from "@sentry/browser";
import {
  createSyncProgressReporter,
  parseSyncResponse,
} from "./SyncResponseParser.js";
import {
  buildSyncChangeSet,
  collectMatchingResourceIds,
} from "../../features/backup/syncChanges.js";
import {
  exceedsStorageAllowance,
  uploadChatFile,
} from "../../features/attachments/attachmentUploads.js";
import { clearAllStorageEntries } from "../storage/legacyStorage.js";
import { roundTokenUsage } from "../../features/chat/generation/tokenUsageHelpers.js";
import {
  defaultExportSelections,
  SYNC_SECTIONS,
} from "../../features/backup/dataTypes.js";
import { tryParseJson } from "../../shared/utils/data.js";
import ExampleChatData from "../../features/chat/history/ExampleChatData.js";
import { i18n as CoreI18n } from "@lingui/core";
import { deleteAllSyncBases } from "./deleteAllSyncBases.js";
import { prepareChatUploads } from "./prepareChatUploads.js";
import { handleUploadsPatchesEnabled } from "./handleUploadsPatchesEnabled.js";
import { decodeJwtOrNull } from "../../features/plugins/toolboxHelpers.js";
import { fetchSyncEndpoint } from "../../features/plugins/Toolbox.js";
import { SYNC_CONTENT_ENCODING_HEADER } from "../../shared/constants/ApplicationConstants.js";
import { thisSyncTooMuchDataToMessage } from "./thisSyncTooMuchDataToMessage.js";
import { thereErrorSyncingDataMessage } from "./thereErrorSyncingDataMessage.js";
import * as Lodash from "lodash";
import { getLocalStorage, getAppStorage } from "../storage/Storage.js";
import { getUnackedPatchChatIds } from "./getUnackedPatchChatIds.js";
import { saveSyncBases } from "./saveSyncBases.js";
import { mergeMessages } from "./mergeMessages.js";
import { compareChatsForSync } from "./compareChatsForSync.js";
import { logResolvedChatConflict } from "./logResolvedChatConflict.js";
import { withChatLock, chatStorage } from "../storage/ChatStorage.jsx";
import { settleChatUploads } from "./settleChatUploads.js";
import { SyncUploadError, UnexpectedUploadError } from "./Session.js";

function getRemoteChat({ remoteChat, localChat }) {
  const matches = localChat.syncedAt === null;
  const localChat2 = matches ? localChat : remoteChat;
  const remoteChat2 = matches ? remoteChat : localChat;
  const result = {
    ...localChat2,
  };
  if (!matches) {
    const { resolvedMessages } = mergeMessages({
      remoteMessages: remoteChat.messages || [],
      localMessages: localChat.messages || [],
      deletedMessageUUIDs: remoteChat.syncMetadata?.deletedMessageUUIDs || [],
      deletedResponseIDs: remoteChat.syncMetadata?.deletedResponseIDs || [],
    });
    result.messages = resolvedMessages;
  }
  const deletedAttachmentIDs = new Set([
    ...(localChat2.syncMetadata?.deletedAttachmentIDs || []),
    ...(remoteChat2.syncMetadata?.deletedAttachmentIDs || []),
  ]);
  if (localChat2.attachmentRegistry || remoteChat2.attachmentRegistry) {
    const attachmentRegistry = {
      ...remoteChat2.attachmentRegistry,
    };
    for (const [key, attachmentRegistryEntry] of Object.entries(
      localChat2.attachmentRegistry || {},
    )) {
      if (!attachmentRegistry[key]?.sync || attachmentRegistryEntry.sync) {
        attachmentRegistry[key] = attachmentRegistryEntry;
      }
    }
    for (const item of deletedAttachmentIDs) delete attachmentRegistry[item];
    result.attachmentRegistry = attachmentRegistry;
  }
  if (deletedAttachmentIDs.size) {
    result.syncMetadata = {
      ...localChat2.syncMetadata,
      deletedAttachmentIDs: [...deletedAttachmentIDs].slice(-100),
    };
  }
  return result;
}

export async function sync(
  {
    setUserPrompts,
    scheduleSync,
    handleUploadLocalBlobs,
    setUserCharacters,
    setInstalledPlugins,
    deletedCharacterIDs,
    deletedMemoryIDs,
    deletedPluginIDs,
    deletedPromptIDs,
    exampleChats,
    i18n,
    appliedRemoteSettingsRef,
    eventEmitterRef,
    serverHostConfig,
    setDefaultModelParameters,
    setDeletedCharacterIDs,
    setDeletedChatIDs,
    setDeletedFolderIDs,
    setDeletedMemoryIDs,
    setDeletedPluginIDs,
    setDeletedPromptIDs,
    setSyncLoading,
    setFolderList,
    setProviderSettings,
    setRecord,
    setState,
    setStateUpdateHistory,
    setSyncInitiatedOnDevice,
    setSyncStats,
    setSyncStatus,
    setUserInstalledModelIDs,
    setUserMemories,
    syncSettingsEnabledMap,
    syncStats,
    userSettings,
  },
  lastSyncAt,
  { resync = false, lastSyncBySections } = {},
) {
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
    onProgress: (progress) =>
      eventEmitterRef.current?.emit("syncProgress", progress),
  });
  const matches = new Date(lastSyncAt).getTime() === 0;
  const settingsEnabledMap = {
    ...defaultExportSelections,
    ...syncSettingsEnabledMap,
  };
  try {
    let allData;
    setSyncLoading(true);
    setState("");
    let blobUploadStatus = null;
    const exceedsStorageAllowanceResult = exceedsStorageAllowance(
      syncStats || {},
    );
    if (settingsEnabledMap.attachments && !exceedsStorageAllowanceResult) {
      blobUploadStatus = await handleUploadLocalBlobs();
    }
    try {
      allData = await buildSyncChangeSet({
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
        skipChatUploads: exceedsStorageAllowanceResult,
      });
    } catch (error) {
      console.error("fail to get sync data", error);
      captureException(error, {
        extra: {
          source: "sync-get-dataerror",
        },
      });
      setState(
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
    if (matches) {
      allData.includeChatsToDownload = true;
    }
    setRecord((previousRecord) => ({
      unsyncedChats: previousRecord.unsyncedChats,
      pendingChangesCount: allData.changesCount,
      blobUploadStatus,
    }));
    const maxSyncPayloadSize = serverHostConfig?.maxSyncPayloadSize || 4e6;
    const gzipUpload =
      syncStats?.apis?.gzipUpload && typeof CompressionStream !== "undefined";
    const gzipSyncBuffer =
      syncStats?.apis?.gzipSyncBuffer &&
      typeof CompressionStream !== "undefined";
    const getBlob = (json) =>
      new Response(
        new Blob([json]).stream().pipeThrough(new CompressionStream("gzip")),
      ).blob();
    const getBlob2 = async (json) => (gzipUpload ? getBlob(json) : json);
    async function uploadSyncBuffer() {
      const json = JSON.stringify({
        chats: allData.chats,
        folders: allData.folders,
        userPrompts: allData.userPrompts,
        userCharacters: allData.userCharacters,
        plugins: allData.plugins,
        userMemories: allData.userMemories,
      });
      const file = gzipSyncBuffer
        ? new File([await getBlob(json)], "buffer-data.json.gz", {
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
        else
          throw new UnexpectedUploadError("Unexpected error: " + errorMessage);
      }
      return "BLOB_BUFFER/" + blobKey;
    }
    let callback16Result = await getBlob2(
      JSON.stringify({
        allData,
        lastSyncAt,
      }),
    );
    const callback16Result2 = callback16Result;
    if (
      (typeof callback16Result2 == "string"
        ? callback16Result2.length
        : callback16Result2.size) > maxSyncPayloadSize
    ) {
      if (allData.chatPatches?.length) {
        var epochResult;
        epochResult = chatUploads;
        const uploads = epochResult.uploads.map((upload) => ({
          ...upload,
          patch: null,
          messageHashes: undefined,
          baseUploadsSinceFull: 0,
        }));
        chatUploads = {
          ...epochResult,
          uploads,
          requestFields: handleUploadsPatchesEnabled({
            uploads,
            patchesEnabled: epochResult.patchesEnabled,
          }),
        };
        allData = {
          ...allData,
          ...chatUploads.requestFields,
        };
        callback16Result = await getBlob2(
          JSON.stringify({
            allData,
            lastSyncAt,
          }),
        );
      }
      try {
        const uploadSyncBufferResult = await uploadSyncBuffer();
        callback16Result = await getBlob2(
          JSON.stringify({
            allData: {
              ...allData,
              chats: [],
              folders: [],
              userPrompts: [],
              userCharacters: [],
              plugins: [],
              userMemories: [],
            },
            syncBufferID: uploadSyncBufferResult,
            lastSyncAt,
          }),
        );
      } catch (error) {
        if (error instanceof SyncUploadError) {
          setState(error.message);
          setSyncStatus("error");
          setSyncInitiatedOnDevice(true);
          setSyncLoading(false);
          return;
        }
        console.error("failed to send buffer", error);
        captureException(error, {
          extra: {
            source: "sync-send-buffer",
            userID: jwtOrNull?.user?.id,
          },
        });
      }
    }
    const syncEndpoint = await fetchSyncEndpoint({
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
        body: callback16Result,
      },
    });
    if (syncEndpoint.status >= 400) {
      let responseData;
      if (syncEndpoint.status === 503) {
        setState(
          "Sorry, cloud sync is temporarily disabled. We will resume cloud sync service as soon as possible. Sorry for the inconvenience.",
        );
        setSyncStatus("error");
        setSyncInitiatedOnDevice(true);
        setSyncLoading(false);
        return;
      }
      try {
        responseData = await syncEndpoint.clone().json();
      } catch (error) {
        try {
          const responseText = await syncEndpoint.clone().text();
          console.error("failed to parse json, text=", responseText);
          captureException(Error("Sync Response Error"), {
            extra: {
              source: "sync-error-response",
              responseText,
              userID: jwtOrNull?.user?.id,
            },
          });
        } catch (error) {
          console.error("failed to parse response as text", error);
        }
      }
      if (responseData?.code === "session_revoked_delete_all_data") {
        Cookies.remove("org_token");
        Cookies.remove("typingmindcloud_token");
        window.localStorage.clear();
        await clearAllStorageEntries();
        window.alert("Your session has expired. Please log in again.");
        window.location.reload();
        return;
      }
      if (
        syncEndpoint.status === 413 ||
        responseData?.error === "sync_payload_too_large"
      ) {
        setState(i18n._(thisSyncTooMuchDataToMessage));
      } else {
        setState(
          responseData?.userMessage || i18n._(thereErrorSyncingDataMessage),
        );
      }
      setSyncStatus("error");
      setSyncInitiatedOnDevice(true);
      setSyncLoading(false);
      if (responseData?.syncStats) {
        setSyncStats({
          ...responseData.syncStats,
          lastSyncAt: syncStats?.lastSyncAt,
          lastSyncBySections: syncStats?.lastSyncBySections,
        });
      }
      return;
    }
    if (!syncEndpoint.ok) {
      setState(i18n._(thereErrorSyncingDataMessage));
      setSyncStatus("error");
      setSyncInitiatedOnDevice(true);
      setSyncLoading(false);
      return;
    }
    const syncResponse = await parseSyncResponse(syncEndpoint, {
      onItem: syncProgressReporter.onItemReceived,
    });
    if (!syncResponse.lastSyncAt) {
      console.error(
        "lastSyncAt is missing, probably due to interupted request",
        syncResponse,
      );
      setState("Sync request is interrupted, please try again.");
      setSyncStatus("error");
      setSyncInitiatedOnDevice(true);
      setSyncLoading(false);
      return;
    }
    for (const [dataKey, storageKey, setDeletedIDs] of [
      ["deletedChatIDs", "TM_useDeletedChatIDs", setDeletedChatIDs],
      ["deletedFolderIDs", "TM_useDeletedFolderIDs", setDeletedFolderIDs],
      ["deletedPromptIDs", "TM_useDeletedPromptIDs", setDeletedPromptIDs],
      [
        "deletedCharacterIDs",
        "TM_useDeletedCharacterIDs",
        setDeletedCharacterIDs,
      ],
      ["deletedPluginIDs", "TM_useDeletedPluginIDs", setDeletedPluginIDs],
      ["deletedMemoryIDs", "TM_useDeletedMemoryIDs", setDeletedMemoryIDs],
    ]) {
      const list = allData[dataKey];
      if (list?.length) {
        setDeletedIDs(() =>
          Lodash.default.difference(
            tryParseJson(getLocalStorage().getItem(storageKey)) || [],
            list,
          ),
        );
      }
    }
    const {
      updatedFolders,
      updatedPrompts,
      updatedChats,
      updatedCharacters,
      updatedPlugins,
      updatedMemories,
      processedChatIDs,
      newToken,
      updatedUserSettings,
      updatedHistory,
      checksumMatched,
      checksumServerDiff,
    } = syncResponse;
    const el = new Map([
      ...[
        ...(allData.failedChatIDs || []),
        ...(syncResponse.failedChatIDs || []),
      ].map((item) => [item, "save_failed"]),
      ...[
        ...(allData.ignoredChatIDs || []),
        ...(syncResponse.ignoredChatIDs || []),
      ].map((item) => [item, "too_large"]),
    ]);
    const updatedChatByID = new Map(
      (updatedChats || []).map((updatedChat) => [
        updatedChat.data?.chatID || updatedChat.data?.id,
        updatedChat,
      ]),
    );
    const ackedChatIDs = new Set(processedChatIDs || []);
    const retryChatIDs = new Set(syncResponse.retryChatIDs || []);
    const items = [];
    const mapped = chatUploads.uploads.map((upload) => upload.chat);
    const unackedPatchChatIdSet = new Set(
      getUnackedPatchChatIds({
        chatUploads,
        ackedChatIDs,
        retryChatIDs,
      }),
    );
    for (const item of mapped) {
      const chatID = item.chatID || item.id;
      const knownChat = updatedChatByID.get(chatID);
      if (
        !(
          knownChat?.deletedAt ||
          ackedChatIDs.has(chatID) ||
          unackedPatchChatIdSet.has(chatID)
        )
      ) {
        items.push(chatID);
        if (!(el.has(chatID) || retryChatIDs.has(chatID))) {
          el.set(chatID, "save_failed");
        }
      }
    }
    for (const [knownChatID, knownChatInfo] of updatedChatByID) {
      if (knownChatInfo.deletedAt) {
        el.delete(knownChatID);
      }
    }
    const chatIDsToSync = new Set([
      ...el.keys(),
      ...retryChatIDs,
      ...unackedPatchChatIdSet,
    ]);
    if (items.length) {
      console.warn(
        "Some chats were not processed by the server during sync.",
        items,
      );
      metrics.count("unprocessed_chats_sync", items.length);
    }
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
      const mapped = updatedChats.map((updatedChat) => ({
        ...updatedChat.data,
        deletedAt: updatedChat.deletedAt,
      }));
      const mergeRemoteChat = async (remoteChat) => {
        const chatStorageKey = "CHAT_" + remoteChat.chatID;
        if (remoteChat.deletedAt) {
          await getAppStorage().del(chatStorageKey);
          return;
        }
        if (chatIDsToSync.has(remoteChat.chatID || remoteChat.id)) return;
        const localChat = await getAppStorage().get(chatStorageKey);
        if (!localChat) {
          await getAppStorage().set(chatStorageKey, remoteChat);
          return;
        }
        const matches = localChat.syncedAt === null;
        if (matches) {
          if (
            localChat.folderID === undefined &&
            remoteChat.folderID !== undefined
          ) {
            localChat.folderID = remoteChat.folderID;
          }
          remoteChat.tokenUsage = roundTokenUsage(remoteChat.tokenUsage);
          localChat.tokenUsage = roundTokenUsage(localChat.tokenUsage);
        }
        const remoteChat2 = getRemoteChat({
          remoteChat,
          localChat,
        });
        const { equal } = compareChatsForSync(remoteChat, remoteChat2);
        if (!equal) {
          logResolvedChatConflict(remoteChat, remoteChat2).catch(console.error);
        }
        await getAppStorage().set(chatStorageKey, {
          ...remoteChat2,
          syncedAt: equal ? remoteChat.syncedAt : null,
        });
        if (!matches) {
          eventEmitterRef.current?.emit("syncChatUpdated", remoteChat.id);
        }
      };
      await Promise.all(
        mapped
          .map((item) => withChatLock(item.chatID, () => mergeRemoteChat(item)))
          .map((item) => item.then(syncProgressReporter.onChatSaved)),
      );
    }
    const filtered = mapped.filter(
      (item) =>
        ackedChatIDs.has(item.chatID || item.id) &&
        !chatIDsToSync.has(item.chatID || item.id) &&
        !updatedChatByID.has(item.chatID || item.id),
    );
    if (filtered.length) {
      await chatStorage.bulkUpdateChatFields(
        Object.fromEntries(
          filtered.map((item) => [
            item.chatID || item.id,
            (remoteChat) => {
              const { equal } = compareChatsForSync(item, remoteChat);
              return equal
                ? {
                    syncedAt: syncResponse.lastSyncAt,
                  }
                : {
                    syncedAt: null,
                  };
            },
          ]),
        ),
      );
    }
    const { droppedBasesDeleted } = await settleChatUploads({
      chatUploads,
      ackedChatIDs,
      retryChatIDs,
      resync,
    });
    if (updatedFolders && updatedFolders.length) {
      const storedFolders =
        tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
      const mergedFolders = [
        ...updatedFolders.map((updatedFolder) => ({
          ...updatedFolder.data,
          deletedAt: updatedFolder.deletedAt,
        })),
        ...storedFolders,
      ];
      const tryParseJsonResult =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedFolderIDs")) || [];
      const mapped = mergedFolders
        .filter(
          (mergedFolder, index, list) =>
            index === list.findIndex((folder) => folder.id === mergedFolder.id),
        )
        .filter((mergedFolder) => !mergedFolder.deletedAt)
        .filter(
          (mergedFolder) => tryParseJsonResult.indexOf(mergedFolder.id) === -1,
        )
        .map((mergedFolder) => ({
          ...mergedFolder,
          chatIDs: undefined,
        }));
      mapped.sort((left, right) => left.order - right.order);
      setFolderList(mapped);
    }
    if (updatedPrompts && updatedPrompts.length) {
      await setUserPrompts((previousPrompts) =>
        [
          ...updatedPrompts.map((updatedPrompt) => ({
            ...updatedPrompt.data,
            deletedAt: updatedPrompt.deletedAt,
          })),
          ...previousPrompts,
        ]
          .filter(
            (item, index, list) =>
              index === list.findIndex((prompt) => prompt.id === item.id),
          )
          .filter((item) => !item.deletedAt)
          .filter((item) => deletedPromptIDs.indexOf(item.id) === -1),
      );
    }
    if (updatedCharacters && updatedCharacters.length) {
      await setUserCharacters((previousUserCharacters) =>
        [
          ...updatedCharacters.map((updatedCharacter) => ({
            ...updatedCharacter.data,
            deletedAt: updatedCharacter.deletedAt,
          })),
          ...previousUserCharacters,
        ]
          .filter(
            (item, index, list) =>
              index === list.findIndex((character) => character.id === item.id),
          )
          .filter((item) => !item.deletedAt)
          .filter((item) => deletedCharacterIDs.indexOf(item.id) === -1),
      );
    }
    if (updatedPlugins && updatedPlugins.length) {
      await setInstalledPlugins((previousInstalledPlugins) =>
        [
          ...updatedPlugins.map((updatedPlugin) => ({
            ...updatedPlugin.data,
            deletedAt: updatedPlugin.deletedAt,
          })),
          ...previousInstalledPlugins,
        ]
          .filter(
            (item, index, list) =>
              index === list.findIndex((plugin) => plugin.uuid === item.uuid),
          )
          .filter((item) => !item.deletedAt)
          .filter((item) => deletedPluginIDs.indexOf(item.uuid) === -1),
      );
    }
    if (updatedMemories && updatedMemories.length) {
      await setUserMemories((previousUserMemories) => {
        const previousUserMemories2 = Array.isArray(previousUserMemories)
          ? previousUserMemories
          : [];
        return [
          ...updatedMemories.map((updatedMemory) => ({
            ...updatedMemory.data,
            deletedAt: updatedMemory.deletedAt,
          })),
          ...previousUserMemories2,
        ]
          .filter(
            (item, index, list) =>
              index === list.findIndex((memory) => memory.id === item.id),
          )
          .filter((item) => !item.deletedAt)
          .filter((item) => deletedMemoryIDs.indexOf(item.id) === -1);
      });
    }
    if (updatedUserSettings) {
      const updateProviderSettings = ({ providerID, updates }) => {
        setProviderSettings((previousProviderSettings = {}) => ({
          ...previousProviderSettings,
          [providerID]: {
            ...(previousProviderSettings?.[providerID] || {}),
            ...updates,
          },
        }));
      };
      const settingUpdaters = {
        temperature: (temperature) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            temperature,
          }));
        },
        presencePenalty: (presencePenalty) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            presencePenalty,
          }));
        },
        frequencyPenalty: (frequencyPenalty) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            frequencyPenalty,
          }));
        },
        topP: (topP) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            topP,
          }));
        },
        topK: (topK) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            topK,
          }));
        },
        maxTokens: (maxTokens) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            maxTokens,
          }));
        },
        safetySettings: (safetySettings) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            safetySettings,
          }));
        },
        promptCachingEnabled: (promptCachingEnabled) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            promptCachingEnabled,
          }));
        },
        reasoningEffort: (reasoningEffort) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            reasoningEffort,
          }));
        },
        contextLimit: (contextLimit) => {
          appliedRemoteSettingsRef.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            contextLimit,
          }));
        },
        openAIAPIKey: (apiKey) => {
          appliedRemoteSettingsRef.current.providerSettings = true;
          updateProviderSettings({
            providerID: "openai",
            updates: {
              apiKey,
            },
          });
        },
        openAIOrgID: (openAIOrgID) => {
          appliedRemoteSettingsRef.current.providerSettings = true;
          updateProviderSettings({
            providerID: "openai",
            updates: {
              openAIOrgID,
            },
          });
        },
        currentCompletionEndpoint: (endpoint) => {
          appliedRemoteSettingsRef.current.providerSettings = true;
          updateProviderSettings({
            providerID: "openai",
            updates: {
              endpoint,
            },
          });
        },
        anthropicAPIKey: (apiKey) => {
          appliedRemoteSettingsRef.current.providerSettings = true;
          updateProviderSettings({
            providerID: "anthropic",
            updates: {
              apiKey,
            },
          });
        },
        currentAnthropicEndpoint: (endpoint) => {
          appliedRemoteSettingsRef.current.providerSettings = true;
          updateProviderSettings({
            providerID: "anthropic",
            updates: {
              endpoint,
            },
          });
        },
        geminiAPIKey: (apiKey) => {
          appliedRemoteSettingsRef.current.providerSettings = true;
          updateProviderSettings({
            providerID: "google",
            updates: {
              apiKey,
            },
          });
        },
        modelIDsOrder: (modelIDsOrder) => {
          if (Array.isArray(modelIDsOrder)) {
            appliedRemoteSettingsRef.current.userInstalledModelIDs = true;
            setUserInstalledModelIDs((previousUserInstalledModelIDs) =>
              [...previousUserInstalledModelIDs].sort(
                (left, right) =>
                  (modelIDsOrder.indexOf(left) + 1 || 1e4) -
                  (modelIDsOrder.indexOf(right) + 1 || 1e4),
              ),
            );
          }
        },
        hiddenModelIDs: (hiddenModelIDs) => {
          if (Array.isArray(hiddenModelIDs)) {
            appliedRemoteSettingsRef.current.userInstalledModelIDs = true;
            setUserInstalledModelIDs((previousUserInstalledModelIDs) => {
              const previousUserInstalledModelIDSet = new Set(
                previousUserInstalledModelIDs,
              );
              hiddenModelIDs.forEach((item) =>
                previousUserInstalledModelIDSet.delete(item),
              );
              return Array.from(previousUserInstalledModelIDSet);
            });
          }
        },
      };
      Object.keys(updatedUserSettings).forEach((updatedUserSettingKey) => {
        const updater =
          userSettings[updatedUserSettingKey]?.updater ||
          settingUpdaters[updatedUserSettingKey] ||
          function () {
            console.error(
              "Updater for this setting not found",
              updatedUserSettingKey,
              updatedUserSettings,
            );
          };
        if (settingUpdaters[updatedUserSettingKey]) {
          metrics.count("legacy_sync_updater_" + updatedUserSettingKey, 1);
        }
        if (settingsEnabledMap[userSettings[updatedUserSettingKey]?.section]) {
          appliedRemoteSettingsRef.current[updatedUserSettingKey] = true;
          updater(updatedUserSettings[updatedUserSettingKey]);
        }
      });
      setStateUpdateHistory((previousStateUpdateHistory) => {
        const result = {
          ...previousStateUpdateHistory,
        };
        Object.keys(updatedUserSettings).forEach((updatedUserSettingKey) => {
          result[updatedUserSettingKey] = updatedHistory[updatedUserSettingKey];
        });
        return result;
      });
    }
    const array = Array.from(el, ([chatID, reason]) => ({
      chatID,
      reason,
    }));
    if (resync && chatIDsToSync.size) {
      await chatStorage.bulkUpdateChatFields(
        Object.fromEntries(
          Array.from(chatIDsToSync, (item) => [
            item,
            {
              syncedAt: null,
            },
          ]),
        ),
      );
    }
    setRecord((previousRecord) => ({
      unsyncedChats: Lodash.default.isEqual(previousRecord.unsyncedChats, array)
        ? previousRecord.unsyncedChats
        : array,
      blobUploadStatus,
    }));
    setSyncStats({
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
    });
    syncProgressReporter.onFinished();
    setSyncStatus("ready");
    setSyncInitiatedOnDevice(true);
    const isMissing =
      exceedsStorageAllowanceResult && !exceedsStorageAllowance(syncResponse);
    const matches4 = unackedPatchChatIdSet.size > 0 && droppedBasesDeleted;
    if (isMissing || matches4) {
      scheduleSync();
    }
    const chatsChanged = !!updatedChats?.length || filtered.length > 0;
    setTimeout(() => {
      eventEmitterRef.current?.emit("syncCompleted", {
        chatsChanged,
      });
    }, 100);
    const amount =
      (updatedFolders?.length || 0) +
      (updatedPrompts?.length || 0) +
      (updatedChats?.length || 0) +
      (updatedCharacters?.length || 0) +
      (updatedPlugins?.length || 0) +
      (updatedMemories?.length || 0);
    if (
      amount === 0 &&
      allData.changesCount === 0 &&
      checksumMatched === false &&
      checksumServerDiff
    ) {
      console.debug(
        "Inconsistent server/client data detected!",
        checksumServerDiff,
      );
      const matchingResourceIds = await collectMatchingResourceIds(
        checksumServerDiff.missing,
      );
      console.debug("server missing items", matchingResourceIds);
      for (const item of matchingResourceIds) {
        if (item.type === "chat") {
          await chatStorage.bulkUpdateChatFields({
            [item.id]: {
              syncedAt: null,
            },
          });
        } else if (item.type === "folder") {
          setFolderList((previousFolderList) =>
            previousFolderList.map((previousFolder) =>
              previousFolder.id === item.id
                ? {
                    ...previousFolder,
                    syncedAt: null,
                  }
                : previousFolder,
            ),
          );
        } else if (item.type === "prompt") {
          await setUserPrompts((previousPrompts) =>
            previousPrompts.map((previousPrompt) =>
              previousPrompt.id === item.id
                ? {
                    ...previousPrompt,
                    syncedAt: null,
                  }
                : previousPrompt,
            ),
          );
        } else if (item.type === "character") {
          await setUserCharacters((previousUserCharacters) =>
            previousUserCharacters.map((previousUserCharacter) =>
              previousUserCharacter.id === item.id
                ? {
                    ...previousUserCharacter,
                    syncedAt: null,
                  }
                : previousUserCharacter,
            ),
          );
        } else if (item.type === "plugin") {
          await setInstalledPlugins((previousInstalledPlugins) =>
            previousInstalledPlugins.map((previousInstalledPlugin) =>
              previousInstalledPlugin.uuid === item.id
                ? {
                    ...previousInstalledPlugin,
                    syncedAt: null,
                  }
                : previousInstalledPlugin,
            ),
          );
        } else if (item.type === "memory") {
          await setUserMemories((previousUserMemories) =>
            (Array.isArray(previousUserMemories)
              ? previousUserMemories
              : []
            ).map((previousUserMemory) =>
              previousUserMemory.id === item.id
                ? {
                    ...previousUserMemory,
                    syncedAt: null,
                  }
                : previousUserMemory,
            ),
          );
        }
      }
    }
  } catch (error) {
    if (error instanceof SyncUploadError) {
      setState(error.message);
      setSyncStatus("error");
      setSyncInitiatedOnDevice(true);
      setSyncLoading(false);
      return;
    }
    console.error("sync error", error);
    captureException(error, {
      extra: {
        source: "sync-error",
        userID: jwtOrNull?.user?.id,
      },
    });
    setState(
      CoreI18n._({
        id: "cNnfG2" /* Sorry, there has been a problem with the sync process. Open the Console might clarify the... */,
      }),
    );
    setSyncStatus("error");
  }
  setSyncLoading(false);
}
