import type { ComponentProps, Dispatch, SetStateAction } from "react";
import { i18n as sharedI18n } from "@lingui/core";
import { SearchIcon } from "../../shared/icons/SearchIcon.tsx";

import { Field, type FieldProps } from "../../shared/ui/Field.tsx";

function PromptLibrarySearchInput(props: FieldProps) {
  return (
    <Field
      className="text-base sm:text-sm rounded-lg py-2 w-full ps-9 pe-3 dark:bg-zinc-800 border-gray-300 border dark:border-gray-700"
      {...props}
    />
  );
}

function PromptSearchIconSlot(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center text-gray-500 absolute inset-y-0 ps-3 start-0 justify-center self-center"
      {...props}
    />
  );
}

interface PromptSearchInputProps {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
}

/** Search box of the prompt library. Escape empties it. */
export function PromptSearchInput({ searchText, setSearchText }: PromptSearchInputProps) {
  return (
    <div className="relative w-full">
      <PromptLibrarySearchInput
        data-element-id="prompt-library-search-input"
        type="text"
        placeholder={sharedI18n._("Search your prompts")}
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
    </div>
  );
}
