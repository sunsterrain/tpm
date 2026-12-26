import { Column } from "../../../../shared/ui/Column.jsx";
import { SortByCard, ChatFilterSortOption } from "../ChatFilterSortElements.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { chatSortOptions } from "../chatSortOptions.js";
import { chatFilterRowClasses } from "../chatFilterRowClasses.js";
import { Text } from "../../../../shared/ui/Text.jsx";

export function ChatSortOptions({ draftSortOption, setDraftSortOption, i18n }) {
  return (
    <Column gap="2">
      <SortByCard>
        <Trans id="_HgF9q" /* Sort by */ />
      </SortByCard>
      <Stack
        data-element-id="chat-filter-sort-options-list"
        className="max-h-[200px]"
        overflow="yAuto"
        scrollbar
      >
        {chatSortOptions.map((chatSortOption) => (
          <label
            data-element-id="chat-filter-sort-option-item"
            data-element-key={chatSortOption.id}
            className={chatFilterRowClasses}
            key={chatSortOption.id}
          >
            <ChatFilterSortOption
              data-element-id="chat-filter-sort-option-input"
              type="radio"
              checked={chatSortOption.id === draftSortOption}
              onChange={() => setDraftSortOption(chatSortOption.id)}
            />
            <Text truncate weight="semibold">
              {i18n._(chatSortOption.name)}
            </Text>
          </label>
        ))}
      </Stack>
    </Column>
  );
}
