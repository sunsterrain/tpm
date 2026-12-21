import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { SearchInput } from "../ui/SearchInput.jsx";
import { SessionSection1, useDeletedMemoryIDs, SessionApi, UserCharactersHookApi, useFolderList, ChatRuntimeContextApi, ExamplesFolderLocalizationApi, MemoryCommandRuntimeSection5, MemoryCommandRuntimeSection4, C, D, S, LinguiCore, MemoryCommandRuntimeSection3, T, SearchInputApi, PrefixedSelectApi, DateFns, I, LinguiReact, ConfirmationButtonApi, MemoryDetailDialogApi } from "../Memories.jsx";
import * as React from "react";
export function MemorySearchInputView() {
  let {
      userMemories,
      setUserMemories
    } = (0, SessionSection1.f)(),
    [, i] = useDeletedMemoryIDs([]),
    {
      scheduleSync
    } = (0, SessionApi.S)(),
    [d] = (0, UserCharactersHookApi.f)(null),
    [folderList] = useFolderList([]),
    x = (0, ChatRuntimeContextApi.s)(),
    [c, o] = (0, React.useState)("all"),
    [A, H] = (0, React.useState)(""),
    [memory, setMemory] = (0, React.useState)(null),
    E = (0, React.useMemo)(() => x?.serverHostConfig?.systemCharacters || [], [x?.serverHostConfig?.systemCharacters]),
    G = (0, React.useMemo)(() => {
      let e = new Map();
      for (let s of [...(d || []), ...E]) s?.id && e.set(s.id, s.title || s.id);
      return e;
    }, [d, E]),
    P = (0, React.useMemo)(() => {
      let e = new Map();
      for (let s of folderList || []) s?.id && e.set(s.id, (0, ExamplesFolderLocalizationApi.b)(s) || s.id);
      return e;
    }, [folderList]),
    z = (0, React.useMemo)(() => Array.isArray(userMemories) ? userMemories : MemoryCommandRuntimeSection5.u, [userMemories]),
    K = (0, React.useMemo)(() => new Map(z.map(e => [e.id, (0, MemoryCommandRuntimeSection4.i)(e)])), [z]),
    Q = (0, React.useMemo)(() => [...new Set(z.filter(e => "agent" === e.scope && e.entityID).map(e => e.entityID))].sort((e, s) => (G.get(e) || e).localeCompare(G.get(s) || s, void 0, {
      sensitivity: "base"
    })), [z, G]),
    R = (0, React.useMemo)(() => [...new Set(z.filter(e => "project" === e.scope && e.entityID).map(e => e.entityID))].sort((e, s) => (P.get(e) || e).localeCompare(P.get(s) || s, void 0, {
      sensitivity: "base"
    })), [z, P]),
    X = (0, React.useMemo)(() => [{
      scope: "global",
      entityID: null
    }, ...Q.map(e => ({
      scope: "agent",
      entityID: e
    })), ...R.map(e => ({
      scope: "project",
      entityID: e
    }))], [Q, R]),
    V = (0, React.useMemo)(() => "all" === c ? X : c === C ? [{
      scope: "global",
      entityID: null
    }] : c === D ? Q.map(e => ({
      scope: "agent",
      entityID: e
    })) : c === S ? R.map(e => ({
      scope: "project",
      entityID: e
    })) : X, [c, X, Q, R]),
    W = (0, React.useCallback)(({
      scope,
      entityID
    }) => "global" === scope ? LinguiCore.f._({
      id: "2GT3Hf"
    }) : "agent" === scope ? G.get(entityID) || LinguiCore.f._({
      id: "Ef7StM"
    }) : "project" === scope ? P.get(entityID) || LinguiCore.f._({
      id: "Ef7StM"
    }) : scope, [G, P]),
    q = (0, React.useMemo)(() => {
      let e = (0, MemoryCommandRuntimeSection3.$)({
          store: z,
          scopes: V
        }).sort((e, s) => new Date(s.updatedAt) - new Date(e.updatedAt)),
        s = A.trim().toLowerCase();
      return s ? e.filter(e => [K.get(e.id).title, e.detail, T(e.scope), W({
        scope: e.scope,
        entityID: e.entityID
      })].filter(Boolean).join(" ").toLowerCase().includes(s)) : e;
    }, [z, K, V, A, W]),
    U = (0, React.useMemo)(() => [{
      value: "all",
      label: LinguiCore.f._({
        id: "pcp7Qu"
      })
    }, {
      value: C,
      label: LinguiCore.f._({
        id: "2GT3Hf"
      })
    }, {
      value: D,
      label: LinguiCore.f._({
        id: "iEQQyu"
      })
    }, {
      value: S,
      label: LinguiCore.f._({
        id: "e0NrBM"
      })
    }], []),
    Y = async e => {
      await setUserMemories(s => (0, MemoryCommandRuntimeSection3.n)({
        store: s,
        id: e.id
      }).store), i(s => [...s, e.id]), scheduleSync();
    },
    $ = 0 === z.length ? LinguiCore.f._({
      id: "Tpp4Di"
    }) : LinguiCore.f._({
      id: "1EWoXy"
    });
  return <div className={"space-y-5"}>
      {[<div className={"flex w-full min-w-0 items-center gap-2"}>
          {[<SearchInput data-element-id={"memory-search-input"} containerClassName={"min-w-0 flex-1"} value={A} onChange={e => H(e.target.value)} placeholder={LinguiCore.f._({
        id: "r99gSl"
      })} />, <PrefixedSelect data-element-id={"memory-scope-filter-select"} value={c} onChange={e => o(e.target.value)} options={U} containerClassName={"!w-auto !min-w-0 !grow-0 shrink-0"} className={"!w-auto"} />]}
        </div>, 0 === q.length ? <div className={"text-slate-500 dark:text-slate-400 text-sm w-full py-8 px-4 text-center border-2 border-slate-300 border-dashed rounded-xl dark:border-slate-600"}>
            {$}
          </div> : <ul className={"space-y-1"}>
            {q.map(e => {
        let l = "global" === e.scope ? T(e.scope) : W({
            scope: e.scope,
            entityID: e.entityID
          }),
          a = (e => {
            if (!e) return "";
            let date = new Date(e);
            return Number.isNaN(date.getTime()) ? "" : (0, DateFns.f)(date, {
              addSuffix: true
            });
          })(e.updatedAt),
          i = I[e.scope] || I.global,
          _Viewr = i.Icon;
        return <li data-element-id={"memory-item"} data-element-key={e.id} className={"flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-slate-100 dark:hover:bg-white/10"} key={e.id}>
                  {[<button data-element-id={"memory-item-open-button"} type={"button"} onClick={() => setMemory(e)} className={"flex min-w-0 flex-1 cursor-pointer items-start gap-3 text-start"}>
                      {[<div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${i.className}`}>
                          {<_Viewr className={"h-4 w-4"} aria-hidden={"true"} />}
                        </div>, <div className={"min-w-0"}>
                          {[<div className={"truncate font-semibold text-slate-900 dark:text-slate-100"}>
                              {K.get(e.id).title}
                            </div>, <div className={"mt-1 flex flex-wrap items-center gap-x-2 gap-y-1"}>
                              {[<span className={"max-w-full truncate rounded-md bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"}>
                                  {l}
                                </span>, a ? <span className={"text-xs text-slate-500 dark:text-slate-400"}>
                                    {<LinguiReact.O id={"arb7Bd"} values={{
                    updatedLabel: a
                  }} />}
                                  </span> : null]}
                            </div>]}
                        </div>]}
                    </button>, <ConfirmationButton data-element-id={"memory-item-delete-button"} className={"shrink-0 text-sm text-red-500 font-medium hover:underline"} onConfirmed={() => Y(e)}>
                      {<LinguiReact.O id={"cnGeoo"} />}
                    </ConfirmationButton>]}
                </li>;
      })}
          </ul>, <MemoryDetailDialogApi.f memory={memory} open={!!memory} setOpen={e => {
      e || setMemory(null);
    }} />]}
    </div>;
}
