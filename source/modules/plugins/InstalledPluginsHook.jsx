import * as React from "react";
import "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import {
  isSkillPlugin,
  isDeepEqual,
  createSerialQueue,
} from "../ChatUtilities.jsx";
let text = "TM_useInstalledPlugins",
  text2 = "update-user-installed-plugins",
  serialQueue = createSerialQueue();
const useInstalledPlugins = (value = []) => {
  let [state, setState] = React.useState(value),
    [flag, setFlag] = React.useState(false);
  React.useEffect(() => {
    let value2 = Object.fromEntries(
        BuiltInPluginCatalog.map((item) => [item.uuid, item]),
      ),
      callback = () =>
        serialQueue(async () => {
          let items = await getAppStorage().get(text),
            mapped =
              items?.map((item) => {
                if (isSkillPlugin(item)) return item;
                let value2Entry = value2[item.sourceUUID || item.uuid];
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
    callback();
    window.addEventListener(text2, callback);
    return () => {
      window.removeEventListener(text2, callback);
    };
  }, []);
  return [
    state,
    React.useCallback(
      (callback) =>
        serialQueue(async () => {
          let value2 = (await getAppStorage().get(text)) || [],
            state2 =
              typeof callback == "function" ? callback(value2) : callback;
          setState(state2);
          await getAppStorage().set(text, state2);
          window.dispatchEvent(new Event(text2));
        }),
      [],
    ),
    flag,
  ];
};
export { useInstalledPlugins };
