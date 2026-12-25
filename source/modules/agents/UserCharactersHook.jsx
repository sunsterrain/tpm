import { useCallback, useEffect, useState } from "react";
import "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
const useUserCharacters = (initialCharacters = []) => {
  const [state, setState] = useState(initialCharacters);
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
    useCallback(async (charactersOrUpdater) => {
      const storedUserCharacters =
        (await getAppStorage().get("TM_useUserCharacters")) || [];
      const nextCharacters =
        typeof charactersOrUpdater == "function"
          ? charactersOrUpdater(storedUserCharacters)
          : charactersOrUpdater;
      setState(nextCharacters);
      await getAppStorage().set("TM_useUserCharacters", nextCharacters);
      {
        const event = new Event("update-user-characters");
        window.dispatchEvent(event);
      }
    }, []),
  ];
};
export { useUserCharacters };
