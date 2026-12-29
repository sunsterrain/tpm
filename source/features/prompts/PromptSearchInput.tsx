import { i18n as sharedI18n } from "@lingui/core";
import { SearchIcon } from "../../shared/icons/SearchIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { PromptLibrarySearchInput, PromptSearchIconSlot } from "./PromptsPageElements.tsx";
import type { Dispatch, SetStateAction } from "react";

interface PromptSearchInputProps {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
}

/** Search box of the prompt library. Escape empties it. */
export function PromptSearchInput({ searchText, setSearchText }: PromptSearchInputProps) {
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
        <SearchIcon size="4" noShrink />
      </PromptSearchIconSlot>
    </Stack>
  );
}
