import { useCallback, useEffect, useState } from "react";
import { getAppStorage } from "../../services/storage/Storage.ts";

export const useUserCharacters = (initialCharacters: any[] | null = []) => {
  const [userCharacters, setUserCharacters] = useState(initialCharacters);
  useEffect(() => {
    const reloadUserCharacters = async () => {
      setUserCharacters((await getAppStorage().get("TM_useUserCharacters")) || []);
    };
    reloadUserCharacters();
    window.addEventListener("update-user-characters", reloadUserCharacters);
    return () => {
      window.removeEventListener("update-user-characters", reloadUserCharacters);
    };
  }, []);
  return [
    userCharacters,
    useCallback(async (charactersOrUpdater: (storedUserCharacters: any) => any) => {
      const storedUserCharacters = (await getAppStorage().get("TM_useUserCharacters")) || [];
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
  ] as const;
};
