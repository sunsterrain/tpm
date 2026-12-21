import * as React from "react";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { isSkillPlugin } from "../ChatUtilities.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { createSerialQueue } from "../ChatUtilities.jsx";
LocalStateApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let text = "TM_useInstalledPlugins",
  text2 = "update-user-installed-plugins",
  serialQueue = createSerialQueue();
const InstalledPluginsHook = (value = []) => {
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
              items?.map((value3) => {
                if (isSkillPlugin(value3)) return value3;
                let value2Entry = value2[value3.sourceUUID || value3.uuid];
                return value2Entry
                  ? {
                      ...value3,
                      ...value2Entry,
                      uuid: value3.uuid,
                      createdAt: value3.createdAt,
                    }
                  : value3;
              }) || [];
          setState((previousState) =>
            (0, ChatUtilitiesApi.aj)(previousState, mapped)
              ? previousState
              : mapped,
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
              "function" == typeof callback ? callback(value2) : callback;
          setState(state2);
          await getAppStorage().set(text, state2);
          window.dispatchEvent(new Event(text2));
        }),
      [],
    ),
    flag,
  ];
};
export { InstalledPluginsHook };
