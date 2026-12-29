import { SearchIcon } from "../../icons/SearchIcon.tsx";

import { ComboboxSearchField } from "../fields/ComboboxSearchField.tsx";

import { OptionList } from "../OptionList.tsx";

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
      <div className="w-full inline-flex items-center relative h-[44px]">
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
        <SearchIcon
          className="dark:text-slate-400 text-slate-600 absolute self-center start-2 h-5 w-5 shrink-0"
          aria-hidden="true"
        />
      </div>
      <div className="custom-scrollbar h-48 overflow-auto">
        <OptionList
          data-element-id={`${elementIDPrefix}-list`}
          as="div"
          static={true}
          className="text-base sm:text-sm py-1 w-full focus:outline-none"
        >
          {children}
        </OptionList>
      </div>
    </>
  );
}
