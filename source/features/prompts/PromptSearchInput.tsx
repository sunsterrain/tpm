import { i18n as sharedI18n } from "@lingui/core";
import { SearchIcon } from "../../shared/icons/SearchIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { Dispatch, SetStateAction } from "react";

function PromptLibrarySearchInput(props: FieldProps) {
  return (
    <Field
      text="fine"
      rounded="lg"
      padding="y2"
      fullWidth
      ps="9"
      pe="3"
      fill="zincDeepDark"
      lineColor="gray300"
      bordered
      className="dark:border-gray-700"
      {...props}
    />
  );
}

function PromptSearchIconSlot(props: TextProps) {
  return (
    <Text
      layout="row"
      tone="captionGray"
      position="absolute"
      edges="row"
      ps="3"
      insetTo="start"
      justify="center"
      className="self-center"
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
