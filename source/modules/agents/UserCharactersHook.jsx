import { useCallback, useEffect, useState } from "react";
import "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
const useUserCharacters = (value = []) => {
  const [state, setState] = useState(value);
  useEffect(() => {
    const updateState = async () => {
      setState((await getAppStorage().get("TM_useUserCharacters")) || []);
    };
    updateState();
    window.addEventListener("update-user-characters", updateState);
    return () => {
      window.removeEventListener("update-user-characters", updateState);
    };
  }, []);
  return [
    state,
    useCallback(async (callback) => {
      const useUserCharacters =
        (await getAppStorage().get("TM_useUserCharacters")) || [];
      const state2 =
        typeof callback == "function" ? callback(useUserCharacters) : callback;
      setState(state2);
      await getAppStorage().set("TM_useUserCharacters", state2);
      {
        const event = new Event("update-user-characters");
        window.dispatchEvent(event);
      }
    }, []),
  ];
};
export { useUserCharacters };
