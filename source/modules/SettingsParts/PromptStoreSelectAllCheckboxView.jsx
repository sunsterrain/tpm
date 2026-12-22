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
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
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
              <Button
                data-element-id="prompt-store-clear-selection-button"
                onClick={() => {
                  setItems4([]);
                }}
                variant="linkAuto"
                weight="semibold"
              >
                <Trans
                  id="UK3fsk"
                  values={{
                    0: items4.length,
                  }}
                />
              </Button>
            ) : null}
          </Stack>
          <Stack
            layout="row"
            align="center"
            justify="center"
            gap="2"
            className="whitespace-nowrap"
          >
            <Button
              data-element-id="prompt-store-add-selected-button"
              onClick={() => {
                onSelected(items4);
                setItems4([]);
                setFlag(false);
              }}
              type="button"
              variant="success"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="2"
              focusRing
              scale="sm"
              padding="cozy"
              disabled={items4.length === 0}
            >
              →
              <span>
                <Trans id="UCDdDm" />
                {" ("}
                {items4.length})
              </span>
            </Button>
            <Button
              data-element-id="prompt-store-cancel-selection-button"
              onClick={() => {
                setItems4([]);
                setFlag(false);
              }}
              type="button"
              variant="danger"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="2"
              focusRing
              scale="sm"
              padding="cozy"
            >
              <span>
                <Trans id="OfhWJH" />
              </span>
            </Button>
          </Stack>
        </Stack>
      ) : (
        <Stack
          layout="column"
          gap="3"
          gapSm="2"
          responsiveRow
          className="sm:items-center sm:justify-between"
        >
          <Button
            data-element-id="prompt-store-select-multiple-button"
            onClick={() => setFlag(true)}
            variant="linkAuto"
            weight="semibold"
            layout="rowCenter"
            gap="2"
            className="w-fit"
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
        </Stack>
      )}
      <ContainerBox overflow="auto" my="2">
        {value && items2.length === 0 ? (
          <div className="text-center text-slate-600 dark:text-slate-400 text-base">
            <Trans id="KaEIDi" />
          </div>
        ) : null}
        <ResponsiveGrid
          columns={{
            "@750": 2,
          }}
          gap={4}
        >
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
                  <Button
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
                    rounded="md"
                    weight="medium"
                    layout="inlineRow"
                    gap="2"
                    focusRing
                    scale="sm"
                    padding="compact"
                    border
                    className="h-fit border-transparent shadow-sm text-white bg-green-600 hover:bg-green-600/80 active:bg-green-600/75 focus:ring-green-600 disabled:bg-gray-400"
                  >
                    <PlusIcon />
                  </Button>
                )}
              </Stack>
            );
          })}
        </ResponsiveGrid>
      </ContainerBox>
    </div>
  );
}
