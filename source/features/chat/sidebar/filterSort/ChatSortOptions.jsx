import { Column } from "../../../../shared/ui/Column.jsx";
import { SortByCard, ChatFilterSortOption } from "../ChatFilterSortElements.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { chatSortOptions } from "../chatSortOptions.ts";
import { Text } from "../../../../shared/ui/Text.jsx";

export function ChatSortOptions({ draftSortOption, setDraftSortOption, i18n }) {
  return (
    <Column gap="2">
      <SortByCard>
        <Trans id="_HgF9q" /* Sort by */ />
      </SortByCard>
      <Stack
        data-element-id="chat-filter-sort-options-list"
        maxHeight="200px"
        overflow="yAuto"
        scrollbar
      >
        {chatSortOptions.map((chatSortOption) => (
          <Text
            as="label"
            data-element-id="chat-filter-sort-option-item"
            data-element-key={chatSortOption.id}
            layout="row"
            scale="base"
            gap="2"
            rounded="10px"
            px="2"
            py="1.5"
            fullWidth
            transition="colors"
            cursor="pointer"
            textSizeSm="sm"
            className="hover:bg-slate-900/10 dark:hover:bg-white/20 active:bg-slate-900/[15%] dark:active:bg-white/25"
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
          </Text>
        ))}
      </Stack>
    </Column>
  );
}
