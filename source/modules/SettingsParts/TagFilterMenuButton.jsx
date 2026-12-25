import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { useMemo, useState } from "react";
import "../Settings.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { BlueCheckbox } from "../components/common/BlueCheckbox.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { Field } from "../components/ui/Field.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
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
    <Dropdown
      position="relative"
      layout="inline"
      align="start"
      className="antialiased self-stretch"
    >
      <MenuTrigger
        data-element-id="tag-filter-menu-button"
        variant="toolbar"
        layout="row"
        tone="body"
        fill="slate"
        rounded="xl"
        gap="2"
        transition="all"
        scale="base"
        padding="iconMd"
        truncate
        fullHeight
      >
        <InlineRow px="2" gap="1">
          <Trans id="oaz59c" /* Filter by tags */ />
          {tagsForFilter.length > 0 && (
            <Text
              weight="semibold"
              scale="sm"
              tone="accent"
              className="dark:text-blue-500"
              rounded="full"
            >
              ({tagsForFilter.length})
            </Text>
          )}
        </InlineRow>
        <ChevronDownIcon className="ms-2 shrink-0 h-5 w-5" aria-hidden="true" />
      </MenuTrigger>
      <MenuPanel
        data-element-id="tag-filter-menu"
        anchor="bottom end"
        line="slate"
        placement="start"
        layout="column"
        fill="popup"
        rounded="xl"
        offset="2"
        layer="20"
        width="56"
        quiet
        shadow="lg"
        className={joinClassNames("!overflow-hidden", panelClassName)}
      >
        <Stack
          space="1"
          fullWidth
          grow
          padding="2"
          overflow="yAuto"
          scrollbar
          fitHeight
          className="max-h-[300px] overflow-x-hidden"
        >
          <Field
            data-element-id="tag-filter-search-input"
            type="search"
            variant="soft10"
            layout="filled"
            text="fine"
            rounded="lg"
            fullWidth
            py="1.5"
            px="2"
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
                transition="all"
                className="hover:bg-slate-100 dark:hover:bg-white/20"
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
          <Stack px="2" py="1" borderTop line="gray" fullWidth>
            <Button
              data-element-id="tag-filter-clear-button"
              onClick={() => {
                setTagsForFilter([]);
              }}
              fullWidth
              py="1.5"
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
      </MenuPanel>
    </Dropdown>
  );
}
