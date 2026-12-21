import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { getLocalePromptStore } from "../Settings.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { filterAgentsBySearch } from "../agents/BuiltInAgentRegistry.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import { TagFilterMenuButtonView } from "./TagFilterMenuButtonView.jsx";
export function PromptStoreSelectAllCheckboxView({ onSelected }) {
  let { i18n } = useLingui(),
    s = React.useMemo(() => getLocalePromptStore(i18n.locale), [i18n.locale]),
    [n, r] = React.useState(""),
    l = useDebouncedValue(n, 300),
    [tagsForFilter, setTagsForFilter] = React.useState([]),
    p = React.useMemo(() => {
      let e = new Map();
      s.forEach((t) => {
        let a = t.tag;
        a &&
          e.set(a, {
            id: a,
            name: a,
          });
      });
      return Array.from(e.values()).sort((e, t) =>
        e.name.localeCompare(t.name),
      );
    }, [s]),
    h = React.useMemo(() => {
      let e = filterAgentsBySearch(s, l);
      tagsForFilter.length > 0 &&
        (e = e.filter((e) => tagsForFilter.some((t) => t.id === e.tag)));
      return e;
    }, [l, s, tagsForFilter]),
    [m, g] = React.useState([]),
    [f, w] = React.useState(false);
  return (
    <div className="space-y-6 min-h-[450px]">
      {f ? (
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center justify-center gap-4 flex-shrink-0">
            <LabeledCheckbox
              data-element-id="prompt-store-select-all-checkbox"
              checked={m?.length === h?.length}
              onChange={() =>
                g(m?.length === h?.length ? [] : h.map((e) => e.id))
              }
              label={CoreI18n._({
                id: "mCB6Je",
              })}
            />
            {m.length ? (
              <button
                data-element-id="prompt-store-clear-selection-button"
                onClick={() => {
                  g([]);
                }}
                className="text-blue-600 dark:text-blue-500 font-semibold hover:underline"
              >
                <Trans
                  id="UK3fsk"
                  values={{
                    0: m.length,
                  }}
                />
              </button>
            ) : null}
          </div>
          <div className=" flex items-center justify-center gap-2 whitespace-nowrap">
            <button
              data-element-id="prompt-store-add-selected-button"
              onClick={() => {
                onSelected(m);
                g([]);
                w(false);
              }}
              type="button"
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 gap-2"
              disabled={0 === m.length}
            >
              →
              <span>
                <Trans id="UCDdDm" />
                {" ("}
                {m.length})
              </span>
            </button>
            <button
              data-element-id="prompt-store-cancel-selection-button"
              onClick={() => {
                g([]);
                w(false);
              }}
              type="button"
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
            >
              <span>
                <Trans id="OfhWJH" />
              </span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex sm:items-center sm:justify-between gap-3 sm:gap-2 flex-col sm:flex-row">
          <button
            data-element-id="prompt-store-select-multiple-button"
            onClick={() => w(true)}
            className="w-fit text-blue-600 dark:text-blue-500 font-semibold hover:underline flex items-center justify-center gap-2"
          >
            <ChecklistIcon className="w-4 h-4" />
            <Trans id="MZXtNc" />
          </button>
          <div className="w-full sm:w-fit flex items-center justify-center gap-2">
            <div className="w-full antialiased rounded-xl relative h-11 flex items-center">
              <input
                data-element-id="prompt-store-search-input"
                type="search"
                className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 ps-10 pe-2 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"
                placeholder={CoreI18n._({
                  id: "z-mgCt",
                })}
                value={n}
                onChange={(e) => r(e.target.value)}
              />
              <SearchIcon className="h-5 w-5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
            </div>
            <TagFilterMenuButtonView
              allTags={p}
              tagsForFilter={tagsForFilter}
              setTagsForFilter={setTagsForFilter}
              panelClassName="!w-64"
            />
          </div>
        </div>
      )}
      <div className="overflow-auto my-2 @container">
        {n && 0 === h.length ? (
          <div className="text-center text-slate-600 dark:text-slate-400 text-base">
            <Trans id="KaEIDi" />
          </div>
        ) : null}
        <div className="grid @[750px]:grid-cols-2 gap-4">
          {h.map((o) => {
            let { tag } = o;
            return (
              <div
                className="p-4 border border-gray-200 dark:border-gray-600 rounded-xl flex items-center gap-4 h-full w-full"
                key={o.id}
              >
                <div className="flex flex-col gap-4">
                  <h3 className="line-clamp-1 leading-5 text-lg font-semibold">
                    {o.title}
                  </h3>
                  <p
                    style={{
                      overflowWrap: "anywhere",
                    }}
                    className="line-clamp-1"
                  >
                    {o.prompt}
                  </p>
                  <div className="flex flex-wrap items-center gap-1 text-slate-600 dark:text-slate-400 text-xs leading-5">
                    <Trans
                      id="L6Cyx4"
                      values={{
                        promptTag: tag,
                      }}
                    />
                  </div>
                </div>
                {f ? (
                  <LabeledCheckbox
                    data-element-id="prompt-store-prompt-checkbox"
                    data-element-key={o.id}
                    checked={m.includes(o.id)}
                    onChange={() => {
                      m.includes(o.id)
                        ? g((e) => e.filter((e) => e !== o.id))
                        : g((e) => [...e, o.id]);
                    }}
                  />
                ) : (
                  <button
                    data-element-id="prompt-store-prompt-add-button"
                    data-element-key={o.id}
                    onClick={() => {
                      onSelected([o.id]);
                      g([]);
                    }}
                    data-tooltip-id="global"
                    data-tooltip-content={CoreI18n._({
                      id: "m16xKo",
                    })}
                    className="h-fit inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-600/80 active:bg-green-600/75 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 disabled:bg-gray-400 gap-2"
                  >
                    <PlusIcon />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
