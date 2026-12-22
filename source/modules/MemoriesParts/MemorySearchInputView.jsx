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
} from "../agents/MemoryCommandRuntime.jsx";
import { getMemoryTitleAndDescription } from "../agents/MemoryCommandRuntime.jsx";
import { EMPTY_MEMORIES } from "../agents/MemoryCommandRuntime.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { useSession } from "../Session.jsx";
import { useUserMemories } from "../Session.jsx";
import { i18n } from "@lingui/core";
import { formatDistanceToNow } from "date-fns";
import { Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function MemorySearchInputView() {
  let { userMemories, setUserMemories } = useUserMemories(),
    [, callback] = useDeletedMemoryIDs([]),
    { scheduleSync } = useSession(),
    [value] = UserCharactersHook(null),
    [folderList] = useFolderList([]),
    chatRuntimeContext = useChatRuntimeContext(),
    [value2, setValue2] = React.useState("all"),
    [value3, setValue3] = React.useState(""),
    [memory, setMemory] = React.useState(null),
    items = React.useMemo(
      () => chatRuntimeContext?.serverHostConfig?.systemCharacters || [],
      [chatRuntimeContext?.serverHostConfig?.systemCharacters],
    ),
    value4 = React.useMemo(() => {
      let map = new Map();
      for (let item of [...(value || []), ...items])
        item?.id && map.set(item.id, item.title || item.id);
      return map;
    }, [value, items]),
    value5 = React.useMemo(() => {
      let map = new Map();
      for (let item of folderList || [])
        item?.id &&
          map.set(item.id, localizeExamplesFolderTitle(item) || item.id);
      return map;
    }, [folderList]),
    items2 = React.useMemo(
      () => (Array.isArray(userMemories) ? userMemories : EMPTY_MEMORIES),
      [userMemories],
    ),
    value6 = React.useMemo(
      () =>
        new Map(
          items2.map((item) => [item.id, getMemoryTitleAndDescription(item)]),
        ),
      [items2],
    ),
    items3 = React.useMemo(
      () =>
        [
          ...new Set(
            items2
              .filter((item) => item.scope === "agent" && item.entityID)
              .map((item) => item.entityID),
          ),
        ].sort((left, right) =>
          (value4.get(left) || left).localeCompare(
            value4.get(right) || right,
            undefined,
            {
              sensitivity: "base",
            },
          ),
        ),
      [items2, value4],
    ),
    items4 = React.useMemo(
      () =>
        [
          ...new Set(
            items2
              .filter((item) => item.scope === "project" && item.entityID)
              .map((item) => item.entityID),
          ),
        ].sort((left, right) =>
          (value5.get(left) || left).localeCompare(
            value5.get(right) || right,
            undefined,
            {
              sensitivity: "base",
            },
          ),
        ),
      [items2, value5],
    ),
    value7 = React.useMemo(
      () => [
        {
          scope: "global",
          entityID: null,
        },
        ...items3.map((item) => ({
          scope: "agent",
          entityID: item,
        })),
        ...items4.map((item) => ({
          scope: "project",
          entityID: item,
        })),
      ],
      [items3, items4],
    ),
    value8 = React.useMemo(
      () =>
        value2 === "all"
          ? value7
          : value2 === MEMORY_SCOPE_GLOBAL
            ? [
                {
                  scope: "global",
                  entityID: null,
                },
              ]
            : value2 === MEMORY_SCOPE_AGENT
              ? items3.map((item) => ({
                  scope: "agent",
                  entityID: item,
                }))
              : value2 === MEMORY_SCOPE_PROJECT
                ? items4.map((item) => ({
                    scope: "project",
                    entityID: item,
                  }))
                : value7,
      [value2, value7, items3, items4],
    ),
    callback2 = React.useCallback(
      ({ scope, entityID }) =>
        scope === "global"
          ? i18n._({
              id: "2GT3Hf",
            })
          : scope === "agent"
            ? value4.get(entityID) ||
              i18n._({
                id: "Ef7StM",
              })
            : scope === "project"
              ? value5.get(entityID) ||
                i18n._({
                  id: "Ef7StM",
                })
              : scope,
      [value4, value5],
    ),
    items5 = React.useMemo(() => {
      let sorted = filterMemoriesByScopes({
          store: items2,
          scopes: value8,
        }).sort(
          (left, right) => new Date(right.updatedAt) - new Date(left.updatedAt),
        ),
        lowerCased = value3.trim().toLowerCase();
      return lowerCased
        ? sorted.filter((item) =>
            [
              value6.get(item.id).title,
              item.detail,
              getMemoryScopeLabel(item.scope),
              callback2({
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
    }, [items2, value6, value8, value3, callback2]),
    options = React.useMemo(
      () => [
        {
          value: "all",
          label: i18n._({
            id: "pcp7Qu",
          }),
        },
        {
          value: MEMORY_SCOPE_GLOBAL,
          label: i18n._({
            id: "2GT3Hf",
          }),
        },
        {
          value: MEMORY_SCOPE_AGENT,
          label: i18n._({
            id: "iEQQyu",
          }),
        },
        {
          value: MEMORY_SCOPE_PROJECT,
          label: i18n._({
            id: "e0NrBM",
          }),
        },
      ],
      [],
    ),
    callback3 = async (value9) => {
      await setUserMemories(
        (previousUserMemories) =>
          handleStore2({
            store: previousUserMemories,
            id: value9.id,
          }).store,
      );
      callback((items6) => [...items6, value9.id]);
      scheduleSync();
    },
    value10 =
      items2.length === 0
        ? i18n._({
            id: "Tpp4Di",
          })
        : i18n._({
            id: "1EWoXy",
          });
  return (
    <Stack space="5">
      <Stack layout="row" fullWidth minZero align="center" gap="2">
        <SearchInput
          data-element-id="memory-search-input"
          containerClassName="min-w-0 flex-1"
          value={value3}
          onChange={(event) => setValue3(event.target.value)}
          placeholder={i18n._({
            id: "r99gSl",
          })}
        />
        <PrefixedSelect
          data-element-id="memory-scope-filter-select"
          value={value2}
          onChange={(event) => setValue2(event.target.value)}
          options={options}
          containerClassName="!w-auto !min-w-0 !grow-0 shrink-0"
          className="!w-auto"
        />
      </Stack>
      {items5.length === 0 ? (
        <div className="text-slate-500 dark:text-slate-400 text-sm w-full py-8 px-4 text-center border-2 border-slate-300 border-dashed rounded-xl dark:border-slate-600">
          {value10}
        </div>
      ) : (
        <Stack as="ul" space="1">
          {items5.map((item) => {
            let callback2Result =
                item.scope === "global"
                  ? getMemoryScopeLabel(item.scope)
                  : callback2({
                      scope: item.scope,
                      entityID: item.entityID,
                    }),
              value9 = ((value11) => {
                if (!value11) return "";
                let date = new Date(value11);
                return Number.isNaN(date.getTime())
                  ? ""
                  : formatDistanceToNow(date, {
                      addSuffix: true,
                    });
              })(item.updatedAt),
              memoryScopeStyle =
                memoryScopeStyles[item.scope] || memoryScopeStyles.global,
              _Viewr = memoryScopeStyle.Icon;
            return (
              <Stack
                as="li"
                data-element-id="memory-item"
                data-element-key={item.id}
                layout="row"
                align="center"
                gap="3"
                rounded="xl"
                px="2"
                py="2"
                className="hover:bg-slate-100 dark:hover:bg-white/10"
                key={item.id}
              >
                <button
                  data-element-id="memory-item-open-button"
                  type="button"
                  onClick={() => setMemory(item)}
                  className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 text-start"
                >
                  <Stack
                    layout="row"
                    align="center"
                    justify="center"
                    noShrink
                    rounded="lg"
                    mt="0.5"
                    className={`h-8 w-8 ${memoryScopeStyle.className}`}
                  >
                    <_Viewr className="h-4 w-4" aria-hidden="true" />
                  </Stack>
                  <Stack minZero>
                    <div className="truncate font-semibold text-slate-900 dark:text-slate-100">
                      {value6.get(item.id).title}
                    </div>
                    <Stack
                      mt="1"
                      layout="wrap"
                      align="center"
                      gapX="2"
                      gapY="1"
                    >
                      <Text
                        scale="xs"
                        weight="medium"
                        truncate
                        rounded="md"
                        px="1.5"
                        py="0.5"
                        className="max-w-full bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                      >
                        {callback2Result}
                      </Text>
                      {value9 ? (
                        <Text scale="xs" tone="soft">
                          <Trans
                            id="arb7Bd"
                            values={{
                              updatedLabel: value9,
                            }}
                          />
                        </Text>
                      ) : null}
                    </Stack>
                  </Stack>
                </button>
                <ConfirmationButton
                  data-element-id="memory-item-delete-button"
                  className="shrink-0 text-sm text-red-500 font-medium hover:underline"
                  onConfirmed={() => callback3(item)}
                >
                  <Trans id="cnGeoo" />
                </ConfirmationButton>
              </Stack>
            );
          })}
        </Stack>
      )}
      <MemoryDetailDialog
        memory={memory}
        open={!!memory}
        setOpen={(value9) => {
          value9 || setMemory(null);
        }}
      />
    </Stack>
  );
}
