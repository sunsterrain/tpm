import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import {
  useDeletedMemoryIDs,
  useFolderList,
  MEMORY_SCOPE_GLOBAL,
  MEMORY_SCOPE_AGENT,
  MEMORY_SCOPE_PROJECT,
  getMemoryScopeLabel,
  memoryScopeStyles,
} from "../Memories.jsx";
import { MemoryDetailDialog } from "../agents/MemoryDetailDialog.jsx";
import {
  filterMemoriesByScopes,
  handleStore2,
  getMemoryTitleAndDescription,
  EMPTY_MEMORIES,
} from "../agents/MemoryCommandRuntime.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
import { useSession, useUserMemories } from "../Session.jsx";
import { i18n } from "@lingui/core";
import { formatDistanceToNow } from "date-fns";
import { Trans } from "@lingui/react";
import { useCallback, useMemo, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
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
  const items = useMemo(
    () => chatRuntimeContext?.serverHostConfig?.systemCharacters || [],
    [chatRuntimeContext?.serverHostConfig?.systemCharacters],
  );
  const agentTitlesByID = useMemo(() => {
    const map = new Map();
    for (const item of [...(userCharacters || []), ...items]) {
      if (item?.id) {
        map.set(item.id, item.title || item.id);
      }
    }
    return map;
  }, [userCharacters, items]);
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
    () =>
      new Map(
        store.map((item) => [item.id, getMemoryTitleAndDescription(item)]),
      ),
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
      ...agentIDs.map((item) => ({
        scope: "agent",
        entityID: item,
      })),
      ...projectIDs.map((item) => ({
        scope: "project",
        entityID: item,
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
            ? agentIDs.map((item) => ({
                scope: "agent",
                entityID: item,
              }))
            : scopeFilter === MEMORY_SCOPE_PROJECT
              ? projectIDs.map((item) => ({
                  scope: "project",
                  entityID: item,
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
    }).sort(
      (left, right) => new Date(right.updatedAt) - new Date(left.updatedAt),
    );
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
        <Box
          tone="soft"
          fullWidth
          rounded="xl"
          textSize="sm"
          textAlign="center"
          px="4"
          py="8"
          dashed
          sideLine="thick"
          className="border-slate-300 dark:border-slate-600"
        >
          {emptyMessage}
        </Box>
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
            const updatedLabel = ((timestamp) => {
              if (!timestamp) return "";
              const date = new Date(timestamp);
              return Number.isNaN(date.getTime())
                ? ""
                : formatDistanceToNow(date, {
                    addSuffix: true,
                  });
            })(item.updatedAt);
            const memoryScopeStyle =
              memoryScopeStyles[item.scope] || memoryScopeStyles.global;
            const _Viewr = memoryScopeStyle.Icon;
            return (
              <Row
                as="li"
                data-element-id="memory-item"
                data-element-key={item.id}
                gap="3"
                rounded="xl"
                px="2"
                py="2"
                className="hover:bg-slate-100 dark:hover:bg-white/10"
                key={item.id}
              >
                <Button
                  data-element-id="memory-item-open-button"
                  type="button"
                  onClick={() => setMemory(item)}
                  layout="plainRow"
                  gap="3"
                  align="start"
                  cursor="pointer"
                  grow
                  minWidthNone
                  className="items-start"
                >
                  <CenteredRow
                    noShrink
                    rounded="lg"
                    mt="0.5"
                    className={`h-8 w-8 ${memoryScopeStyle.className}`}
                  >
                    <_Viewr className="h-4 w-4" aria-hidden="true" />
                  </CenteredRow>
                  <Stack minZero>
                    <Box
                      weight="semibold"
                      truncate
                      tone="slateStrong"
                      className="dark:text-slate-100"
                    >
                      {memoryDetailsByID.get(item.id).title}
                    </Box>
                    <WrappingRow mt="1" align="center" gapX="2" gapY="1">
                      <Text
                        scale="xs"
                        weight="medium"
                        truncate
                        rounded="md"
                        px="1.5"
                        py="0.5"
                        tone="bodyLight"
                        fill="slate"
                        maxWidth="full"
                      >
                        {callback2Result}
                      </Text>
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
                    </WrappingRow>
                  </Stack>
                </Button>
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
              </Row>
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
