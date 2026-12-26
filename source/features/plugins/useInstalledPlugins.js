import { useCallback, useEffect, useState } from "react";
import { getAppStorage } from "../../services/storage/Storage.js";
import BuiltInPluginCatalog from "./catalog/BuiltInPluginCatalog.js";
import { isSkillPlugin } from "../agents/skills.js";
import { createSerialQueue } from "../../shared/utils/asyncTasks.js";
import { isDeepEqual } from "../../shared/utils/data.js";

const INSTALLED_PLUGINS_KEY = "TM_useInstalledPlugins";
const UPDATE_INSTALLED_PLUGINS_EVENT = "update-user-installed-plugins";
const serialQueue = createSerialQueue();
export const useInstalledPlugins = (preloadedInstalledPlugins = []) => {
  const [installedPlugins, setInstalledPlugins] = useState(
    preloadedInstalledPlugins,
  );
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    const builtInPluginsByUUID = Object.fromEntries(
      BuiltInPluginCatalog.map((item) => [item.uuid, item]),
    );
    const handleSerialQueue = () =>
      serialQueue(async () => {
        const savedPlugins = await getAppStorage().get(INSTALLED_PLUGINS_KEY);
        const nextPlugins =
          savedPlugins?.map((item) => {
            if (isSkillPlugin(item)) return item;
            const builtInPlugin =
              builtInPluginsByUUID[item.sourceUUID || item.uuid];
            return builtInPlugin
              ? {
                  ...item,
                  ...builtInPlugin,
                  uuid: item.uuid,
                  createdAt: item.createdAt,
                }
              : item;
          }) || [];
        setInstalledPlugins((previousState) =>
          isDeepEqual(previousState, nextPlugins) ? previousState : nextPlugins,
        );
        setIsLoaded(true);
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
    installedPlugins,
    useCallback(
      (pluginsOrUpdater) =>
        serialQueue(async () => {
          const storedPlugins =
            (await getAppStorage().get(INSTALLED_PLUGINS_KEY)) || [];
          const nextPlugins =
            typeof pluginsOrUpdater == "function"
              ? pluginsOrUpdater(storedPlugins)
              : pluginsOrUpdater;
          setInstalledPlugins(nextPlugins);
          await getAppStorage().set(INSTALLED_PLUGINS_KEY, nextPlugins);
          window.dispatchEvent(new Event(UPDATE_INSTALLED_PLUGINS_EVENT));
        }),
      [],
    ),
    isLoaded,
  ];
};
