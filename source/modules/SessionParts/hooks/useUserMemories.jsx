import {
  EMPTY_MEMORIES,
  filterMemoriesByScopes,
} from "../../agents/MemoryCommandRuntime.jsx";
import * as React from "react";
import { getAppStorage } from "../../Storage.jsx";
import { USER_MEMORIES_STORAGE_KEY } from "../data/text.jsx";
import { UPDATE_USER_MEMORIES_EVENT } from "../data/text2.jsx";
import { serialQueue } from "../../Session.jsx";
export let useUserMemories = (value = EMPTY_MEMORIES) => {
  let [state, setState] = React.useState(value),
    [flag, setFlag] = React.useState(false);
  React.useEffect(() => {
    let callback = () =>
      serialQueue(async () => {
        let value2 = await getAppStorage().get(USER_MEMORIES_STORAGE_KEY);
        setState(Array.isArray(value2) ? value2 : EMPTY_MEMORIES);
        setFlag(true);
      });
    callback();
    window.addEventListener(UPDATE_USER_MEMORIES_EVENT, callback);
    return () => {
      window.removeEventListener(UPDATE_USER_MEMORIES_EVENT, callback);
    };
  }, []);
  let value3 = React.useCallback(
      (callback) =>
        serialQueue(async () => {
          let value2 = await getAppStorage().get(USER_MEMORIES_STORAGE_KEY),
            value4 = Array.isArray(value2) ? value2 : EMPTY_MEMORIES,
            state2 =
              typeof callback == "function" ? callback(value4) : callback;
          setState(state2);
          await getAppStorage().set(USER_MEMORIES_STORAGE_KEY, state2);
          window.dispatchEvent(new Event(UPDATE_USER_MEMORIES_EVENT));
        }),
      [],
    ),
    value5 = React.useCallback(
      () =>
        serialQueue(async () => {
          let value2 = await getAppStorage().get(USER_MEMORIES_STORAGE_KEY);
          return Array.isArray(value2) ? value2 : EMPTY_MEMORIES;
        }),
      [],
    ),
    value6 = React.useCallback(
      ({ entity, entityID }) => {
        let value2 = Array.isArray(state) ? state : EMPTY_MEMORIES;
        return filterMemoriesByScopes({
          store: value2,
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
      [state],
    );
  return {
    userMemories: state,
    setUserMemories: value3,
    loaded: flag,
    getLatestUserMemories: value5,
    getMemoriesByEntity: value6,
  };
};
