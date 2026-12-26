import { i18n as sharedI18n } from "@lingui/core";
import { SearchIcon } from "../../shared/icons/SearchIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { PromptLibrarySearchInput, PromptSearchIconSlot } from "./PromptsPageElements.jsx";

/** Search box of the prompt library. Escape empties it. */
export function PromptSearchInput({ searchText, setSearchText }) {
  return (
    <Stack position="relative" fullWidth>
      <PromptLibrarySearchInput
        data-element-id="prompt-library-search-input"
        type="text"
        placeholder={sharedI18n._({
          id: "9Bfco2" /* Search your prompts */,
        })}
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && searchText !== "") {
            event.preventDefault();
            setSearchText("");
          }
        }}
      />
      <PromptSearchIconSlot>
        <SearchIcon className="w-4 h-4 shrink-0" />
      </PromptSearchIconSlot>
    </Stack>
  );
}
