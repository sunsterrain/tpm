import { ComboboxInputFrame } from "../layout/ComboboxInputFrame.jsx";
import { ComboboxSearchField } from "../fields/ComboboxSearchField.jsx";
import { ComboboxSearchIcon } from "../icons/ComboboxSearchIcon.jsx";
import { OptionList } from "../OptionList.jsx";
import { Stack } from "../Stack.jsx";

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
}) {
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
          onKeyDownCapture={(event) => {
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
