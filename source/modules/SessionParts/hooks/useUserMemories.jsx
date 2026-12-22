import {
  EMPTY_MEMORIES,
  filterMemoriesByScopes,
} from "../../agents/MemoryCommandRuntime.jsx";
import { useCallback, useEffect, useState } from "react";
import { getAppStorage } from "../../Storage.jsx";
import { USER_MEMORIES_STORAGE_KEY } from "../data/USER_MEMORIES_STORAGE_KEY.jsx";
import { UPDATE_USER_MEMORIES_EVENT } from "../data/UPDATE_USER_MEMORIES_EVENT.jsx";
import { serialQueue } from "../../Session.jsx";
export const useUserMemories = (value = EMPTY_MEMORIES) => {
  const [userMemories, setState] = useState(value);
  const [loaded, setFlag] = useState(false);
  useEffect(() => {
    const handleSerialQueue = () =>
      serialQueue(async () => {
        const value2 = await getAppStorage().get(USER_MEMORIES_STORAGE_KEY);
        setState(Array.isArray(value2) ? value2 : EMPTY_MEMORIES);
        setFlag(true);
      });
    handleSerialQueue();
    window.addEventListener(UPDATE_USER_MEMORIES_EVENT, handleSerialQueue);
    return () => {
      window.removeEventListener(UPDATE_USER_MEMORIES_EVENT, handleSerialQueue);
    };
  }, []);
  const setUserMemories = useCallback(
    (callback) =>
      serialQueue(async () => {
        const value2 = await getAppStorage().get(USER_MEMORIES_STORAGE_KEY);
        const value4 = Array.isArray(value2) ? value2 : EMPTY_MEMORIES;
        const state2 =
          typeof callback == "function" ? callback(value4) : callback;
        setState(state2);
        await getAppStorage().set(USER_MEMORIES_STORAGE_KEY, state2);
        window.dispatchEvent(new Event(UPDATE_USER_MEMORIES_EVENT));
      }),
    [],
  );
  const getLatestUserMemories = useCallback(
    () =>
      serialQueue(async () => {
        const value2 = await getAppStorage().get(USER_MEMORIES_STORAGE_KEY);
        return Array.isArray(value2) ? value2 : EMPTY_MEMORIES;
      }),
    [],
  );
  const getMemoriesByEntity = useCallback(
    ({ entity, entityID }) => {
      const store = Array.isArray(userMemories) ? userMemories : EMPTY_MEMORIES;
      return filterMemoriesByScopes({
        store,
        scopes: [
          {
            scope: entity,
            entityID,
          },
        ],
      }).sort(
        (left, right) => new Date(right.updatedAt) - new Date(left.updatedAt),
      );
    },
    [userMemories],
  );
  return {
    userMemories,
    setUserMemories,
    loaded,
    getLatestUserMemories,
    getMemoriesByEntity,
  };
};
