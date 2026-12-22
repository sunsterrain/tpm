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
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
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
        <Stack layout="row" align="center" justify="between" wrapItems gap="4">
          <Stack
            layout="row"
            align="center"
            justify="center"
            gap="4"
            shrinkNone
          >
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
              <button
                data-element-id="prompt-store-clear-selection-button"
                onClick={() => {
                  setItems4([]);
                }}
                className="text-blue-600 dark:text-blue-500 font-semibold hover:underline"
              >
                <Trans
                  id="UK3fsk"
                  values={{
                    0: items4.length,
                  }}
                />
              </button>
            ) : null}
          </Stack>
          <Stack
            layout="row"
            align="center"
            justify="center"
            gap="2"
            className="whitespace-nowrap"
          >
            <button
              data-element-id="prompt-store-add-selected-button"
              onClick={() => {
                onSelected(items4);
                setItems4([]);
                setFlag(false);
              }}
              type="button"
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 gap-2"
              disabled={0 === items4.length}
            >
              →
              <span>
                <Trans id="UCDdDm" />
                {" ("}
                {items4.length})
              </span>
            </button>
            <button
              data-element-id="prompt-store-cancel-selection-button"
              onClick={() => {
                setItems4([]);
                setFlag(false);
              }}
              type="button"
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
            >
              <span>
                <Trans id="OfhWJH" />
              </span>
            </button>
          </Stack>
        </Stack>
      ) : (
        <div className="flex sm:items-center sm:justify-between gap-3 sm:gap-2 flex-col sm:flex-row">
          <Button
            data-element-id="prompt-store-select-multiple-button"
            onClick={() => setFlag(true)}
            className="w-fit text-blue-600 dark:text-blue-500"
            weight="semibold"
            extraClassName="hover:underline"
            layout="rowCenter"
            gap="2"
          >
            <ChecklistIcon className="w-4 h-4" />
            <Trans id="MZXtNc" />
          </Button>
          <Stack
            fullWidth
            className="sm:w-fit"
            layout="row"
            align="center"
            justify="center"
            gap="2"
          >
            <Stack
              fullWidth
              antialiased
              rounded="xl"
              position="relative"
              className="h-11"
              layout="row"
              align="center"
            >
              <input
                data-element-id="prompt-store-search-input"
                type="search"
                className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 ps-10 pe-2 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"
                placeholder={CoreI18n._({
                  id: "z-mgCt",
                })}
                value={value}
                onChange={(event) => setValue(event.target.value)}
              />
              <SearchIcon className="h-5 w-5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
            </Stack>
            <TagFilterMenuButtonView
              allTags={allTags}
              tagsForFilter={tagsForFilter}
              setTagsForFilter={setTagsForFilter}
              panelClassName="!w-64"
            />
          </Stack>
        </div>
      )}
      <Stack overflow="auto" my="2" container>
        {value && 0 === items2.length ? (
          <div className="text-center text-slate-600 dark:text-slate-400 text-base">
            <Trans id="KaEIDi" />
          </div>
        ) : null}
        <Stack layout="grid" columnsAt750="2" gap="4">
          {items2.map((item) => {
            let { tag } = item;
            return (
              <Stack
                padding="4"
                bordered
                className="border-gray-200 dark:border-gray-600"
                rounded="xl"
                layout="row"
                align="center"
                gap="4"
                fullHeight
                fullWidth
                key={item.id}
              >
                <Stack layout="column" gap="4">
                  <Text
                    as="h3"
                    className="line-clamp-1 leading-5"
                    scale="lg"
                    weight="semibold"
                  >
                    {item.title}
                  </Text>
                  <p
                    style={{
                      overflowWrap: "anywhere",
                    }}
                    className="line-clamp-1"
                  >
                    {item.prompt}
                  </p>
                  <Stack
                    layout="wrap"
                    align="center"
                    gap="1"
                    className="text-slate-600 dark:text-slate-400"
                    textSize="xs"
                    extraClassName="leading-5"
                  >
                    <Trans
                      id="L6Cyx4"
                      values={{
                        promptTag: tag,
                      }}
                    />
                  </Stack>
                </Stack>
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
                  <button
                    data-element-id="prompt-store-prompt-add-button"
                    data-element-key={item.id}
                    onClick={() => {
                      onSelected([item.id]);
                      setItems4([]);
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
              </Stack>
            );
          })}
        </Stack>
      </Stack>
    </div>
  );
}
