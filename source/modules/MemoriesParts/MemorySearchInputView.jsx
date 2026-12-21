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
export function MemorySearchInputView() {
  let { userMemories, setUserMemories } = useUserMemories(),
    [, i] = useDeletedMemoryIDs([]),
    { scheduleSync } = useSession(),
    [d] = UserCharactersHook(null),
    [folderList] = useFolderList([]),
    x = useChatRuntimeContext(),
    [c, o] = React.useState("all"),
    [A, H] = React.useState(""),
    [memory, setMemory] = React.useState(null),
    E = React.useMemo(
      () => x?.serverHostConfig?.systemCharacters || [],
      [x?.serverHostConfig?.systemCharacters],
    ),
    G = React.useMemo(() => {
      let e = new Map();
      for (let s of [...(d || []), ...E]) s?.id && e.set(s.id, s.title || s.id);
      return e;
    }, [d, E]),
    P = React.useMemo(() => {
      let e = new Map();
      for (let s of folderList || [])
        s?.id && e.set(s.id, localizeExamplesFolderTitle(s) || s.id);
      return e;
    }, [folderList]),
    z = React.useMemo(
      () => (Array.isArray(userMemories) ? userMemories : EMPTY_MEMORIES),
      [userMemories],
    ),
    K = React.useMemo(
      () => new Map(z.map((e) => [e.id, getMemoryTitleAndDescription(e)])),
      [z],
    ),
    Q = React.useMemo(
      () =>
        [
          ...new Set(
            z
              .filter((e) => "agent" === e.scope && e.entityID)
              .map((e) => e.entityID),
          ),
        ].sort((e, s) =>
          (G.get(e) || e).localeCompare(G.get(s) || s, void 0, {
            sensitivity: "base",
          }),
        ),
      [z, G],
    ),
    R = React.useMemo(
      () =>
        [
          ...new Set(
            z
              .filter((e) => "project" === e.scope && e.entityID)
              .map((e) => e.entityID),
          ),
        ].sort((e, s) =>
          (P.get(e) || e).localeCompare(P.get(s) || s, void 0, {
            sensitivity: "base",
          }),
        ),
      [z, P],
    ),
    X = React.useMemo(
      () => [
        {
          scope: "global",
          entityID: null,
        },
        ...Q.map((e) => ({
          scope: "agent",
          entityID: e,
        })),
        ...R.map((e) => ({
          scope: "project",
          entityID: e,
        })),
      ],
      [Q, R],
    ),
    V = React.useMemo(
      () =>
        "all" === c
          ? X
          : c === MEMORY_SCOPE_GLOBAL
            ? [
                {
                  scope: "global",
                  entityID: null,
                },
              ]
            : c === MEMORY_SCOPE_AGENT
              ? Q.map((e) => ({
                  scope: "agent",
                  entityID: e,
                }))
              : c === MEMORY_SCOPE_PROJECT
                ? R.map((e) => ({
                    scope: "project",
                    entityID: e,
                  }))
                : X,
      [c, X, Q, R],
    ),
    W = React.useCallback(
      ({ scope, entityID }) =>
        "global" === scope
          ? i18n._({
              id: "2GT3Hf",
            })
          : "agent" === scope
            ? G.get(entityID) ||
              i18n._({
                id: "Ef7StM",
              })
            : "project" === scope
              ? P.get(entityID) ||
                i18n._({
                  id: "Ef7StM",
                })
              : scope,
      [G, P],
    ),
    q = React.useMemo(() => {
      let e = filterMemoriesByScopes({
          store: z,
          scopes: V,
        }).sort((e, s) => new Date(s.updatedAt) - new Date(e.updatedAt)),
        s = A.trim().toLowerCase();
      return s
        ? e.filter((e) =>
            [
              K.get(e.id).title,
              e.detail,
              getMemoryScopeLabel(e.scope),
              W({
                scope: e.scope,
                entityID: e.entityID,
              }),
            ]
              .filter(Boolean)
              .join(" ")
              .toLowerCase()
              .includes(s),
          )
        : e;
    }, [z, K, V, A, W]),
    U = React.useMemo(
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
    Y = async (e) => {
      await setUserMemories(
        (s) =>
          handleStore2({
            store: s,
            id: e.id,
          }).store,
      );
      i((s) => [...s, e.id]);
      scheduleSync();
    },
    $ =
      0 === z.length
        ? i18n._({
            id: "Tpp4Di",
          })
        : i18n._({
            id: "1EWoXy",
          });
  return (
    <div className="space-y-5">
      <div className="flex w-full min-w-0 items-center gap-2">
        <SearchInput
          data-element-id="memory-search-input"
          containerClassName="min-w-0 flex-1"
          value={A}
          onChange={(e) => H(e.target.value)}
          placeholder={i18n._({
            id: "r99gSl",
          })}
        />
        <PrefixedSelect
          data-element-id="memory-scope-filter-select"
          value={c}
          onChange={(e) => o(e.target.value)}
          options={U}
          containerClassName="!w-auto !min-w-0 !grow-0 shrink-0"
          className="!w-auto"
        />
      </div>
      {0 === q.length ? (
        <div className="text-slate-500 dark:text-slate-400 text-sm w-full py-8 px-4 text-center border-2 border-slate-300 border-dashed rounded-xl dark:border-slate-600">
          {$}
        </div>
      ) : (
        <ul className="space-y-1">
          {q.map((e) => {
            let l =
                "global" === e.scope
                  ? getMemoryScopeLabel(e.scope)
                  : W({
                      scope: e.scope,
                      entityID: e.entityID,
                    }),
              a = ((e) => {
                if (!e) return "";
                let date = new Date(e);
                return Number.isNaN(date.getTime())
                  ? ""
                  : formatDistanceToNow(date, {
                      addSuffix: true,
                    });
              })(e.updatedAt),
              i = memoryScopeStyles[e.scope] || memoryScopeStyles.global,
              _Viewr = i.Icon;
            return (
              <li
                data-element-id="memory-item"
                data-element-key={e.id}
                className="flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-100 dark:hover:bg-white/10"
                key={e.id}
              >
                <button
                  data-element-id="memory-item-open-button"
                  type="button"
                  onClick={() => setMemory(e)}
                  className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 text-start"
                >
                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${i.className}`}
                  >
                    <_Viewr className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-semibold text-slate-900 dark:text-slate-100">
                      {K.get(e.id).title}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="max-w-full truncate rounded-md bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                        {l}
                      </span>
                      {a ? (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          <Trans
                            id="arb7Bd"
                            values={{
                              updatedLabel: a,
                            }}
                          />
                        </span>
                      ) : null}
                    </div>
                  </div>
                </button>
                <ConfirmationButton
                  data-element-id="memory-item-delete-button"
                  className="shrink-0 text-sm text-red-500 font-medium hover:underline"
                  onConfirmed={() => Y(e)}
                >
                  <Trans id="cnGeoo" />
                </ConfirmationButton>
              </li>
            );
          })}
        </ul>
      )}
      <MemoryDetailDialog
        memory={memory}
        open={!!memory}
        setOpen={(e) => {
          e || setMemory(null);
        }}
      />
    </div>
  );
}
