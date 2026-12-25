import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { getLocalePromptStore } from "../Settings.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { filterAgentsBySearch } from "../agents/BuiltInAgentRegistry.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useMemo, useState } from "react";
import { TagFilterMenuButton } from "./TagFilterMenuButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Field } from "../components/ui/Field.jsx";
export function PromptStoreSelectAllCheckbox({ onSelected }) {
  const { i18n } = useLingui();
  const items = useMemo(() => getLocalePromptStore(i18n.locale), [i18n.locale]);
  const [elevenAPIKey, setElevenAPIKey] = useState("");
  const debouncedValue = useDebouncedValue(elevenAPIKey, 300);
  const [tagsForFilter, setTagsForFilter] = useState([]);
  const allTags = useMemo(() => {
    const map = new Map();
    items.forEach((item) => {
      const tag = item.tag;
      if (tag) {
        map.set(tag, {
          id: tag,
          name: tag,
        });
      }
    });
    return Array.from(map.values()).sort((left, right) =>
      left.name.localeCompare(right.name),
    );
  }, [items]);
  const visiblePrompts = useMemo(() => {
    let matchingPrompts = filterAgentsBySearch(items, debouncedValue);
    if (tagsForFilter.length > 0) {
      matchingPrompts = matchingPrompts.filter((item) =>
        tagsForFilter.some((tag) => tag.id === item.tag),
      );
    }
    return matchingPrompts;
  }, [debouncedValue, items, tagsForFilter]);
  const [ids, setIds] = useState([]);
  const [showLabeledCheckbox, setShowLabeledCheckbox] = useState(false);
  return (
    <div className="space-y-6 min-h-[450px]">
      {showLabeledCheckbox ? (
        <Stack layout="row" align="center" justify="between" wrapItems gap="4">
          <CenteredRow gap="4" shrinkNone>
            <LabeledCheckbox
              data-element-id="prompt-store-select-all-checkbox"
              checked={ids?.length === visiblePrompts?.length}
              onChange={() =>
                setIds(
                  ids?.length === visiblePrompts?.length
                    ? []
                    : visiblePrompts.map((item) => item.id),
                )
              }
              label={CoreI18n._({
                id: "mCB6Je" /* Select All */,
              })}
            />
            {ids.length ? (
              <LinkButton
                data-element-id="prompt-store-clear-selection-button"
                onClick={() => {
                  setIds([]);
                }}
                variant="linkAuto"
                weight="semibold"
              >
                <Trans
                  id="UK3fsk"
                  /* Clear Selections ({0}) */ values={{
                    0: ids.length,
                  }}
                />
              </LinkButton>
            ) : null}
          </CenteredRow>
          <CenteredRow gap="2" nowrap>
            <ActionButton
              data-element-id="prompt-store-add-selected-button"
              onClick={() => {
                onSelected(ids);
                setIds([]);
                setShowLabeledCheckbox(false);
              }}
              type="button"
              variant="success"
              gap="2"
              padding="cozy"
              disabled={ids.length === 0}
            >
              →
              <span>
                <Trans id="UCDdDm" /* Install selected */ />
                {" ("}
                {ids.length})
              </span>
            </ActionButton>
            <ActionButton
              data-element-id="prompt-store-cancel-selection-button"
              onClick={() => {
                setIds([]);
                setShowLabeledCheckbox(false);
              }}
              type="button"
              variant="danger"
              gap="2"
              padding="cozy"
            >
              <span>
                <Trans id="OfhWJH" /* Reset */ />
              </span>
            </ActionButton>
          </CenteredRow>
        </Stack>
      ) : (
        <Stack
          layout="column"
          gap="3"
          gapSm="2"
          responsiveRow
          alignSm="center"
          justifySm="between"
        >
          <LinkButton
            data-element-id="prompt-store-select-multiple-button"
            onClick={() => setShowLabeledCheckbox(true)}
            variant="linkAuto"
            weight="semibold"
            layout="rowCenter"
            gap="2"
            className="w-fit"
          >
            <ChecklistIcon className="w-4 h-4" />
            <Trans id="MZXtNc" /* Select multiple prompts */ />
          </LinkButton>
          <CenteredRow fullWidth className="sm:w-fit" gap="2">
            <Row fullWidth antialiased rounded="xl" position="relative" h="11">
              <Field
                data-element-id="prompt-store-search-input"
                type="search"
                variant="soft10"
                layout="filled"
                rounded="xl"
                fullWidth
                text="base"
                ps="10"
                pe="2"
                fullHeight
                className="grow"
                placeholder={CoreI18n._({
                  id: "z-mgCt" /* Search prompts... */,
                })}
                value={elevenAPIKey}
                onChange={(event) => setElevenAPIKey(event.target.value)}
              />
              <SearchIcon className="h-5 w-5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
            </Row>
            <TagFilterMenuButton
              allTags={allTags}
              tagsForFilter={tagsForFilter}
              setTagsForFilter={setTagsForFilter}
              panelClassName="!w-64"
            />
          </CenteredRow>
        </Stack>
      )}
      <ContainerBox overflow="auto" my="2">
        {elevenAPIKey && visiblePrompts.length === 0 ? (
          <Box tone="body" textSize="base" textAlign="center">
            <Trans id="KaEIDi" /* No prompts found */ />
          </Box>
        ) : null}
        <ResponsiveGrid
          columns={{
            "@750": 2,
          }}
          gap={4}
        >
          {visiblePrompts.map((item) => {
            const { tag } = item;
            return (
              <Row
                padding="4"
                bordered
                line="grayMid"
                rounded="xl"
                gap="4"
                fullHeight
                fullWidth
                key={item.id}
              >
                <Column gap="4">
                  <Heading
                    level={3}
                    leading="5"
                    lineClamp="1"
                    scale="lg"
                    weight="semibold"
                  >
                    {item.title}
                  </Heading>
                  <p
                    style={{
                      overflowWrap: "anywhere",
                    }}
                    className="line-clamp-1"
                  >
                    {item.prompt}
                  </p>
                  <WrappingRow
                    align="center"
                    gap="1"
                    tone="body"
                    textSize="xs"
                    extraClassName="leading-5"
                  >
                    <Trans
                      id="L6Cyx4"
                      /* Tags: {promptTag} */ values={{
                        promptTag: tag,
                      }}
                    />
                  </WrappingRow>
                </Column>
                {showLabeledCheckbox ? (
                  <LabeledCheckbox
                    data-element-id="prompt-store-prompt-checkbox"
                    data-element-key={item.id}
                    checked={ids.includes(item.id)}
                    onChange={() => {
                      if (ids.includes(item.id)) {
                        setIds((previousItems) =>
                          previousItems.filter(
                            (previousItem) => previousItem !== item.id,
                          ),
                        );
                      } else {
                        setIds((previousItems) => [...previousItems, item.id]);
                      }
                    }}
                  />
                ) : (
                  <Button
                    data-element-id="prompt-store-prompt-add-button"
                    data-element-key={item.id}
                    onClick={() => {
                      onSelected([item.id]);
                      setIds([]);
                    }}
                    data-tooltip-id="global"
                    data-tooltip-content={CoreI18n._({
                      id: "m16xKo" /* Add */,
                    })}
                    rounded="md"
                    weight="medium"
                    layout="inlineRow"
                    gap="2"
                    focusRing
                    scale="sm"
                    padding="compact"
                    border
                    tone="white"
                    line="transparent"
                    fill="greenStrong"
                    shadow="sm"
                    disabledFill="gray"
                    className="h-fit hover:bg-green-600/80 active:bg-green-600/75 focus:ring-green-600"
                  >
                    <PlusIcon />
                  </Button>
                )}
              </Row>
            );
          })}
        </ResponsiveGrid>
      </ContainerBox>
    </div>
  );
}
