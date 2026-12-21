import {
  EMPTY_MEMORIES,
  filterMemoriesByScopes,
} from "../../agents/MemoryCommandRuntime.jsx";
import * as React from "react";
import { getAppStorage } from "../../Storage.jsx";
import { text } from "../data/text.jsx";
import { text2 } from "../data/text2.jsx";
import { serialQueue } from "../../Session.jsx";
export let useUserMemories = (value = EMPTY_MEMORIES) => {
  let [state, setState] = React.useState(value),
    [flag, setFlag] = React.useState(false);
  React.useEffect(() => {
    let callback = () =>
      serialQueue(async () => {
        let value2 = await getAppStorage().get(text);
        setState(Array.isArray(value2) ? value2 : EMPTY_MEMORIES);
        setFlag(true);
      });
    callback();
    window.addEventListener(text2, callback);
    return () => {
      window.removeEventListener(text2, callback);
    };
  }, []);
  let value3 = React.useCallback(
      (callback) =>
        serialQueue(async () => {
          let value2 = await getAppStorage().get(text),
            value4 = Array.isArray(value2) ? value2 : EMPTY_MEMORIES,
            state2 =
              "function" == typeof callback ? callback(value4) : callback;
          setState(state2);
          await getAppStorage().set(text, state2);
          window.dispatchEvent(new Event(text2));
        }),
      [],
    ),
    value5 = React.useCallback(
      () =>
        serialQueue(async () => {
          let value2 = await getAppStorage().get(text);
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
