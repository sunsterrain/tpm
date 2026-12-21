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
import { PromptStoreClearSelectionButton } from "../components/buttons/PromptStoreClearSelectionButton.jsx";
import { PromptStoreAddSelectedButton } from "../components/buttons/PromptStoreAddSelectedButton.jsx";
import { PromptStoreCancelSelectionButton } from "../components/buttons/PromptStoreCancelSelectionButton.jsx";
import { PromptStoreSelectMultipleButton } from "../components/buttons/PromptStoreSelectMultipleButton.jsx";
import { PromptStoreSearchInput } from "../components/forms/PromptStoreSearchInput.jsx";
import { Column4 } from "../components/layout/Column.jsx";
import { PromptStorePromptAddButton } from "../components/buttons/PromptStorePromptAddButton.jsx";
export function PromptStoreSelectAllCheckboxView({ onSelected }) {
  let { i18n } = useLingui(),
    items = React.useMemo(
      () => getLocalePromptStore(i18n.locale),
      [i18n.locale],
    ),
    [value, setValue] = React.useState(""),
    debouncedValue = useDebouncedValue(value, 300),
    [tagsForFilter, setTagsForFilter] = React.useState([]),
    allTags = React.useMemo(() => {
      let map = new Map();
      items.forEach((item) => {
        let tag = item.tag;
        tag &&
          map.set(tag, {
            id: tag,
            name: tag,
          });
      });
      return Array.from(map.values()).sort((left, right) =>
        left.name.localeCompare(right.name),
      );
    }, [items]),
    items2 = React.useMemo(() => {
      let items3 = filterAgentsBySearch(items, debouncedValue);
      tagsForFilter.length > 0 &&
        (items3 = items3.filter((item) =>
          tagsForFilter.some((item2) => item2.id === item.tag),
        ));
      return items3;
    }, [debouncedValue, items, tagsForFilter]),
    [items4, setItems4] = React.useState([]),
    [flag, setFlag] = React.useState(false);
  return (
    <div className="space-y-6 min-h-[450px]">
      {flag ? (
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center justify-center gap-4 flex-shrink-0">
            <LabeledCheckbox
              data-element-id="prompt-store-select-all-checkbox"
              checked={items4?.length === items2?.length}
              onChange={() =>
                setItems4(
                  items4?.length === items2?.length
                    ? []
                    : items2.map((item) => item.id),
                )
              }
              label={CoreI18n._({
                id: "mCB6Je",
              })}
            />
            {items4.length ? (
              <PromptStoreClearSelectionButton
                onClick={() => {
                  setItems4([]);
                }}
              >
                <Trans
                  id="UK3fsk"
                  values={{
                    0: items4.length,
                  }}
                />
              </PromptStoreClearSelectionButton>
            ) : null}
          </div>
          <div className=" flex items-center justify-center gap-2 whitespace-nowrap">
            <PromptStoreAddSelectedButton
              onClick={() => {
                onSelected(items4);
                setItems4([]);
                setFlag(false);
              }}
              type="button"
              disabled={0 === items4.length}
            >
              →
              <span>
                <Trans id="UCDdDm" />
                {" ("}
                {items4.length})
              </span>
            </PromptStoreAddSelectedButton>
            <PromptStoreCancelSelectionButton
              onClick={() => {
                setItems4([]);
                setFlag(false);
              }}
              type="button"
            >
              <span>
                <Trans id="OfhWJH" />
              </span>
            </PromptStoreCancelSelectionButton>
          </div>
        </div>
      ) : (
        <div className="flex sm:items-center sm:justify-between gap-3 sm:gap-2 flex-col sm:flex-row">
          <PromptStoreSelectMultipleButton onClick={() => setFlag(true)}>
            <ChecklistIcon className="w-4 h-4" />
            <Trans id="MZXtNc" />
          </PromptStoreSelectMultipleButton>
          <div className="w-full sm:w-fit flex items-center justify-center gap-2">
            <div className="w-full antialiased rounded-xl relative h-11 flex items-center">
              <PromptStoreSearchInput
                type="search"
                placeholder={CoreI18n._({
                  id: "z-mgCt",
                })}
                value={value}
                onChange={(event) => setValue(event.target.value)}
              />
              <SearchIcon className="h-5 w-5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
            </div>
            <TagFilterMenuButtonView
              allTags={allTags}
              tagsForFilter={tagsForFilter}
              setTagsForFilter={setTagsForFilter}
              panelClassName="!w-64"
            />
          </div>
        </div>
      )}
      <div className="overflow-auto my-2 @container">
        {value && 0 === items2.length ? (
          <div className="text-center text-slate-600 dark:text-slate-400 text-base">
            <Trans id="KaEIDi" />
          </div>
        ) : null}
        <div className="grid @[750px]:grid-cols-2 gap-4">
          {items2.map((item) => {
            let { tag } = item;
            return (
              <div
                className="p-4 border border-gray-200 dark:border-gray-600 rounded-xl flex items-center gap-4 h-full w-full"
                key={item.id}
              >
                <Column4>
                  <h3 className="line-clamp-1 leading-5 text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p
                    style={{
                      overflowWrap: "anywhere",
                    }}
                    className="line-clamp-1"
                  >
                    {item.prompt}
                  </p>
                  <div className="flex flex-wrap items-center gap-1 text-slate-600 dark:text-slate-400 text-xs leading-5">
                    <Trans
                      id="L6Cyx4"
                      values={{
                        promptTag: tag,
                      }}
                    />
                  </div>
                </Column4>
                {flag ? (
                  <LabeledCheckbox
                    data-element-id="prompt-store-prompt-checkbox"
                    data-element-key={item.id}
                    checked={items4.includes(item.id)}
                    onChange={() => {
                      items4.includes(item.id)
                        ? setItems4((previousItems4) =>
                            previousItems4.filter((item2) => item2 !== item.id),
                          )
                        : setItems4((previousItems4) => [
                            ...previousItems4,
                            item.id,
                          ]);
                    }}
                  />
                ) : (
                  <PromptStorePromptAddButton
                    data-element-key={item.id}
                    onClick={() => {
                      onSelected([item.id]);
                      setItems4([]);
                    }}
                    data-tooltip-id="global"
                    data-tooltip-content={CoreI18n._({
                      id: "m16xKo",
                    })}
                  >
                    <PlusIcon />
                  </PromptStorePromptAddButton>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
