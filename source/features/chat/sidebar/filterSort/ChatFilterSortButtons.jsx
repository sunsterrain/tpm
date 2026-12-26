import { ResetRow } from "../ChatFilterSortElements.jsx";
import { ThemedButton } from "../../../../shared/ui/ThemedButton.jsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.ts";
import { chatFilterButtonClasses } from "../chatFilterButtonClasses.ts";
import { SORT_RECENT_FIRST } from "../sortChatsBySelectedOption.ts";
import { Trans } from "@lingui/react";

/** Reset, cancel and apply. */
export function ChatFilterSortButtons({
  setDraftTags,
  setDraftModelIDs,
  setDraftSortOption,
  tags,
  selectedModelIDs,
  selectedOption,
  setSearchText,
  close,
  setTags,
  draftTags,
  setSelectedModelIDs,
  draftModelIDs,
  setSelectedOption,
  draftSortOption,
}) {
  return (
    <ResetRow>
      <ThemedButton
        data-element-id="chat-filter-sort-reset-button"
        theme="transparent"
        className={joinClassNames(chatFilterButtonClasses, "me-auto")}
        onClick={() => {
          setDraftTags([]);
          setDraftModelIDs([]);
          setDraftSortOption(SORT_RECENT_FIRST);
        }}
      >
        <Trans id="OfhWJH" /* Reset */ />
      </ThemedButton>
      <ThemedButton
        data-element-id="chat-filter-sort-cancel-button"
        theme="transparent"
        className={chatFilterButtonClasses}
        onClick={() => {
          setDraftTags(tags);
          setDraftModelIDs(selectedModelIDs);
          setDraftSortOption(selectedOption);
          setSearchText("");
          close();
        }}
      >
        <Trans id="dEgA5A" /* Cancel */ />
      </ThemedButton>
      <ThemedButton
        data-element-id="chat-filter-sort-apply-button"
        className={chatFilterButtonClasses}
        onClick={() => {
          setTags(draftTags);
          setSelectedModelIDs(draftModelIDs);
          setSelectedOption(draftSortOption);
          setSearchText("");
          close();
        }}
      >
        <Trans id="DB8zMK" /* Apply */ />
      </ThemedButton>
    </ResetRow>
  );
}
