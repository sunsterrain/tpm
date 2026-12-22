import * as React from "react";
import "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
const useUserCharacters = (value = []) => {
  let [state, setState] = React.useState(value);
  React.useEffect(() => {
    let callback = async () => {
      setState((await getAppStorage().get("TM_useUserCharacters")) || []);
    };
    callback();
    window.addEventListener("update-user-characters", callback);
    return () => {
      window.removeEventListener("update-user-characters", callback);
    };
  }, []);
  return [
    state,
    React.useCallback(async (callback) => {
      let value2 = (await getAppStorage().get("TM_useUserCharacters")) || [],
        state2 = typeof callback == "function" ? callback(value2) : callback;
      setState(state2);
      await getAppStorage().set("TM_useUserCharacters", state2);
      {
        let event = new Event("update-user-characters");
        window.dispatchEvent(event);
      }
    }, []),
  ];
};
export { useUserCharacters };
