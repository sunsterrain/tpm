import { ComboboxInputFrame } from "../layout/ComboboxInputFrame.tsx";
import { ComboboxSearchField } from "../fields/ComboboxSearchField.tsx";
import { ComboboxSearchIcon } from "../icons/ComboboxSearchIcon.tsx";
import { OptionList } from "../OptionList.tsx";
import { Stack } from "../Stack.tsx";
import type { Dispatch, ReactNode, RefObject, SetStateAction } from "react";

interface ComboboxSearchPanelProps {
  elementIDPrefix: string;
  placeholder: string;
  searchText: string;
  onSearch: Dispatch<SetStateAction<string>>;
  onClose: (value?: { reset: boolean }) => void;
  inputRef: RefObject<any>;
  autoFocus?: boolean;
  children: ReactNode;
}

/**
 * Search field with the scrolling list of matches below it. Escape closes the panel, and so does
 * Backspace in an empty field, which also asks for a reset. `elementIDPrefix` names both parts.
 */
export function ComboboxSearchPanel({
  elementIDPrefix,
  placeholder,
  searchText,
  onSearch,
  onClose,
  inputRef,
  autoFocus,
  children,
}: ComboboxSearchPanelProps) {
  return (
    <>
      <ComboboxInputFrame>
        <ComboboxSearchField
          data-element-id={`${elementIDPrefix}-search-input`}
          type="search"
          autoFocus={autoFocus}
          onChange={(event) => {
            onSearch(event.target.value);
          }}
          placeholder={placeholder}
          onKeyDownCapture={(event: any) => {
            if (event.key === "Escape") onClose();
            if (event.key === "Backspace" && searchText.length === 0) onClose({ reset: true });
          }}
          ref={inputRef}
        />
        <ComboboxSearchIcon aria-hidden="true" />
      </ComboboxInputFrame>
      <Stack scrollbar h="48" overflow="auto">
        <OptionList
          data-element-id={`${elementIDPrefix}-list`}
          as="div"
          static={true}
          textSize="fine"
          padding="y1"
          width="full"
          quiet
        >
          {children}
        </OptionList>
      </Stack>
    </>
  );
}
