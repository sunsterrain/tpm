import { useRef, type Dispatch, type SetStateAction } from "react";
import { useMountEffect } from "../../../shared/hooks/useMountEffect.ts";
import { SearchInput } from "../../../shared/ui/SearchInput.tsx";
import { i18n } from "@lingui/core";

export function ModelPickerSearchInput({
  searchKeyword,
  onChange,
}: {
  searchKeyword: string;
  onChange: Dispatch<SetStateAction<string>>;
}) {
  const searchInputRef = useRef<HTMLElement | null>(null);
  useMountEffect(() => {
    const timeoutID = setTimeout(() => {
      searchInputRef.current!.focus();
    }, 100);
    return () => {
      onChange("");
      clearTimeout(timeoutID);
    };
  });
  return (
    <SearchInput
      data-element-id="model-picker-search-input"
      value={searchKeyword}
      onKeyDown={function (event) {
        if (event.key === " ") {
          event.stopPropagation();
        }
      }}
      autoComplete="off"
      onChange={(event) => onChange(event.target.value)}
      placeholder={i18n._("Search")}
      ref={searchInputRef}
      type="search"
    />
  );
}
