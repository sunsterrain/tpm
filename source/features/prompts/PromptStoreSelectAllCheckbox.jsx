import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { getLocalePromptStore } from "./settingsHelpers.js";
import { PlusIcon } from "../../services/storage/ChatStorage.jsx";
import { filterAgentsBySearch } from "../agents/BuiltInAgentRegistry.js";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.js";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useMemo, useState } from "react";
import { TagFilterMenuButton } from "./TagFilterMenuButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { SearchBarFrame } from "../../shared/ui/layout/SearchBarFrame.jsx";
import { SearchFieldIcon } from "../../shared/ui/icons/SearchFieldIcon.jsx";
import { StoreFilterLink } from "../../shared/ui/buttons/StoreFilterLink.jsx";
import {
  PromptStorePromptAddButton,
  PromptStoreSearchInput,
  PromptTagRow,
  PromptTagText,
  StorePromptTitle,
} from "./PromptStoreSelectAllCheckboxElements.jsx";

export function PromptStoreSelectAllCheckbox({ onSelected }) {
  const { i18n } = useLingui();
  const localePromptStore = useMemo(
    () => getLocalePromptStore(i18n.locale),
    [i18n.locale],
  );
  const [elevenAPIKey, setElevenAPIKey] = useState("");
  const debouncedValue = useDebouncedValue(elevenAPIKey, 300);
  const [tagsForFilter, setTagsForFilter] = useState([]);
  const allTags = useMemo(() => {
    const map = new Map();
    localePromptStore.forEach((item) => {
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
  }, [localePromptStore]);
  const visiblePrompts = useMemo(() => {
    let matchingPrompts = filterAgentsBySearch(
      localePromptStore,
      debouncedValue,
    );
    if (tagsForFilter.length > 0) {
      matchingPrompts = matchingPrompts.filter((item) =>
        tagsForFilter.some((tag) => tag.id === item.tag),
      );
    }
    return matchingPrompts;
  }, [debouncedValue, localePromptStore, tagsForFilter]);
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
          <StoreFilterLink
            data-element-id="prompt-store-select-multiple-button"
            onClick={() => setShowLabeledCheckbox(true)}
            className="w-fit"
          >
            <ChecklistIcon className="w-4 h-4" />
            <Trans id="MZXtNc" /* Select multiple prompts */ />
          </StoreFilterLink>
          <CenteredRow fullWidth className="sm:w-fit" gap="2">
            <SearchBarFrame fullWidth>
              <PromptStoreSearchInput
                data-element-id="prompt-store-search-input"
                type="search"
                placeholder={CoreI18n._({
                  id: "z-mgCt" /* Search prompts... */,
                })}
                value={elevenAPIKey}
                onChange={(event) => setElevenAPIKey(event.target.value)}
              />
              <SearchFieldIcon />
            </SearchBarFrame>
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
              <PromptTagRow key={item.id}>
                <Column gap="4">
                  <StorePromptTitle>{item.title}</StorePromptTitle>
                  <p
                    style={{
                      overflowWrap: "anywhere",
                    }}
                    className="line-clamp-1"
                  >
                    {item.prompt}
                  </p>
                  <PromptTagText>
                    <Trans
                      id="L6Cyx4"
                      /* Tags: {promptTag} */ values={{
                        promptTag: tag,
                      }}
                    />
                  </PromptTagText>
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
                  <PromptStorePromptAddButton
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
                  >
                    <PlusIcon />
                  </PromptStorePromptAddButton>
                )}
              </PromptTagRow>
            );
          })}
        </ResponsiveGrid>
      </ContainerBox>
    </div>
  );
}
