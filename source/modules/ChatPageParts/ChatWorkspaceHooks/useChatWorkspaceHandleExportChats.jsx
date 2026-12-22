import * as React from "react";
import {
  shareTypes,
  hasPlanFeature,
  isChatFeatureEnabled,
} from "../../ChatUtilities.jsx";
import { chatWorkspaceCallback5 } from "../ChatWorkspaceHandlers/chatWorkspaceCallback5.jsx";
export function useChatWorkspaceHandleExportChats({
  callback15,
  callback16,
  callback3,
  callback8,
  chatStoreRef,
  count2,
  hostConfig,
  items2,
  lastVerifiedToken,
  licensePayload,
  licenseVerified,
  scheduleSync,
  serverHostConfig,
  setChatID2,
  setCount,
  setCount2,
  setFlag10,
  setFlag25,
  setFlag5,
  setFlag6,
  setFlag8,
  setInitialType,
  setIsOpen,
  setPlugin,
  text3,
}) {
  let callback22 = React.useCallback(() => {
    let value = Math.floor((Date.now() - count2) / 1e3);
    if (licenseVerified === false && value > 120) {
      setFlag6(true);
      setCount2(Date.now());
    }
  }, [count2, licenseVerified]);
  let value29 = React.useCallback(
    (value) => {
      value > 3 && callback22();
      if (callback15() && value > 0) {
        setFlag25(true);
        callback16();
      }
    },
    [callback16, callback22],
  );
  let helper = () => {
    setFlag8(true);
  };
  let handleOpenManageSharedLinks = (value) => {
    let value3 = Object.values(shareTypes).includes(value);
    setInitialType(value3 ? value : null);
    value3 && setCount((previousCount) => previousCount + 1);
    setFlag5(true);
  };
  let value30 = React.useCallback((chatID22) => {
    setChatID2(chatID22);
  }, []);
  let handleExportChats = React.useCallback(
    (value) =>
      chatWorkspaceCallback5(
        {
          chatStoreRef,
          serverHostConfig,
        },
        value,
      ),
    [serverHostConfig],
  );
  let value31 = React.useCallback(
    async (value, value3) =>
      await chatStoreRef.current.searchChats(value, value3),
    [],
  );
  let value32 = React.useCallback(() => {
    setFlag10(true);
  }, []);
  let value33 = React.useCallback((plugin2) => {
    if (plugin2) {
      setIsOpen(true);
      setPlugin(plugin2);
    } else callback8("plugins");
  }, []);
  let value34 = React.useCallback(
    async (items, value) => {
      callback3(
        await chatStoreRef.current.bulkUpdateChatFields(
          items.reduce((accumulator, item) => {
            accumulator[item] = {
              folderID: value,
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
  let value35 = React.useCallback(
    (value) => !!hostConfig.managed || hasPlanFeature(value, licensePayload),
    [licensePayload, hostConfig],
  );
  let value36 = hostConfig.defaultCharacterID
    ? items2.find((item) => item.id === hostConfig.defaultCharacterID)
    : undefined;
  let isChatFeatureEnabledResult = isChatFeatureEnabled(
    "showWorkspaceBar",
    hostConfig.chatFeatures,
  );
  let value37 = React.useMemo(
    () => ({
      serverHostConfig,
      licensePayload,
      userCanUse: value35,
      lastVerifiedToken,
      userDataStoreRef: chatStoreRef,
      decryptPassword: text3,
    }),
    [serverHostConfig, licensePayload, value35, lastVerifiedToken, text3],
  );
  return {
    handleExportChats,
    handleOpenManageSharedLinks,
    helper,
    isChatFeatureEnabledResult,
    value29,
    value30,
    value31,
    value32,
    value33,
    value34,
    value36,
    value37,
  };
}
