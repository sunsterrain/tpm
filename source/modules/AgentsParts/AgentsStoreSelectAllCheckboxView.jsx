import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import "../Agents.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import {
  getBuiltInAgents,
  filterAgentsBySearch,
  sortAgentCategories,
} from "../agents/BuiltInAgentRegistry.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function AgentsStoreSelectAllCheckboxView({ onSelected, installedIDs }) {
  let { _: s } = useLingui(),
    i = React.useMemo(() => getBuiltInAgents(), []),
    [a, r] = React.useState(""),
    d = useDebouncedValue(a, 300),
    o = React.useMemo(() => filterAgentsBySearch(i, d), [d, i]),
    c = React.useMemo(() => {
      let e = o.reduce((e, t) => {
        (t.categories || []).forEach((s) => {
          let i = e.find((e) => e.id === s);
          if (!i) {
            i = {
              id: s,
              title: s,
              data: [],
            };
            e.push(i);
          }
          i.data.push(t);
        });
        return e;
      }, []);
      return sortAgentCategories(e.filter((e) => e.data.length > 0));
    }, [o]),
    [u, m] = React.useState([]),
    [x, p] = React.useState(false),
    g = u.length,
    f = i.filter((e) => !installedIDs.includes(e.id)),
    b = f.length > 0;
  return (
    <div>
      <div>
        {x ? (
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center justify-center gap-4 flex-shrink-0">
              <LabeledCheckbox
                data-element-id="agents-store-select-all-checkbox"
                checked={u?.length === f.length}
                onChange={() => {
                  u?.length === f.length ? m([]) : m(f.map((e) => e.id));
                }}
                label={s({
                  id: "mCB6Je",
                })}
              />
              {u.length ? (
                <button
                  data-element-id="agents-store-clear-selection-button"
                  onClick={() => {
                    m([]);
                  }}
                  className="text-blue-600 dark:text-blue-500 font-semibold hover:underline"
                >
                  <Trans
                    id="UK3fsk"
                    values={{
                      0: u.length,
                    }}
                  />
                </button>
              ) : null}
            </div>
            <div className=" flex items-center justify-center gap-2 whitespace-nowrap">
              <button
                data-element-id="agents-store-install-selected-button"
                onClick={() => {
                  onSelected(u);
                  m([]);
                  p(false);
                }}
                type="submit"
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 gap-2"
                disabled={0 === u.length}
              >
                →
                <span>
                  <Trans
                    id="FSjswo"
                    values={{
                      selectedCount: g,
                    }}
                  />
                </span>
              </button>
              <button
                data-element-id="agents-store-cancel-selection-button"
                onClick={() => {
                  m([]);
                  p(false);
                }}
                type="submit"
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
              >
                <span>
                  <Trans id="OfhWJH" />
                </span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 flex-wrap">
            {b ? (
              <div className="flex items-center justify-center gap-4 whitespace-nowrap">
                <button
                  data-element-id="agents-store-select-multiple-button"
                  onClick={() => p(true)}
                  className="text-blue-600 dark:text-blue-500 font-semibold hover:underline flex items-center justify-center gap-2"
                >
                  <ChecklistIcon className="w-4 h-4" />
                  <Trans id="pvt8IL" />
                </button>
              </div>
            ) : null}
            <input
              data-element-id="agents-store-search-input"
              type="search"
              className="ms-auto px-3 py-2 border border-gray-300 dark:border-white/20 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700  disabled:text-gray-500 w-full sm:w-auto"
              placeholder={s({
                id: "NQ-qi8",
              })}
              value={a}
              onChange={(e) => r(e.target.value)}
            />
          </div>
        )}
        <div className="overflow-auto my-2 @container">
          {a && 0 === o.length ? (
            <div className="text-center text-gray-500">
              <Trans id="pvU-A0" />
            </div>
          ) : null}
          <div className="my-4 space-y-8">
            {c.map((i) => (
              <div
                className="scroll-mt-32 md:scroll-mt-[7.3rem]"
                id={i.id}
                key={i.id}
              >
                <div className="text-2xl font-semibold mb-4">{i.title}</div>
                <div className="grid grid-cols-1 gap-4 @[750px]:grid-cols-2 @[1000px]:grid-cols-3 @[1500px]:grid-cols-4">
                  {i.data.map((i) => (
                    <div
                      className="rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 group"
                      key={i.id}
                    >
                      <div className="flex items-center justify-between overflow-hidden">
                        <div className="p-4 flex items-center justify-start gap-2 w-full">
                          <div className="flex-shrink-0">
                            <ResolvedImageAndCharacterAvatar
                              character={i}
                              size="medium"
                            />
                          </div>
                          <div className="w-full">
                            <div className="flex items-center justify-start gap-1 flex-wrap">
                              <div className="font-semibold">{i.title}</div>
                            </div>
                            <div className="font-normal text-xs text-gray-500 line-clamp-2 mt-1">
                              {i.description}
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          {installedIDs.includes(i.id) ? (
                            <div className="flex items-center justify-center gap-2 text-sm">
                              <CheckIcon className="text-green-500" />
                            </div>
                          ) : x ? (
                            <LabeledCheckbox
                              data-element-id="agents-store-agent-checkbox"
                              data-element-key={i.id}
                              checked={u.includes(i.id)}
                              onChange={() => {
                                u.includes(i.id)
                                  ? m((e) => e.filter((e) => e !== i.id))
                                  : m((e) => [...e, i.id]);
                              }}
                            />
                          ) : (
                            <button
                              data-element-id="agents-store-agent-install-button"
                              data-element-key={i.id}
                              onClick={() => {
                                onSelected([i.id]);
                                m([]);
                              }}
                              data-tooltip-id="global"
                              data-tooltip-content={s({
                                id: "TKQ7K-",
                              })}
                              className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 gap-2"
                            >
                              <PlusIcon />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
