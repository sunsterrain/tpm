import type { Model } from "../../../../shared/types"; import { Column } from "../../../../shared/ui/Column.tsx";
import { SearchInput } from "../../../../shared/ui/SearchInput.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { ChatFilterChecklist } from "../ChatFilterChecklist.tsx";
import { Trans } from "@lingui/react";
import { ModelAndProviderIcons } from "../../../models/ModelAndProviderIcons.tsx";
import { SmallIconSlot } from "../../../../shared/ui/text/SmallIconSlot.tsx";
import { Text } from "../../../../shared/ui/Text.tsx";
import { nameToHexColor } from "../../../../shared/utils/colors.ts";
import { NoResultsFoundText } from "../ChatFilterSortElements.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ChatFilterOptionsProps {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  filteredModels: Model[];
  draftModelIDs: string[];
  setDraftModelIDs: Dispatch<SetStateAction<string[]>>;
  filteredTags: { id: string; name: string; }[];
  draftTags: any[];
  setDraftTags: (value: (previousTags: any[]) => any[]) => void;
  hasFilterOptions: boolean;
}

/** Search for and tick the models and tags to filter chats by. */
export function ChatFilterOptions({
  searchText,
  setSearchText,
  filteredModels,
  draftModelIDs,
  setDraftModelIDs,
  filteredTags,
  draftTags,
  setDraftTags,
  hasFilterOptions,
}: ChatFilterOptionsProps) {
  return (
    <Column gap="2">
      <SearchInput
        data-element-id="chat-filter-search-input"
        placeholder={CoreI18n._({
          id: "A1taO8" /* Search */,
        })}
        type="search"
        autoComplete="off"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />
      <Stack maxHeight="260px" overflow="yAuto" scrollbar>
        {filteredModels.length > 0 ? (
          <ChatFilterChecklist
            title={<Trans id="__nm2_" /* Models */ />}
            items={filteredModels}
            isItemChecked={(model) => draftModelIDs.includes(model.id)}
            onToggleItem={(model, isChecked) =>
              setDraftModelIDs((previousIDs) =>
                isChecked
                  ? previousIDs.filter((modelID) => modelID !== model.id)
                  : [...previousIDs, model.id],
              )
            }
            getItemLabel={(model) => model.title}
            renderItemIcon={(model) => (
              <ModelAndProviderIcons model={model.id} defaultURL={model.iconUrl} size="size4" />
            )}
            toggleElementID="chat-filter-models-toggle"
            listElementID="chat-filter-models-list"
            checkboxElementID="chat-filter-model-checkbox"
          />
        ) : null}
        {filteredTags.length > 0 ? (
          <ChatFilterChecklist
            title={<Trans id="OYHzN1" /* Tags */ />}
            items={filteredTags}
            isItemChecked={(chatTag) => draftTags.some((tag) => tag.name === chatTag.name)}
            onToggleItem={(chatTag, isChecked) =>
              setDraftTags((previousTags) =>
                isChecked
                  ? previousTags.filter((tag) => tag.id !== chatTag.id)
                  : [...previousTags, chatTag],
              )
            }
            getItemLabel={(chatTag) => chatTag.name}
            renderItemIcon={(chatTag) => (
              <SmallIconSlot>
                <Text
                  box="2.5"
                  rounded="full"
                  style={{ backgroundColor: nameToHexColor(chatTag.name) }}
                />
              </SmallIconSlot>
            )}
            toggleElementID="chat-filter-tags-toggle"
            listElementID="chat-filter-tags-list"
            checkboxElementID="chat-filter-tag-checkbox"
          />
        ) : null}
        {hasFilterOptions ? null : (
          <NoResultsFoundText>
            <Trans id="AxPAXW" /* No results found */ />
          </NoResultsFoundText>
        )}
      </Stack>
    </Column>
  );
}
