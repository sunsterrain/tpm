import { useCallback, useMemo } from "react";
import {
  shareTypes,
  hasPlanFeature,
  isChatFeatureEnabled,
} from "../../ChatUtilities.jsx";
import { exportChats } from "../ChatWorkspaceHandlers/exportChats.jsx";
export function useChatWorkspaceHandleExportChats({
  callback15,
  callback16,
  recordResultCallback: callback3,
  callback8,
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
  const callback22 = useCallback(() => {
    const value = Math.floor((Date.now() - count) / 1e3);
    if (licenseVerified === false && value > 120) {
      setFlag6(true);
      setCount2(Date.now());
    }
  }, [count, licenseVerified]);
  const value29 = useCallback(
    (value) => {
      if (value > 3) {
        callback22();
      }
      if (callback15() && value > 0) {
        setFlag25(true);
        callback16();
      }
    },
    [callback16, callback22],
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
    (value) =>
      exportChats(
        {
          chatStoreRef,
          serverHostConfig,
        },
        value,
      ),
    [serverHostConfig],
  );
  const handleSearchChats = useCallback(
    async (value, value3) =>
      await chatStoreRef.current.searchChats(value, value3),
    [],
  );
  const updateFlag2 = useCallback(() => {
    setFlag(true);
  }, []);
  const value33 = useCallback((plugin) => {
    if (plugin) {
      setIsOpen(true);
      setPlugin(plugin);
    } else callback8("plugins");
  }, []);
  const handleScheduleSync = useCallback(
    async (items, folderID) => {
      callback3(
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
    [scheduleSync, callback3],
  );
  const hasManaged = useCallback(
    (value) => !!hostConfig.managed || hasPlanFeature(value, licensePayload),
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
  const value37 = useMemo(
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
    value29,
    value30: updateChatID,
    value31: handleSearchChats,
    value32: updateFlag2,
    value33,
    value34: handleScheduleSync,
    value36: getSystemCharacter,
    value37,
  };
}
