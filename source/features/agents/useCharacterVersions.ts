import type { AgentVersion } from "../../shared/types";
import { useCallback, useState, useMemo, useEffect } from "react";
import { getAppStorage } from "../../services/storage/Storage.ts";
import { v4 as uuidv4 } from "uuid";

/** Loads and records the saved versions of an agent. */
export function useCharacterVersions(editingCharacter: any) {
  const loadCharacterVersions = useCallback(
    async (characterID: string) =>
      (await getAppStorage().get("CHARACTER_VERSIONS_" + characterID)) || [],
    [],
  );
  const { getCharacterVersions, recordNewCharacterVersion, deleteAllCharacterVersions } = {
    getCharacterVersions: loadCharacterVersions,
    recordNewCharacterVersion: useCallback(
      async ({
        characterID,
        versionData,
        revertedFromID,
      }: {
        characterID: string;
        versionData: any;
        revertedFromID: string;
      }) => {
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
      },
      [],
    ),
    deleteAllCharacterVersions: useCallback(async (characterID: string) => {
      await getAppStorage().del("CHARACTER_VERSIONS_" + characterID);
    }, []),
  };
  const [characterVersions, setCharacterVersions] = useState<AgentVersion[]>([]);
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
    async (editingCharacterID: string) => {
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
