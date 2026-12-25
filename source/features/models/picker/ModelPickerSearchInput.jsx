import { useRef } from "react";
import { useMountEffect } from "../../../shared/hooks/useMountEffect.js";
import { SearchInput } from "../../../shared/ui/SearchInput.jsx";
import { i18n } from "@lingui/core";

export function ModelPickerSearchInput({ searchKeyword, onChange }) {
  const searchInputRef = useRef(null);
  useMountEffect(() => {
    const timeoutID = setTimeout(() => {
      searchInputRef.current.focus();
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
      placeholder={i18n._({
        id: "A1taO8" /* Search */,
      })}
      ref={searchInputRef}
      type="search"
    />
  );
}
