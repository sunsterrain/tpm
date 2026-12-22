import Cookies from "js-cookie";
import { captureException, metrics } from "@sentry/browser";
import {
  createSyncProgressReporter,
  parseSyncResponse,
} from "../state/SyncResponseParser.jsx";
import {
  defaultExportSelections,
  exceedsStorageAllowance,
  buildSyncChangeSet,
  uploadChatFile,
  clearAllStorageEntries,
  tryParseJson,
  roundTokenUsage,
  SYNC_SECTIONS,
  collectMatchingResourceIds,
} from "../ChatUtilities.jsx";
import ExampleChatData from "../data/ExampleChatData.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { deleteAllSyncBases } from "../SessionParts/helpers/deleteAllSyncBases.jsx";
import { prepareChatUploads } from "../SessionParts/handleChatsEpoch.jsx";
import { handleUploadsPatchesEnabled } from "../SessionParts/helpers/handleUploadsPatchesEnabled.jsx";
import { fetchSyncEndpoint, decodeJwtOrNull } from "../Toolbox.jsx";
import { SYNC_CONTENT_ENCODING_HEADER } from "../state/ApplicationConstants.jsx";
import { messageZ8x6z3 } from "../SessionParts/data/messageZ8x6z3.jsx";
import { messageHzceqz } from "../SessionParts/data/messageHzceqz.jsx";
import * as Lodash from "lodash";
import { getLocalStorage, getAppStorage } from "../Storage.jsx";
import { getUnackedPatchChatIds } from "../SessionParts/helpers/getUnackedPatchChatIds.jsx";
import { saveSyncBases } from "../SessionParts/handleEpochUpdatedChats.jsx";
import { mergeMessages } from "../SessionParts/handleRemoteMessagesLocalMessages.jsx";
import { compareChatsForSync } from "../SessionParts/helpers/compareChatsForSync.jsx";
import { logResolvedChatConflict } from "../SessionParts/helpers/logResolvedChatConflict.jsx";
import { withChatLock, chatStorage } from "../ChatStorage.jsx";
import { settleChatUploads } from "../SessionParts/handleChatUploadsAckedChatIDs.jsx";
import { SyncUploadError, UnexpectedUploadError } from "../Session.jsx";
export async function sync(
  {
    callback,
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
    ref4,
    eventEmitterRef,
    serverHostConfig,
    setDefaultModelParameters,
    setDeletedCharacterIDs,
    setDeletedChatIDs,
    setDeletedFolderIDs,
    setDeletedMemoryIDs,
    setDeletedPluginIDs,
    setDeletedPromptIDs,
    setFlag,
    setFolderList,
    setProviderSettings,
    setRecord,
    setState,
    setStateUpdateHistory,
    setSyncInitiatedOnDevice,
    setSyncStats,
    setText3: setText,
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
  setText("started");
  eventEmitterRef.current?.emit("syncStarted");
  const syncProgressReporter = createSyncProgressReporter({
    onProgress: (value12) =>
      eventEmitterRef.current?.emit("syncProgress", value12),
  });
  const matches = new Date(lastSyncAt).getTime() === 0;
  const options = {
    ...defaultExportSelections,
    ...syncSettingsEnabledMap,
  };
  try {
    let allData;
    setFlag(true);
    setState("");
    let blobUploadStatus = null;
    const exceedsStorageAllowanceResult = exceedsStorageAllowance(
      syncStats || {},
    );
    if (options.attachments && !exceedsStorageAllowanceResult) {
      blobUploadStatus = await handleUploadLocalBlobs();
    }
    try {
      allData = await buildSyncChangeSet({
        resync,
        settingsEnabledMap: options,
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
      setText("error");
      return;
    }
    if (resync) {
      await deleteAllSyncBases();
    }
    let handleChatsEpochResult = await prepareChatUploads({
      chats: allData.chats || [],
      epoch: syncStats?.apis?.chatPatch,
      resync,
    });
    if (allData.chats) {
      allData = {
        ...allData,
        ...handleChatsEpochResult.requestFields,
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
    async function callback17() {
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
        var value14;
        const uploads = (value14 = handleChatsEpochResult).uploads.map(
          (upload) => ({
            ...upload,
            patch: null,
            messageHashes: undefined,
            baseUploadsSinceFull: 0,
          }),
        );
        handleChatsEpochResult = {
          ...value14,
          uploads,
          requestFields: handleUploadsPatchesEnabled({
            uploads,
            patchesEnabled: value14.patchesEnabled,
          }),
        };
        allData = {
          ...allData,
          ...handleChatsEpochResult.requestFields,
        };
        callback16Result = await getBlob2(
          JSON.stringify({
            allData,
            lastSyncAt,
          }),
        );
      }
      try {
        const callback17Result = await callback17();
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
            syncBufferID: callback17Result,
            lastSyncAt,
          }),
        );
      } catch (error) {
        if (error instanceof SyncUploadError) {
          setState(error.message);
          setText("error");
          setSyncInitiatedOnDevice(true);
          setFlag(false);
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
    const handlePathInit2Result = await fetchSyncEndpoint({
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
    if (handlePathInit2Result.status >= 400) {
      let responseData;
      if (handlePathInit2Result.status === 503) {
        setState(
          "Sorry, cloud sync is temporarily disabled. We will resume cloud sync service as soon as possible. Sorry for the inconvenience.",
        );
        setText("error");
        setSyncInitiatedOnDevice(true);
        setFlag(false);
        return;
      }
      try {
        responseData = await handlePathInit2Result.clone().json();
      } catch (error) {
        try {
          const responseText = await handlePathInit2Result.clone().text();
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
        handlePathInit2Result.status === 413 ||
        responseData?.error === "sync_payload_too_large"
      ) {
        setState(i18n._(messageZ8x6z3));
      } else {
        setState(responseData?.userMessage || i18n._(messageHzceqz));
      }
      setText("error");
      setSyncInitiatedOnDevice(true);
      setFlag(false);
      if (responseData?.syncStats) {
        setSyncStats({
          ...responseData.syncStats,
          lastSyncAt: syncStats?.lastSyncAt,
          lastSyncBySections: syncStats?.lastSyncBySections,
        });
      }
      return;
    }
    if (!handlePathInit2Result.ok) {
      setState(i18n._(messageHzceqz));
      setText("error");
      setSyncInitiatedOnDevice(true);
      setFlag(false);
      return;
    }
    const syncResponse = await parseSyncResponse(handlePathInit2Result, {
      onItem: syncProgressReporter.onItemReceived,
    });
    if (!syncResponse.lastSyncAt) {
      console.error(
        "lastSyncAt is missing, probably due to interupted request",
        syncResponse,
      );
      setState("Sync request is interrupted, please try again.");
      setText("error");
      setSyncInitiatedOnDevice(true);
      setFlag(false);
      return;
    }
    for (const [value13, value15, callback18] of [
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
      const list = allData[value13];
      if (list?.length) {
        callback18(() =>
          Lodash.default.difference(
            tryParseJson(getLocalStorage().getItem(value15)) || [],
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
    const map = new Map(
      (updatedChats || []).map((updatedChat) => [
        updatedChat.data?.chatID || updatedChat.data?.id,
        updatedChat,
      ]),
    );
    const ackedChatIDs = new Set(processedChatIDs || []);
    const retryChatIDs = new Set(syncResponse.retryChatIDs || []);
    const items = [];
    const mapped = handleChatsEpochResult.uploads.map((upload) => upload.chat);
    const unackedPatchChatIdSet = new Set(
      getUnackedPatchChatIds({
        chatUploads: handleChatsEpochResult,
        ackedChatIDs,
        retryChatIDs,
      }),
    );
    for (const item of mapped) {
      const chatID = item.chatID || item.id;
      const value13 = map.get(chatID);
      if (
        !(
          value13?.deletedAt ||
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
    for (const [value13, value15] of map) {
      if (value15.deletedAt) {
        el.delete(value13);
      }
    }
    const set4 = new Set([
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
      const callback18 = async (remoteChat) => {
        const text6 = "CHAT_" + remoteChat.chatID;
        if (remoteChat.deletedAt) {
          await getAppStorage().del(text6);
          return;
        }
        if (set4.has(remoteChat.chatID || remoteChat.id)) return;
        const localChat = await getAppStorage().get(text6);
        if (!localChat) {
          await getAppStorage().set(text6, remoteChat);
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
        const remoteChat2 = (({ remoteChat, localChat }) => {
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
              deletedMessageUUIDs:
                remoteChat.syncMetadata?.deletedMessageUUIDs || [],
              deletedResponseIDs:
                remoteChat.syncMetadata?.deletedResponseIDs || [],
            });
            result.messages = resolvedMessages;
          }
          const set5 = new Set([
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
              if (
                !attachmentRegistry[key]?.sync ||
                attachmentRegistryEntry.sync
              ) {
                attachmentRegistry[key] = attachmentRegistryEntry;
              }
            }
            for (const item of set5) delete attachmentRegistry[item];
            result.attachmentRegistry = attachmentRegistry;
          }
          if (set5.size) {
            result.syncMetadata = {
              ...localChat2.syncMetadata,
              deletedAttachmentIDs: [...set5].slice(-100),
            };
          }
          return result;
        })({
          remoteChat,
          localChat,
        });
        const { equal } = compareChatsForSync(remoteChat, remoteChat2);
        if (!equal) {
          logResolvedChatConflict(remoteChat, remoteChat2).catch(console.error);
        }
        await getAppStorage().set(text6, {
          ...remoteChat2,
          syncedAt: equal ? remoteChat.syncedAt : null,
        });
        if (!matches) {
          eventEmitterRef.current?.emit("syncChatUpdated", remoteChat.id);
        }
      };
      await Promise.all(
        mapped
          .map((item) => withChatLock(item.chatID, () => callback18(item)))
          .map((item) => item.then(syncProgressReporter.onChatSaved)),
      );
    }
    const filtered = mapped.filter(
      (item) =>
        ackedChatIDs.has(item.chatID || item.id) &&
        !set4.has(item.chatID || item.id) &&
        !map.has(item.chatID || item.id),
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
      chatUploads: handleChatsEpochResult,
      ackedChatIDs,
      retryChatIDs,
      resync,
    });
    if (updatedFolders && updatedFolders.length) {
      const items2 =
        tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [];
      const items3 = [
        ...updatedFolders.map((updatedFolder) => ({
          ...updatedFolder.data,
          deletedAt: updatedFolder.deletedAt,
        })),
        ...items2,
      ];
      const tryParseJsonResult =
        tryParseJson(getLocalStorage().getItem("TM_useDeletedFolderIDs")) || [];
      const mapped = items3
        .filter(
          (item, index, list) =>
            index === list.findIndex((item2) => item2.id === item.id),
        )
        .filter((item) => !item.deletedAt)
        .filter((item) => tryParseJsonResult.indexOf(item.id) === -1)
        .map((item) => ({
          ...item,
          chatIDs: undefined,
        }));
      mapped.sort((left, right) => left.order - right.order);
      setFolderList(mapped);
    }
    if (updatedPrompts && updatedPrompts.length) {
      await callback((items2) =>
        [
          ...updatedPrompts.map((updatedPrompt) => ({
            ...updatedPrompt.data,
            deletedAt: updatedPrompt.deletedAt,
          })),
          ...items2,
        ]
          .filter(
            (item, index, list) =>
              index === list.findIndex((item2) => item2.id === item.id),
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
              index === list.findIndex((item2) => item2.id === item.id),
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
              index === list.findIndex((item2) => item2.uuid === item.uuid),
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
              index === list.findIndex((item2) => item2.id === item.id),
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
      const options3 = {
        temperature: (temperature) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            temperature,
          }));
        },
        presencePenalty: (presencePenalty) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            presencePenalty,
          }));
        },
        frequencyPenalty: (frequencyPenalty) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            frequencyPenalty,
          }));
        },
        topP: (topP) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            topP,
          }));
        },
        topK: (topK) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            topK,
          }));
        },
        maxTokens: (maxTokens) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            maxTokens,
          }));
        },
        safetySettings: (safetySettings) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            safetySettings,
          }));
        },
        promptCachingEnabled: (promptCachingEnabled) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            promptCachingEnabled,
          }));
        },
        reasoningEffort: (reasoningEffort) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            reasoningEffort,
          }));
        },
        contextLimit: (contextLimit) => {
          ref4.current.defaultModelParameters = true;
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            contextLimit,
          }));
        },
        openAIAPIKey: (apiKey) => {
          ref4.current.providerSettings = true;
          updateProviderSettings({
            providerID: "openai",
            updates: {
              apiKey,
            },
          });
        },
        openAIOrgID: (openAIOrgID) => {
          ref4.current.providerSettings = true;
          updateProviderSettings({
            providerID: "openai",
            updates: {
              openAIOrgID,
            },
          });
        },
        currentCompletionEndpoint: (endpoint) => {
          ref4.current.providerSettings = true;
          updateProviderSettings({
            providerID: "openai",
            updates: {
              endpoint,
            },
          });
        },
        anthropicAPIKey: (apiKey) => {
          ref4.current.providerSettings = true;
          updateProviderSettings({
            providerID: "anthropic",
            updates: {
              apiKey,
            },
          });
        },
        currentAnthropicEndpoint: (endpoint) => {
          ref4.current.providerSettings = true;
          updateProviderSettings({
            providerID: "anthropic",
            updates: {
              endpoint,
            },
          });
        },
        geminiAPIKey: (apiKey) => {
          ref4.current.providerSettings = true;
          updateProviderSettings({
            providerID: "google",
            updates: {
              apiKey,
            },
          });
        },
        modelIDsOrder: (value13) => {
          if (Array.isArray(value13)) {
            ref4.current.userInstalledModelIDs = true;
            setUserInstalledModelIDs((previousUserInstalledModelIDs) =>
              [...previousUserInstalledModelIDs].sort(
                (left, right) =>
                  (value13.indexOf(left) + 1 || 1e4) -
                  (value13.indexOf(right) + 1 || 1e4),
              ),
            );
          }
        },
        hiddenModelIDs: (value13) => {
          if (Array.isArray(value13)) {
            ref4.current.userInstalledModelIDs = true;
            setUserInstalledModelIDs((previousUserInstalledModelIDs) => {
              const previousUserInstalledModelIDSet = new Set(
                previousUserInstalledModelIDs,
              );
              value13.forEach((item) =>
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
          options3[updatedUserSettingKey] ||
          function () {
            console.error(
              "Updater for this setting not found",
              updatedUserSettingKey,
              updatedUserSettings,
            );
          };
        if (options3[updatedUserSettingKey]) {
          metrics.count("legacy_sync_updater_" + updatedUserSettingKey, 1);
        }
        if (options[userSettings[updatedUserSettingKey]?.section]) {
          ref4.current[updatedUserSettingKey] = true;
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
    if (resync && set4.size) {
      await chatStorage.bulkUpdateChatFields(
        Object.fromEntries(
          Array.from(set4, (item) => [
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
          [item]: options[item]
            ? syncStats?.lastSyncAt
            : syncStats?.lastSyncBySections
              ? syncStats?.lastSyncBySections[item]
              : null,
        }),
        {},
      ),
    });
    syncProgressReporter.onFinished();
    setText("ready");
    setSyncInitiatedOnDevice(true);
    const isMissing =
      exceedsStorageAllowanceResult && !exceedsStorageAllowance(syncResponse);
    const matches4 = unackedPatchChatIdSet.size > 0 && droppedBasesDeleted;
    if (isMissing || matches4) {
      scheduleSync();
    }
    const isMissing2 = !!updatedChats?.length || filtered.length > 0;
    setTimeout(() => {
      eventEmitterRef.current?.emit("syncCompleted", {
        chatsChanged: isMissing2,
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
      for (const item of (console.debug(
        "server missing items",
        matchingResourceIds,
      ),
      matchingResourceIds)) {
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
          await callback((items2) =>
            items2.map((item2) =>
              item2.id === item.id
                ? {
                    ...item2,
                    syncedAt: null,
                  }
                : item2,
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
      setText("error");
      setSyncInitiatedOnDevice(true);
      setFlag(false);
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
    setText("error");
  }
  setFlag(false);
}
