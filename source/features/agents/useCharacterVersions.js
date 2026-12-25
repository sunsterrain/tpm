import { useCallback, useState, useMemo, useEffect } from "react";
import { getAppStorage } from "../../services/storage/Storage.js";
import { v4 as uuidv4 } from "uuid";

/** Loads and records the saved versions of an agent. */
export function useCharacterVersions(editingCharacter) {
  const loadCharacterVersions = useCallback(
    async (characterID) => (await getAppStorage().get("CHARACTER_VERSIONS_" + characterID)) || [],
    [],
  );
  const { getCharacterVersions, recordNewCharacterVersion, deleteAllCharacterVersions } = {
    getCharacterVersions: loadCharacterVersions,
    recordNewCharacterVersion: useCallback(async ({ characterID, versionData, revertedFromID }) => {
      const versions = await getAppStorage().get("CHARACTER_VERSIONS_" + characterID);
      const nextVersions = [
        {
          id: uuidv4(),
          createdAt: Date.now(),
          data: versionData,
          revertedFromID,
        },
        ...(versions || []),
      ];
      await getAppStorage().set("CHARACTER_VERSIONS_" + characterID, nextVersions);
    }, []),
    deleteAllCharacterVersions: useCallback(async (characterID) => {
      await getAppStorage().del("CHARACTER_VERSIONS_" + characterID);
    }, []),
  };
  const [characterVersions, setCharacterVersions] = useState([]);
  const historyVersions = useMemo(
    () =>
      characterVersions?.map((characterVersion) => ({
        id: characterVersion.id,
        createdAt: characterVersion.createdAt,
        revertedFromID: characterVersion.revertedFromID,
      })) || [],
    [characterVersions],
  );
  const updateItems = useCallback(
    async (editingCharacterID) => {
      setCharacterVersions(await getCharacterVersions(editingCharacterID));
    },
    [getCharacterVersions],
  );
  useEffect(() => {
    if (editingCharacter) {
      updateItems(editingCharacter.id);
    } else {
      setCharacterVersions([]);
    }
  }, [editingCharacter, updateItems]);
  return {
    recordNewCharacterVersion,
    deleteAllCharacterVersions,
    characterVersions,
    historyVersions,
  };
}
