import { useCallback, useEffect, useState } from "react";
import "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
const useUserCharacters = (initialCharacters = []) => {
  const [userCharacters, setUserCharacters] = useState(initialCharacters);
  useEffect(() => {
    const updateState = async () => {
      setUserCharacters(
        (await getAppStorage().get("TM_useUserCharacters")) || [],
      );
    };
    updateState();
    window.addEventListener("update-user-characters", updateState);
    return () => {
      window.removeEventListener("update-user-characters", updateState);
    };
  }, []);
  return [
    userCharacters,
    useCallback(async (charactersOrUpdater) => {
      const storedUserCharacters =
        (await getAppStorage().get("TM_useUserCharacters")) || [];
      const nextCharacters =
        typeof charactersOrUpdater == "function"
          ? charactersOrUpdater(storedUserCharacters)
          : charactersOrUpdater;
      setUserCharacters(nextCharacters);
      await getAppStorage().set("TM_useUserCharacters", nextCharacters);
      {
        const event = new Event("update-user-characters");
        window.dispatchEvent(event);
      }
    }, []),
  ];
};
export { useUserCharacters };
