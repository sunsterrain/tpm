import { useCallback, useEffect, useState } from "react";
import "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import {
  isSkillPlugin,
  isDeepEqual,
  createSerialQueue,
} from "../ChatUtilities.jsx";
const text = "TM_useInstalledPlugins";
const UPDATE_INSTALLED_PLUGINS_EVENT = "update-user-installed-plugins";
const serialQueue = createSerialQueue();
const useInstalledPlugins = (preloadedInstalledPlugins = []) => {
  const [state, setState] = useState(preloadedInstalledPlugins);
  const [flag, setFlag] = useState(false);
  useEffect(() => {
    const value2 = Object.fromEntries(
      BuiltInPluginCatalog.map((item) => [item.uuid, item]),
    );
    const handleSerialQueue = () =>
      serialQueue(async () => {
        const items = await getAppStorage().get(text);
        const mapped =
          items?.map((item) => {
            if (isSkillPlugin(item)) return item;
            const value2Entry = value2[item.sourceUUID || item.uuid];
            return value2Entry
              ? {
                  ...item,
                  ...value2Entry,
                  uuid: item.uuid,
                  createdAt: item.createdAt,
                }
              : item;
          }) || [];
        setState((previousState) =>
          isDeepEqual(previousState, mapped) ? previousState : mapped,
        );
        setFlag(true);
      });
    handleSerialQueue();
    window.addEventListener(UPDATE_INSTALLED_PLUGINS_EVENT, handleSerialQueue);
    return () => {
      window.removeEventListener(
        UPDATE_INSTALLED_PLUGINS_EVENT,
        handleSerialQueue,
      );
    };
  }, []);
  return [
    state,
    useCallback(
      (callback) =>
        serialQueue(async () => {
          const value2 = (await getAppStorage().get(text)) || [];
          const state2 =
            typeof callback == "function" ? callback(value2) : callback;
          setState(state2);
          await getAppStorage().set(text, state2);
          window.dispatchEvent(new Event(UPDATE_INSTALLED_PLUGINS_EVENT));
        }),
      [],
    ),
    flag,
  ];
};
export { useInstalledPlugins };
