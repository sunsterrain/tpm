import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { PrefixedSelect } from "../../../shared/ui/PrefixedSelect.jsx";
import { SearchInput } from "../../../shared/ui/SearchInput.jsx";
import { useDeletedMemoryIDs } from "../agentPreferences.js";
import { useFolderList } from "../../chat/history/chatListPreferences.js";
import {
  MEMORY_SCOPE_GLOBAL,
  MEMORY_SCOPE_AGENT,
  MEMORY_SCOPE_PROJECT,
  getMemoryScopeLabel,
  memoryScopeStyles,
} from "../memoriesHelpers.js";
import { MemoryDetailDialog } from "../MemoryDetailDialog.jsx";
import {
  filterMemoriesByScopes,
  getMemoryTitleAndDescription,
} from "../memoryCommandRuntimeHelpers.js";
import { handleStore2, EMPTY_MEMORIES } from "../MemoryCommandRuntime.js";
import { localizeExamplesFolderTitle } from "../../chat/history/ExamplesFolderLocalization.js";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { useUserCharacters } from "../useUserCharacters.js";
import { useUserMemories } from "../../../services/sync/useUserMemories.js";
import { useSession } from "../../../services/sync/Session.js";
import { i18n } from "@lingui/core";
import { formatDistanceToNow } from "date-fns";
import { Trans } from "@lingui/react";
import { useCallback, useMemo, useState } from "react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { MemoryTagChip } from "../../../shared/ui/text/MemoryTagChip.jsx";
import {
  MemoriesEmptyMessage,
  MemoryItem,
  MemoryItemOpenButton,
  MemoryItemTitle,
  MemorySearchRow,
} from "./MemorySearchInputElements.jsx";

function getUpdatedLabel(timestamp) {
  if (!timestamp) return "";
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime())
    ? ""
    : formatDistanceToNow(date, {
        addSuffix: true,
      });
}

export function MemorySearchInput() {
  const { userMemories, setUserMemories } = useUserMemories();
  const [, setDeletedMemoryIDs] = useDeletedMemoryIDs([]);
  const { scheduleSync } = useSession();
  const [userCharacters] = useUserCharacters(null);
  const [folderList] = useFolderList([]);
  const chatRuntimeContext = useChatRuntimeContext();
  const [scopeFilter, setScopeFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [memory, setMemory] = useState(null);
  const systemCharacters = useMemo(
    () => chatRuntimeContext?.serverHostConfig?.systemCharacters || [],
    [chatRuntimeContext?.serverHostConfig?.systemCharacters],
  );
  const agentTitlesByID = useMemo(() => {
    const map = new Map();
    for (const item of [...(userCharacters || []), ...systemCharacters]) {
      if (item?.id) {
        map.set(item.id, item.title || item.id);
      }
    }
    return map;
  }, [userCharacters, systemCharacters]);
  const projectTitlesByID = useMemo(() => {
    const map = new Map();
    for (const folder of folderList || []) {
      if (folder?.id) {
        map.set(folder.id, localizeExamplesFolderTitle(folder) || folder.id);
      }
    }
    return map;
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
  const scopes = useMemo(
    () =>
      scopeFilter === "all"
        ? scopeOptions
        : scopeFilter === MEMORY_SCOPE_GLOBAL
          ? [
              {
                scope: "global",
                entityID: null,
              },
            ]
          : scopeFilter === MEMORY_SCOPE_AGENT
            ? agentIDs.map((entityID) => ({
                scope: "agent",
                entityID,
              }))
            : scopeFilter === MEMORY_SCOPE_PROJECT
              ? projectIDs.map((entityID) => ({
                  scope: "project",
                  entityID,
                }))
              : scopeOptions,
    [scopeFilter, scopeOptions, agentIDs, projectIDs],
  );
  const getScope = useCallback(
    ({ scope, entityID }) =>
      scope === "global"
        ? i18n._({
            id: "2GT3Hf" /* Global */,
          })
        : scope === "agent"
          ? agentTitlesByID.get(entityID) ||
            i18n._({
              id: "Ef7StM" /* Unknown */,
            })
          : scope === "project"
            ? projectTitlesByID.get(entityID) ||
              i18n._({
                id: "Ef7StM" /* Unknown */,
              })
            : scope,
    [agentTitlesByID, projectTitlesByID],
  );
  const getSorted = useMemo(() => {
    const sorted = filterMemoriesByScopes({
      store,
      scopes,
    }).sort((left, right) => new Date(right.updatedAt) - new Date(left.updatedAt));
    const lowerCased = searchText.trim().toLowerCase();
    return lowerCased
      ? sorted.filter((item) =>
          [
            memoryDetailsByID.get(item.id).title,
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
      : sorted;
  }, [store, memoryDetailsByID, scopes, searchText, getScope]);
  const options = useMemo(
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
  const handleScheduleSync = async (memoryToDelete) => {
    await setUserMemories(
      (previousUserMemories) =>
        handleStore2({
          store: previousUserMemories,
          id: memoryToDelete.id,
        }).store,
    );
    setDeletedMemoryIDs((previousDeletedMemoryIDs) => [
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
    <Stack space="5">
      <Row fullWidth minZero gap="2">
        <SearchInput
          data-element-id="memory-search-input"
          containerClassName="min-w-0 flex-1"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder={i18n._({
            id: "r99gSl" /* Find memories */,
          })}
        />
        <PrefixedSelect
          data-element-id="memory-scope-filter-select"
          value={scopeFilter}
          onChange={(event) => setScopeFilter(event.target.value)}
          options={options}
          containerClassName="!w-auto !min-w-0 !grow-0 shrink-0"
          className="!w-auto"
        />
      </Row>
      {getSorted.length === 0 ? (
        <MemoriesEmptyMessage>{emptyMessage}</MemoriesEmptyMessage>
      ) : (
        <Stack as="ul" space="1">
          {getSorted.map((item) => {
            const callback2Result =
              item.scope === "global"
                ? getMemoryScopeLabel(item.scope)
                : getScope({
                    scope: item.scope,
                    entityID: item.entityID,
                  });
            const updatedLabel = getUpdatedLabel(item.updatedAt);
            const memoryScopeStyle = memoryScopeStyles[item.scope] || memoryScopeStyles.global;
            const Icon = memoryScopeStyle.Icon;
            return (
              <MemoryItem
                as="li"
                data-element-id="memory-item"
                data-element-key={item.id}
                key={item.id}
              >
                <MemoryItemOpenButton
                  data-element-id="memory-item-open-button"
                  type="button"
                  onClick={() => setMemory(item)}
                >
                  <CenteredRow
                    noShrink
                    rounded="lg"
                    mt="0.5"
                    className={`h-8 w-8 ${memoryScopeStyle.className}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </CenteredRow>
                  <Stack minZero>
                    <MemoryItemTitle>{memoryDetailsByID.get(item.id).title}</MemoryItemTitle>
                    <MemorySearchRow>
                      <MemoryTagChip>{callback2Result}</MemoryTagChip>
                      {updatedLabel ? (
                        <Text scale="xs" tone="soft">
                          <Trans
                            id="arb7Bd"
                            /* Updated {updatedLabel} */ values={{
                              updatedLabel,
                            }}
                          />
                        </Text>
                      ) : null}
                    </MemorySearchRow>
                  </Stack>
                </MemoryItemOpenButton>
                <ConfirmationButton
                  data-element-id="memory-item-delete-button"
                  weight="medium"
                  scale="sm"
                  noShrink
                  tone="error"
                  underlineOnHover
                  onConfirmed={() => handleScheduleSync(item)}
                >
                  <Trans id="cnGeoo" /* Delete */ />
                </ConfirmationButton>
              </MemoryItem>
            );
          })}
        </Stack>
      )}
      <MemoryDetailDialog
        memory={memory}
        open={!!memory}
        setOpen={(open) => {
          if (!open) {
            setMemory(null);
          }
        }}
      />
    </Stack>
  );
}
