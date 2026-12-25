import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { useMemo, useState } from "react";
import "../Settings.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { BlueCheckbox } from "../components/common/BlueCheckbox.jsx";
import { Button } from "../components/ui/Button.jsx";
export function TagFilterMenuButton({
  allTags,
  tagsForFilter,
  setTagsForFilter,
  panelClassName,
}) {
  const handleForEach = useMemo(() => {
    const map = new Map();
    tagsForFilter.forEach((item) => map.set(item.id, true));
    return map;
  }, [tagsForFilter]);
  const [tagSearchText, setTagSearchText] = useState("");
  const items = useMemo(
    () =>
      tagSearchText.trim()
        ? allTags.filter((allTag) =>
            allTag.name.toLowerCase().includes(tagSearchText.toLowerCase()),
          )
        : allTags,
    [allTags, tagSearchText],
  );
  return (
    <Menu
      as="div"
      className="antialiased self-stretch relative inline-block text-start"
    >
      <MenuButton
        data-element-id="tag-filter-menu-button"
        className="transition-all dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400 rounded-xl h-full flex items-center gap-2 truncate text-base p-2"
      >
        <InlineRow px="2" gap="1">
          <Trans id="oaz59c" /* Filter by tags */ />
          {tagsForFilter.length > 0 && (
            <Text
              weight="semibold"
              scale="sm"
              className="text-blue-600 dark:text-blue-500"
              rounded="full"
            >
              ({tagsForFilter.length})
            </Text>
          )}
        </InlineRow>
        <ChevronDownIcon className="ms-2 shrink-0 h-5 w-5" aria-hidden="true" />
      </MenuButton>
      <MenuItems
        data-element-id="tag-filter-menu"
        anchor="bottom end"
        className={joinClassNames(
          panelClassName,
          "flex flex-col absolute start-0 z-20 mt-2 w-56 rounded-xl bg-white dark:bg-[--main-dark-popup-color] dark:border-slate-700 shadow-lg border border-slate-200 focus:outline-none !overflow-hidden",
        )}
      >
        <Stack
          space="1"
          fullWidth
          grow
          padding="2"
          overflow="yAuto"
          scrollbar
          className="max-h-[300px] overflow-x-hidden h-fit"
        >
          <input
            data-element-id="tag-filter-search-input"
            type="search"
            className="placeholder:text-slate-600 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 border-none bg-slate-100 dark:bg-white/10 w-full px-2 py-1.5 text-base sm:text-sm rounded-lg text-slate-900 dark:text-white"
            placeholder={i18n._({
              id: "PTtf3y" /* Search tags... */,
            })}
            value={tagSearchText}
            onChange={(event) => setTagSearchText(event.target.value)}
          />
          {items?.length > 0 ? (
            items.map((item) => (
              <Row
                data-element-id="tag-filter-tag-menu-item"
                data-element-key={item.id}
                position="relative"
                cursor="default"
                padding="2"
                rounded="lg"
                className="transition-all hover:bg-slate-100 dark:hover:bg-white/20"
                onClick={() => {
                  setTagsForFilter((previousTagsForFilter) =>
                    handleForEach.has(item.id)
                      ? previousTagsForFilter.filter(
                          (tag) => tag.id !== item.id,
                        )
                      : [...previousTagsForFilter, item],
                  );
                }}
                key={item.id}
              >
                <BlueCheckbox
                  data-element-id="tag-filter-tag-checkbox"
                  type="checkbox"
                  checked={handleForEach.has(item.id)}
                  readOnly={true}
                />
                <Text scale="sm" truncate>
                  {item.name}
                </Text>
              </Row>
            ))
          ) : (
            <Paragraph py="2" scale="sm" tone="grayMuted" layout="center">
              <Trans id="WRRjA9" /* No tags found */ />
            </Paragraph>
          )}
        </Stack>
        {tagsForFilter.length > 0 &&
        (tagSearchText.trim() === "" || items.length > 0) ? (
          <Stack
            px="2"
            py="1"
            borderTop
            className="border-gray-200 dark:border-gray-700"
            fullWidth
          >
            <Button
              data-element-id="tag-filter-clear-button"
              onClick={() => {
                setTagsForFilter([]);
              }}
              fullWidth
              className="py-1.5"
              padding="chip"
              scale="sm"
              extraClassName="text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
              rounded="lg"
              transition="colors"
            >
              <Trans id="Sje86b" /* Clear all tags */ />
            </Button>
          </Stack>
        ) : null}
      </MenuItems>
    </Menu>
  );
}
