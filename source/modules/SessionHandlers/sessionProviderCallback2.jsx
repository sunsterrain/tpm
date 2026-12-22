import JsCookieJsCookie from "js-cookie";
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
import { deleteAllSyncBases } from "../SessionParts/helpers/callback2.jsx";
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
import { compareChatsForSync } from "../SessionParts/helpers/callback5.jsx";
import { logResolvedChatConflict } from "../SessionParts/helpers/callback6.jsx";
import { withChatLock, chatStorage } from "../ChatStorage.jsx";
import { settleChatUploads } from "../SessionParts/handleChatUploadsAckedChatIDs.jsx";
import { SyncUploadError, UnexpectedUploadError } from "../Session.jsx";
export async function sessionProviderCallback2(
  {
    callback,
    callback12,
    callback13,
    callback7,
    callback8,
    deletedCharacterIDs,
    deletedMemoryIDs,
    deletedPluginIDs,
    deletedPromptIDs,
    exampleChats,
    i18n,
    ref4,
    ref6,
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
    setText3,
    setUserInstalledModelIDs,
    setUserMemories,
    syncSettingsEnabledMap,
    syncStats,
    value6,
  },
  value10,
  { resync = false, lastSyncBySections } = {},
) {
  let value11;
  let text4 = JsCookieJsCookie.get("typingmindcloud_token");
  if (!text4) return;
  try {
    value11 = decodeJwtOrNull(text4);
  } catch (error) {
    console.error("Failed to parse token", error);
    captureException(error, {
      extra: {
        source: "sync-decode-token",
        partsCount: text4.split(".").length,
      },
    });
    return;
  }
  setText3("started");
  ref6.current?.emit("syncStarted");
  let syncProgressReporter = createSyncProgressReporter({
    onProgress: (value12) => ref6.current?.emit("syncProgress", value12),
  });
  let matches = new Date(value10).getTime() === 0;
  let options = {
    ...defaultExportSelections,
    ...syncSettingsEnabledMap,
  };
  try {
    let options2, text5;
    setFlag(true);
    setState("");
    let value12 = null,
      exceedsStorageAllowanceResult = exceedsStorageAllowance(syncStats || {});
    options.attachments &&
      !exceedsStorageAllowanceResult &&
      (value12 = await callback13());
    try {
      options2 = await buildSyncChangeSet({
        resync,
        settingsEnabledMap: options,
        lastSyncAt: value10,
        userSettings: value6,
        lastSyncBySections,
        checkIsExampleChat: (value13) =>
          (exampleChats?.length ? exampleChats : ExampleChatData.chats)
            .map((item) => item.chatID)
            .includes(value13),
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
          id: "rl6b8I",
        }),
      );
      setText3("error");
      return;
    }
    resync && (await deleteAllSyncBases());
    let handleChatsEpochResult = await prepareChatUploads({
      chats: options2.chats || [],
      epoch: syncStats?.apis?.chatPatch,
      resync,
    });
    options2.chats &&
      (options2 = {
        ...options2,
        ...handleChatsEpochResult.requestFields,
      });
    options2.supportsUploadAck = true;
    options2.supportsSubscriptionsEndpoint = true;
    matches && (options2.includeChatsToDownload = true);
    setRecord((previousRecord) => ({
      unsyncedChats: previousRecord.unsyncedChats,
      pendingChangesCount: options2.changesCount,
      blobUploadStatus: value12,
    }));
    let maxSyncPayloadSize = serverHostConfig?.maxSyncPayloadSize || 4e6,
      gzipUpload =
        syncStats?.apis?.gzipUpload && "u" > typeof CompressionStream,
      gzipSyncBuffer =
        syncStats?.apis?.gzipSyncBuffer && "u" > typeof CompressionStream,
      callback15 = (value13) =>
        new Response(
          new Blob([value13])
            .stream()
            .pipeThrough(new CompressionStream("gzip")),
        ).blob(),
      callback16 = async (value13) =>
        gzipUpload ? callback15(value13) : value13;
    async function callback17() {
      let json = JSON.stringify({
          chats: options2.chats,
          folders: options2.folders,
          userPrompts: options2.userPrompts,
          userCharacters: options2.userCharacters,
          plugins: options2.plugins,
          userMemories: options2.userMemories,
        }),
        value13 = gzipSyncBuffer
          ? new File([await callback15(json)], "buffer-data.json.gz", {
              type: "application/gzip",
            })
          : new File([json], "buffer-data.json", {
              type: "application/json",
            }),
        { blobKey, error, errorMessage } = await uploadChatFile({
          file: value13,
          saveToUser: false,
          temporary: true,
        });
      if (errorMessage)
        if (error) throw new SyncUploadError(errorMessage);
        else
          throw new UnexpectedUploadError("Unexpected error: " + errorMessage);
      return "BLOB_BUFFER/" + blobKey;
    }
    let callback16Result = await callback16(
      JSON.stringify({
        allData: options2,
        lastSyncAt: value10,
      }),
    );
    text5 = callback16Result;
    if (
      (typeof text5 == "string" ? text5.length : text5.size) >
      maxSyncPayloadSize
    ) {
      if (options2.chatPatches?.length) {
        var value14;
        let value13;
        value13 = (value14 = handleChatsEpochResult).uploads.map((upload) => ({
          ...upload,
          patch: null,
          messageHashes: undefined,
          baseUploadsSinceFull: 0,
        }));
        handleChatsEpochResult = {
          ...value14,
          uploads: value13,
          requestFields: handleUploadsPatchesEnabled({
            uploads: value13,
            patchesEnabled: value14.patchesEnabled,
          }),
        };
        options2 = {
          ...options2,
          ...handleChatsEpochResult.requestFields,
        };
        callback16Result = await callback16(
          JSON.stringify({
            allData: options2,
            lastSyncAt: value10,
          }),
        );
      }
      try {
        let callback17Result = await callback17();
        callback16Result = await callback16(
          JSON.stringify({
            allData: {
              ...options2,
              chats: [],
              folders: [],
              userPrompts: [],
              userCharacters: [],
              plugins: [],
              userMemories: [],
            },
            syncBufferID: callback17Result,
            lastSyncAt: value10,
          }),
        );
      } catch (error) {
        if (error instanceof SyncUploadError) {
          setState(error.message);
          setText3("error");
          setSyncInitiatedOnDevice(true);
          setFlag(false);
          return;
        }
        console.error("failed to send buffer", error);
        captureException(error, {
          extra: {
            source: "sync-send-buffer",
            userID: value11?.user?.id,
          },
        });
      }
    }
    let handlePathInit2Result = await fetchSyncEndpoint({
      path: "/api/sync-v2/sync",
      init: {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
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
      let value13;
      if (handlePathInit2Result.status === 503) {
        setState(
          "Sorry, cloud sync is temporarily disabled. We will resume cloud sync service as soon as possible. Sorry for the inconvenience.",
        );
        setText3("error");
        setSyncInitiatedOnDevice(true);
        setFlag(false);
        return;
      }
      try {
        value13 = await handlePathInit2Result.clone().json();
      } catch (error) {
        try {
          let text6 = await handlePathInit2Result.clone().text();
          console.error("failed to parse json, text=", text6);
          captureException(Error("Sync Response Error"), {
            extra: {
              source: "sync-error-response",
              responseText: text6,
              userID: value11?.user?.id,
            },
          });
        } catch (error2) {
          console.error("failed to parse response as text", error2);
        }
      }
      if (value13?.code === "session_revoked_delete_all_data") {
        JsCookieJsCookie.remove("org_token");
        JsCookieJsCookie.remove("typingmindcloud_token");
        window.localStorage.clear();
        await clearAllStorageEntries();
        window.alert("Your session has expired. Please log in again.");
        window.location.reload();
        return;
      }
      handlePathInit2Result.status === 413 ||
      value13?.error === "sync_payload_too_large"
        ? setState(i18n._(messageZ8x6z3))
        : setState(value13?.userMessage || i18n._(messageHzceqz));
      setText3("error");
      setSyncInitiatedOnDevice(true);
      setFlag(false);
      value13?.syncStats &&
        setSyncStats({
          ...value13.syncStats,
          lastSyncAt: syncStats?.lastSyncAt,
          lastSyncBySections: syncStats?.lastSyncBySections,
        });
      return;
    }
    if (!handlePathInit2Result.ok) {
      setState(i18n._(messageHzceqz));
      setText3("error");
      setSyncInitiatedOnDevice(true);
      setFlag(false);
      return;
    }
    let syncResponse = await parseSyncResponse(handlePathInit2Result, {
      onItem: syncProgressReporter.onItemReceived,
    });
    if (!syncResponse.lastSyncAt) {
      console.error(
        "lastSyncAt is missing, probably due to interupted request",
        syncResponse,
      );
      setState("Sync request is interrupted, please try again.");
      setText3("error");
      setSyncInitiatedOnDevice(true);
      setFlag(false);
      return;
    }
    for (let [value13, value15, callback18] of [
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
      let list = options2[value13];
      list?.length &&
        callback18(() =>
          Lodash.default.difference(
            tryParseJson(getLocalStorage().getItem(value15)) || [],
            list,
          ),
        );
    }
    let {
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
      } = syncResponse,
      el = new Map([
        ...[
          ...(options2.failedChatIDs || []),
          ...(syncResponse.failedChatIDs || []),
        ].map((item) => [item, "save_failed"]),
        ...[
          ...(options2.ignoredChatIDs || []),
          ...(syncResponse.ignoredChatIDs || []),
        ].map((item) => [item, "too_large"]),
      ]),
      map = new Map(
        (updatedChats || []).map((item) => [
          item.data?.chatID || item.data?.id,
          item,
        ]),
      ),
      set = new Set(processedChatIDs || []),
      set2 = new Set(syncResponse.retryChatIDs || []),
      items = [],
      mapped = handleChatsEpochResult.uploads.map((upload) => upload.chat),
      set3 = new Set(
        getUnackedPatchChatIds({
          chatUploads: handleChatsEpochResult,
          ackedChatIDs: set,
          retryChatIDs: set2,
        }),
      );
    for (let item of mapped) {
      let chatID = item.chatID || item.id,
        value13 = map.get(chatID);
      if (!(value13?.deletedAt || set.has(chatID) || set3.has(chatID))) {
        items.push(chatID);
        el.has(chatID) || set2.has(chatID) || el.set(chatID, "save_failed");
      }
    }
    for (let [value13, value15] of map) value15.deletedAt && el.delete(value13);
    let set4 = new Set([...el.keys(), ...set2, ...set3]);
    if (items.length) {
      console.warn(
        "Some chats were not processed by the server during sync.",
        items,
      );
      metrics.count("unprocessed_chats_sync", items.length);
    }
    newToken &&
      JsCookieJsCookie.set("typingmindcloud_token", newToken, {
        expires: 180,
        sameSite: "lax",
        secure: true,
      });
    syncProgressReporter.onSavingStarted({
      chatsCount: updatedChats?.length || 0,
    });
    await saveSyncBases({
      epoch: syncResponse.apis?.chatPatch,
      updatedChats,
    });
    if (updatedChats && updatedChats.length) {
      let callback18,
        mapped2 = updatedChats.map((updatedChat) => ({
          ...updatedChat.data,
          deletedAt: updatedChat.deletedAt,
        }));
      await Promise.all(
        ((callback18 = async (value13) => {
          let text6 = "CHAT_" + value13.chatID;
          if (value13.deletedAt) return void (await getAppStorage().del(text6));
          if (set4.has(value13.chatID || value13.id)) return;
          let value15 = await getAppStorage().get(text6);
          if (!value15) return void (await getAppStorage().set(text6, value13));
          let matches2 = value15.syncedAt === null;
          if (matches2) {
            value15.folderID === undefined &&
              value13.folderID !== undefined &&
              (value15.folderID = value13.folderID);
            value13.tokenUsage = roundTokenUsage(value13.tokenUsage);
            value15.tokenUsage = roundTokenUsage(value15.tokenUsage);
          }
          let value16 = (({ remoteChat, localChat }) => {
              let matches3 = localChat.syncedAt === null,
                value17 = matches3 ? localChat : remoteChat,
                value18 = matches3 ? remoteChat : localChat,
                result = {
                  ...value17,
                };
              if (!matches3) {
                let { resolvedMessages } = mergeMessages({
                  remoteMessages: remoteChat.messages || [],
                  localMessages: localChat.messages || [],
                  deletedMessageUUIDs:
                    remoteChat.syncMetadata?.deletedMessageUUIDs || [],
                  deletedResponseIDs:
                    remoteChat.syncMetadata?.deletedResponseIDs || [],
                });
                result.messages = resolvedMessages;
              }
              let set5 = new Set([
                ...(value17.syncMetadata?.deletedAttachmentIDs || []),
                ...(value18.syncMetadata?.deletedAttachmentIDs || []),
              ]);
              if (value17.attachmentRegistry || value18.attachmentRegistry) {
                let options3 = {
                  ...value18.attachmentRegistry,
                };
                for (let [value19, value20] of Object.entries(
                  value17.attachmentRegistry || {},
                ))
                  (!options3[value19]?.sync || value20.sync) &&
                    (options3[value19] = value20);
                for (let item of set5) delete options3[item];
                result.attachmentRegistry = options3;
              }
              set5.size &&
                (result.syncMetadata = {
                  ...value17.syncMetadata,
                  deletedAttachmentIDs: [...set5].slice(-100),
                });
              return result;
            })({
              remoteChat: value13,
              localChat: value15,
            }),
            { equal } = compareChatsForSync(value13, value16);
          equal ||
            logResolvedChatConflict(value13, value16).catch(console.error);
          await getAppStorage().set(text6, {
            ...value16,
            syncedAt: equal ? value13.syncedAt : null,
          });
          matches2 || ref6.current?.emit("syncChatUpdated", value13.id);
        }),
        mapped2.map((item) =>
          withChatLock(item.chatID, () => callback18(item)),
        )).map((item) => item.then(syncProgressReporter.onChatSaved)),
      );
    }
    let filtered = mapped.filter(
      (item) =>
        set.has(item.chatID || item.id) &&
        !set4.has(item.chatID || item.id) &&
        !map.has(item.chatID || item.id),
    );
    filtered.length &&
      (await chatStorage.bulkUpdateChatFields(
        Object.fromEntries(
          filtered.map((item) => [
            item.chatID || item.id,
            (value13) => {
              let { equal } = compareChatsForSync(item, value13);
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
      ));
    let { droppedBasesDeleted } = await settleChatUploads({
      chatUploads: handleChatsEpochResult,
      ackedChatIDs: set,
      retryChatIDs: set2,
      resync,
    });
    if (updatedFolders && updatedFolders.length) {
      let items2 =
          tryParseJson(getLocalStorage().getItem("TM_useFolderList")) || [],
        items3 = [
          ...updatedFolders.map((updatedFolder) => ({
            ...updatedFolder.data,
            deletedAt: updatedFolder.deletedAt,
          })),
          ...items2,
        ],
        tryParseJsonResult =
          tryParseJson(getLocalStorage().getItem("TM_useDeletedFolderIDs")) ||
          [],
        mapped2 = items3
          .filter(
            (item, index, list) =>
              index === list.findIndex((item2) => item2.id === item.id),
          )
          .filter((item) => !item.deletedAt)
          .filter((item) => -1 === tryParseJsonResult.indexOf(item.id))
          .map((item) => ({
            ...item,
            chatIDs: undefined,
          }));
      mapped2.sort((left, right) => left.order - right.order);
      setFolderList(mapped2);
    }
    updatedPrompts &&
      updatedPrompts.length &&
      (await callback((items2) =>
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
          .filter((item) => -1 === deletedPromptIDs.indexOf(item.id)),
      ));
    updatedCharacters &&
      updatedCharacters.length &&
      (await callback7((items2) =>
        [
          ...updatedCharacters.map((updatedCharacter) => ({
            ...updatedCharacter.data,
            deletedAt: updatedCharacter.deletedAt,
          })),
          ...items2,
        ]
          .filter(
            (item, index, list) =>
              index === list.findIndex((item2) => item2.id === item.id),
          )
          .filter((item) => !item.deletedAt)
          .filter((item) => -1 === deletedCharacterIDs.indexOf(item.id)),
      ));
    updatedPlugins &&
      updatedPlugins.length &&
      (await callback8((items2) =>
        [
          ...updatedPlugins.map((updatedPlugin) => ({
            ...updatedPlugin.data,
            deletedAt: updatedPlugin.deletedAt,
          })),
          ...items2,
        ]
          .filter(
            (item, index, list) =>
              index === list.findIndex((item2) => item2.uuid === item.uuid),
          )
          .filter((item) => !item.deletedAt)
          .filter((item) => -1 === deletedPluginIDs.indexOf(item.uuid)),
      ));
    updatedMemories &&
      updatedMemories.length &&
      (await setUserMemories((previousUserMemories) => {
        let items2 = Array.isArray(previousUserMemories)
          ? previousUserMemories
          : [];
        return [
          ...updatedMemories.map((updatedMemory) => ({
            ...updatedMemory.data,
            deletedAt: updatedMemory.deletedAt,
          })),
          ...items2,
        ]
          .filter(
            (item, index, list) =>
              index === list.findIndex((item2) => item2.id === item.id),
          )
          .filter((item) => !item.deletedAt)
          .filter((item) => -1 === deletedMemoryIDs.indexOf(item.id));
      }));
    if (updatedUserSettings) {
      let callback18 = ({ providerID, updates }) => {
          setProviderSettings((previousProviderSettings = {}) => ({
            ...previousProviderSettings,
            [providerID]: {
              ...(previousProviderSettings?.[providerID] || {}),
              ...updates,
            },
          }));
        },
        options3 = {
          temperature: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              temperature: value13,
            }));
          },
          presencePenalty: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              presencePenalty: value13,
            }));
          },
          frequencyPenalty: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              frequencyPenalty: value13,
            }));
          },
          topP: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              topP: value13,
            }));
          },
          topK: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              topK: value13,
            }));
          },
          maxTokens: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              maxTokens: value13,
            }));
          },
          safetySettings: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              safetySettings: value13,
            }));
          },
          promptCachingEnabled: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              promptCachingEnabled: value13,
            }));
          },
          reasoningEffort: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              reasoningEffort: value13,
            }));
          },
          contextLimit: (value13) => {
            ref4.current.defaultModelParameters = true;
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              contextLimit: value13,
            }));
          },
          openAIAPIKey: (value13) => {
            ref4.current.providerSettings = true;
            callback18({
              providerID: "openai",
              updates: {
                apiKey: value13,
              },
            });
          },
          openAIOrgID: (value13) => {
            ref4.current.providerSettings = true;
            callback18({
              providerID: "openai",
              updates: {
                openAIOrgID: value13,
              },
            });
          },
          currentCompletionEndpoint: (value13) => {
            ref4.current.providerSettings = true;
            callback18({
              providerID: "openai",
              updates: {
                endpoint: value13,
              },
            });
          },
          anthropicAPIKey: (value13) => {
            ref4.current.providerSettings = true;
            callback18({
              providerID: "anthropic",
              updates: {
                apiKey: value13,
              },
            });
          },
          currentAnthropicEndpoint: (value13) => {
            ref4.current.providerSettings = true;
            callback18({
              providerID: "anthropic",
              updates: {
                endpoint: value13,
              },
            });
          },
          geminiAPIKey: (value13) => {
            ref4.current.providerSettings = true;
            callback18({
              providerID: "google",
              updates: {
                apiKey: value13,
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
                let set5 = new Set(previousUserInstalledModelIDs);
                value13.forEach((item) => set5.delete(item));
                return Array.from(set5);
              });
            }
          },
        };
      Object.keys(updatedUserSettings).forEach((item) => {
        let updater =
          value6[item]?.updater ||
          options3[item] ||
          function () {
            console.error(
              "Updater for this setting not found",
              item,
              updatedUserSettings,
            );
          };
        options3[item] && metrics.count("legacy_sync_updater_" + item, 1);
        if (options[value6[item]?.section]) {
          ref4.current[item] = true;
          updater(updatedUserSettings[item]);
        }
      });
      setStateUpdateHistory((previousStateUpdateHistory) => {
        let result = {
          ...previousStateUpdateHistory,
        };
        Object.keys(updatedUserSettings).forEach((item) => {
          result[item] = updatedHistory[item];
        });
        return result;
      });
    }
    let array = Array.from(el, ([value13, value15]) => ({
      chatID: value13,
      reason: value15,
    }));
    resync &&
      set4.size &&
      (await chatStorage.bulkUpdateChatFields(
        Object.fromEntries(
          Array.from(set4, (item) => [
            item,
            {
              syncedAt: null,
            },
          ]),
        ),
      ));
    setRecord((previousRecord) => ({
      unsyncedChats: Lodash.default.isEqual(previousRecord.unsyncedChats, array)
        ? previousRecord.unsyncedChats
        : array,
      blobUploadStatus: value12,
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
    setText3("ready");
    setSyncInitiatedOnDevice(true);
    let isMissing =
        exceedsStorageAllowanceResult && !exceedsStorageAllowance(syncResponse),
      matches4 = set3.size > 0 && droppedBasesDeleted;
    (isMissing || matches4) && callback12();
    let isMissing2 = !!updatedChats?.length || filtered.length > 0;
    setTimeout(() => {
      ref6.current?.emit("syncCompleted", {
        chatsChanged: isMissing2,
      });
    }, 100);
    let amount =
      (updatedFolders?.length || 0) +
      (updatedPrompts?.length || 0) +
      (updatedChats?.length || 0) +
      (updatedCharacters?.length || 0) +
      (updatedPlugins?.length || 0) +
      (updatedMemories?.length || 0);
    if (
      amount === 0 &&
      options2.changesCount === 0 &&
      checksumMatched === false &&
      checksumServerDiff
    ) {
      console.debug(
        "Inconsistent server/client data detected!",
        checksumServerDiff,
      );
      let matchingResourceIds = await collectMatchingResourceIds(
        checksumServerDiff.missing,
      );
      for (let item of (console.debug(
        "server missing items",
        matchingResourceIds,
      ),
      matchingResourceIds))
        item.type === "chat"
          ? await chatStorage.bulkUpdateChatFields({
              [item.id]: {
                syncedAt: null,
              },
            })
          : item.type === "folder"
            ? setFolderList((previousFolderList) =>
                previousFolderList.map((item2) =>
                  item2.id === item.id
                    ? {
                        ...item2,
                        syncedAt: null,
                      }
                    : item2,
                ),
              )
            : item.type === "prompt"
              ? await callback((items2) =>
                  items2.map((item2) =>
                    item2.id === item.id
                      ? {
                          ...item2,
                          syncedAt: null,
                        }
                      : item2,
                  ),
                )
              : item.type === "character"
                ? await callback7((items2) =>
                    items2.map((item2) =>
                      item2.id === item.id
                        ? {
                            ...item2,
                            syncedAt: null,
                          }
                        : item2,
                    ),
                  )
                : item.type === "plugin"
                  ? await callback8((items2) =>
                      items2.map((item2) =>
                        item2.uuid === item.id
                          ? {
                              ...item2,
                              syncedAt: null,
                            }
                          : item2,
                      ),
                    )
                  : item.type === "memory" &&
                    (await setUserMemories((previousUserMemories) =>
                      (Array.isArray(previousUserMemories)
                        ? previousUserMemories
                        : []
                      ).map((item2) =>
                        item2.id === item.id
                          ? {
                              ...item2,
                              syncedAt: null,
                            }
                          : item2,
                      ),
                    ));
    }
  } catch (error) {
    if (error instanceof SyncUploadError) {
      setState(error.message);
      setText3("error");
      setSyncInitiatedOnDevice(true);
      setFlag(false);
      return;
    }
    console.error("sync error", error);
    captureException(error, {
      extra: {
        source: "sync-error",
        userID: value11?.user?.id,
      },
    });
    setState(
      CoreI18n._({
        id: "cNnfG2",
      }),
    );
    setText3("error");
  }
  setFlag(false);
}
