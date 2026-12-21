import * as React from "react";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { SearchInput } from "../../ui/SearchInput.jsx";
import { i18n } from "@lingui/core";
export function ModelPickerSearchInputView({ value, onChange }) {
  let ref = React.useRef(null);
  MountEffectHook(() => {
    let setTimeoutResult = setTimeout(() => {
      ref.current.focus();
    }, 100);
    return () => {
      onChange("");
      clearTimeout(setTimeoutResult);
    };
  });
  return (
    <SearchInput
      data-element-id="model-picker-search-input"
      value={value}
      onKeyDown={function (event) {
        " " === event.key && event.stopPropagation();
      }}
      autoComplete="off"
      onChange={(event) => onChange(event.target.value)}
      placeholder={i18n._({
        id: "A1taO8",
      })}
      ref={ref}
      type="search"
    />
  );
}
