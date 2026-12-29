import type { Memory } from "../../../shared/types";
import { MemoryResults } from "./MemoryResults.tsx";

import { useDeletedMemoryIDs } from "../agentPreferences.ts";
import { useFolderList } from "../../chat/history/chatListPreferences.ts";
import {
  MEMORY_SCOPE_GLOBAL,
  MEMORY_SCOPE_AGENT,
  MEMORY_SCOPE_PROJECT,
  getMemoryScopeLabel,
} from "../memoriesHelpers.ts";

import {
  filterMemoriesByScopes,
  getMemoryTitleAndDescription,
} from "../memoryCommandRuntimeHelpers.ts";
import { removeMemory, EMPTY_MEMORIES } from "../MemoryCommandRuntime.ts";
import { localizeExamplesFolderTitle } from "../../chat/history/ExamplesFolderLocalization.ts";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.tsx";
import { useUserCharacters } from "../useUserCharacters.ts";
import { useUserMemories } from "../../../services/sync/useUserMemories.ts";
import { useSession } from "../../../services/sync/Session.ts";
import { i18n } from "@lingui/core";

import { useCallback, useMemo, useState } from "react";

export function MemoryBrowser() {
  const { userMemories, setUserMemories } = useUserMemories();
  const [, setDeletedMemoryIDs] = useDeletedMemoryIDs([]);
  const { scheduleSync } = useSession();
  const [userCharacters] = useUserCharacters(null);
  const [folderList] = useFolderList([]);
  const chatRuntimeContext = useChatRuntimeContext();
  const [scopeFilter, setScopeFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [memory, setMemory] = useState<((item: null) => void) | null | undefined>(null);
  const systemCharacters = useMemo(
    () => chatRuntimeContext?.serverHostConfig?.systemCharacters || [],
    [chatRuntimeContext?.serverHostConfig?.systemCharacters],
  );
  const agentTitlesByID = useMemo(() => {
    const characterNames = new Map();
    for (const item of [...(userCharacters || []), ...systemCharacters]) {
      if (item?.id) {
        characterNames.set(item.id, item.title || item.id);
      }
    }
    return characterNames;
  }, [userCharacters, systemCharacters]);
  const projectTitlesByID = useMemo(() => {
    const folderNames = new Map();
    for (const folder of folderList || []) {
      if (folder?.id) {
        folderNames.set(folder.id, localizeExamplesFolderTitle(folder) || folder.id);
      }
    }
    return folderNames;
  }, [folderList]);
  const store = useMemo(
    () => (Array.isArray(userMemories) ? userMemories : EMPTY_MEMORIES),
    [userMemories],
  );
  const memoryDetailsByID = useMemo(
    () => new Map(store.map((item) => [item.id, getMemoryTitleAndDescription(item)])),
    [store],
  );
  const agentIDs = useMemo(
    () =>
      [
        ...new Set(
          store
            .filter((item) => item.scope === "agent" && item.entityID)
            .map((item) => item.entityID),
        ),
      ].sort((left, right) =>
        (agentTitlesByID.get(left) || left).localeCompare(
          agentTitlesByID.get(right) || right,
          undefined,
          {
            sensitivity: "base",
          },
        ),
      ),
    [store, agentTitlesByID],
  );
  const projectIDs = useMemo(
    () =>
      [
        ...new Set(
          store
            .filter((item) => item.scope === "project" && item.entityID)
            .map((item) => item.entityID),
        ),
      ].sort((left, right) =>
        (projectTitlesByID.get(left) || left).localeCompare(
          projectTitlesByID.get(right) || right,
          undefined,
          {
            sensitivity: "base",
          },
        ),
      ),
    [store, projectTitlesByID],
  );
  const scopeOptions = useMemo(
    () => [
      {
        scope: "global",
        entityID: null,
      },
      ...agentIDs.map((entityID) => ({
        scope: "agent",
        entityID,
      })),
      ...projectIDs.map((entityID) => ({
        scope: "project",
        entityID,
      })),
    ],
    [agentIDs, projectIDs],
  );
  const scopes = useMemo(() => {
    if (scopeFilter === "all") return scopeOptions;
    if (scopeFilter === MEMORY_SCOPE_GLOBAL)
      return [
        {
          scope: "global",
          entityID: null,
        },
      ];
    if (scopeFilter === MEMORY_SCOPE_AGENT)
      return agentIDs.map((entityID) => ({
        scope: "agent",
        entityID,
      }));
    if (scopeFilter === MEMORY_SCOPE_PROJECT)
      return projectIDs.map((entityID) => ({
        scope: "project",
        entityID,
      }));
    return scopeOptions;
  }, [scopeFilter, scopeOptions, agentIDs, projectIDs]);
  const getScope = useCallback(
    ({ scope, entityID }: { scope: any; entityID: string }) => {
      if (scope === "global")
        return i18n._({
          id: "2GT3Hf" /* Global */,
        });
      if (scope === "agent")
        return (
          agentTitlesByID.get(entityID) ||
          i18n._({
            id: "Ef7StM" /* Unknown */,
          })
        );
      if (scope === "project")
        return (
          projectTitlesByID.get(entityID) ||
          i18n._({
            id: "Ef7StM" /* Unknown */,
          })
        );
      return scope;
    },
    [agentTitlesByID, projectTitlesByID],
  );
  const sortedMemories = useMemo(() => {
    const newestMemories = filterMemoriesByScopes({
      store,
      scopes,
    }).sort(
      (left, right) => (new Date(right.updatedAt) as any) - (new Date(left.updatedAt) as any),
    );
    const lowerCased = searchText.trim().toLowerCase();
    return lowerCased
      ? newestMemories.filter((item) =>
          [
            memoryDetailsByID.get(item.id)!.title,
            item.detail,
            getMemoryScopeLabel(item.scope),
            getScope({
              scope: item.scope,
              entityID: item.entityID,
            }),
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase()
            .includes(lowerCased),
        )
      : newestMemories;
  }, [store, memoryDetailsByID, scopes, searchText, getScope]);
  const scopeFilterOptions = useMemo(
    () => [
      {
        value: "all",
        label: i18n._({
          id: "pcp7Qu" /* All memories */,
        }),
      },
      {
        value: MEMORY_SCOPE_GLOBAL,
        label: i18n._({
          id: "2GT3Hf" /* Global */,
        }),
      },
      {
        value: MEMORY_SCOPE_AGENT,
        label: i18n._({
          id: "iEQQyu" /* Agent */,
        }),
      },
      {
        value: MEMORY_SCOPE_PROJECT,
        label: i18n._({
          id: "e0NrBM" /* Project */,
        }),
      },
    ],
    [],
  );
  const deleteMemory = async (memoryToDelete: Memory) => {
    await setUserMemories(
      (previousUserMemories) =>
        removeMemory({
          store: previousUserMemories,
          id: memoryToDelete.id,
        }).store,
    );
    setDeletedMemoryIDs((previousDeletedMemoryIDs: string[]) => [
      ...previousDeletedMemoryIDs,
      memoryToDelete.id,
    ]);
    scheduleSync();
  };
  const emptyMessage =
    store.length === 0
      ? i18n._({
          id: "Tpp4Di" /* Nothing saved yet. */,
        })
      : i18n._({
          id: "1EWoXy" /* No matching memories. */,
        });
  return (
    <MemoryResults
      searchText={searchText}
      setSearchText={setSearchText}
      scopeFilter={scopeFilter}
      setScopeFilter={setScopeFilter}
      scopeOptions={scopeFilterOptions}
      sortedMemories={sortedMemories}
      emptyMessage={emptyMessage}
      getScope={getScope}
      setMemory={setMemory}
      memoryDetailsByID={memoryDetailsByID}
      deleteMemory={deleteMemory}
      memory={memory}
    />
  );
}
