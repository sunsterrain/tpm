import { useCallback, useMemo } from "react";
import {
  shareTypes,
  hasPlanFeature,
  isChatFeatureEnabled,
} from "../../ChatUtilities.jsx";
import { exportChats } from "../ChatWorkspaceHandlers/exportChats.jsx";
export function useChatWorkspaceHandleExportChats({
  callback15: hasSendFirstMessage,
  callback16: clearFirstMessageQuery,
  recordResultCallback: mergeUpdatedChats,
  callback8: updateCurrentTab,
  chatStoreRef,
  count,
  hostConfig,
  getSystemCharacters,
  lastVerifiedToken,
  licensePayload,
  licenseVerified,
  scheduleSync,
  serverHostConfig,
  setChatID2: setChatID,
  setCount,
  setCount2,
  setFlag10: setFlag,
  setFlag25,
  setFlag5,
  setFlag6,
  setFlag8,
  setInitialType,
  setIsOpen,
  setPlugin,
  decryptPassword,
}) {
  const remindUnlicensedUse = useCallback(() => {
    const elapsedSeconds = Math.floor((Date.now() - count) / 1e3);
    if (licenseVerified === false && elapsedSeconds > 120) {
      setFlag6(true);
      setCount2(Date.now());
    }
  }, [count, licenseVerified]);
  const handleElapsedTime = useCallback(
    (elapsedSeconds) => {
      if (elapsedSeconds > 3) {
        remindUnlicensedUse();
      }
      if (hasSendFirstMessage() && elapsedSeconds > 0) {
        setFlag25(true);
        clearFirstMessageQuery();
      }
    },
    [clearFirstMessageQuery, remindUnlicensedUse],
  );
  const updateFlag = () => {
    setFlag8(true);
  };
  const handleOpenManageSharedLinks = (shareType) => {
    const isShareType = Object.values(shareTypes).includes(shareType);
    setInitialType(isShareType ? shareType : null);
    if (isShareType) {
      setCount((previousCount) => previousCount + 1);
    }
    setFlag5(true);
  };
  const updateChatID = useCallback((chatID) => {
    setChatID(chatID);
  }, []);
  const handleExportChats = useCallback(
    (chatIDs) =>
      exportChats(
        {
          chatStoreRef,
          serverHostConfig,
        },
        chatIDs,
      ),
    [serverHostConfig],
  );
  const handleSearchChats = useCallback(
    async (query, options) =>
      await chatStoreRef.current.searchChats(query, options),
    [],
  );
  const updateFlag2 = useCallback(() => {
    setFlag(true);
  }, []);
  const openPlugins = useCallback((plugin) => {
    if (plugin) {
      setIsOpen(true);
      setPlugin(plugin);
    } else updateCurrentTab("plugins");
  }, []);
  const handleScheduleSync = useCallback(
    async (items, folderID) => {
      mergeUpdatedChats(
        await chatStoreRef.current.bulkUpdateChatFields(
          items.reduce((accumulator, item) => {
            accumulator[item] = {
              folderID,
              updatedAt: new Date(),
              syncedAt: null,
            };
            return accumulator;
          }, {}),
        ),
      );
      scheduleSync();
    },
    [scheduleSync, mergeUpdatedChats],
  );
  const hasManaged = useCallback(
    (feature) =>
      !!hostConfig.managed || hasPlanFeature(feature, licensePayload),
    [licensePayload, hostConfig],
  );
  const getSystemCharacter = hostConfig.defaultCharacterID
    ? getSystemCharacters.find(
        (getSystemCharacter) =>
          getSystemCharacter.id === hostConfig.defaultCharacterID,
      )
    : undefined;
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
    "showWorkspaceBar",
    hostConfig.chatFeatures,
  );
  const licenseContext = useMemo(
    () => ({
      serverHostConfig,
      licensePayload,
      userCanUse: hasManaged,
      lastVerifiedToken,
      userDataStoreRef: chatStoreRef,
      decryptPassword,
    }),
    [
      serverHostConfig,
      licensePayload,
      hasManaged,
      lastVerifiedToken,
      decryptPassword,
    ],
  );
  return {
    handleExportChats,
    handleOpenManageSharedLinks,
    helper: updateFlag,
    isChatFeatureEnabledResult,
    value29: handleElapsedTime,
    value30: updateChatID,
    value31: handleSearchChats,
    value32: updateFlag2,
    value33: openPlugins,
    value34: handleScheduleSync,
    value36: getSystemCharacter,
    value37: licenseContext,
  };
}
