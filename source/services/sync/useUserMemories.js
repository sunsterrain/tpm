import { filterMemoriesByScopes } from "../../features/agents/memoryCommandRuntimeHelpers.js";
import { EMPTY_MEMORIES } from "../../features/agents/MemoryCommandRuntime.js";
import { useCallback, useEffect, useState } from "react";
import { getAppStorage } from "../storage/Storage.js";
import {
  USER_MEMORIES_STORAGE_KEY,
  UPDATE_USER_MEMORIES_EVENT,
} from "./userMemoriesKeys.js";
import { serialQueue } from "./Session.js";

export const useUserMemories = (initialMemories = EMPTY_MEMORIES) => {
  const [userMemories, setMemoriesState] = useState(initialMemories);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const handleSerialQueue = () =>
      serialQueue(async () => {
        const storedMemories = await getAppStorage().get(
          USER_MEMORIES_STORAGE_KEY,
        );
        setMemoriesState(
          Array.isArray(storedMemories) ? storedMemories : EMPTY_MEMORIES,
        );
        setLoaded(true);
      });
    handleSerialQueue();
    window.addEventListener(UPDATE_USER_MEMORIES_EVENT, handleSerialQueue);
    return () => {
      window.removeEventListener(UPDATE_USER_MEMORIES_EVENT, handleSerialQueue);
    };
  }, []);
  const setUserMemories = useCallback(
    (memoriesOrUpdater) =>
      serialQueue(async () => {
        const storedMemories = await getAppStorage().get(
          USER_MEMORIES_STORAGE_KEY,
        );
        const currentMemories = Array.isArray(storedMemories)
          ? storedMemories
          : EMPTY_MEMORIES;
        const nextMemories =
          typeof memoriesOrUpdater == "function"
            ? memoriesOrUpdater(currentMemories)
            : memoriesOrUpdater;
        setMemoriesState(nextMemories);
        await getAppStorage().set(USER_MEMORIES_STORAGE_KEY, nextMemories);
        window.dispatchEvent(new Event(UPDATE_USER_MEMORIES_EVENT));
      }),
    [],
  );
  const getLatestUserMemories = useCallback(
    () =>
      serialQueue(async () => {
        const storedMemories = await getAppStorage().get(
          USER_MEMORIES_STORAGE_KEY,
        );
        return Array.isArray(storedMemories) ? storedMemories : EMPTY_MEMORIES;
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
