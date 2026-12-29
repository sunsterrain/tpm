import { SidebarSearchClearButton } from "./SidebarSearchBarElements.tsx";
import { SidebarSearchIconSlot } from "./SidebarSearchBarElements.tsx";
import { SidebarSearchField } from "./SidebarSearchBarElements.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { i18n } from "@lingui/core";
import { SearchIcon } from "../../../shared/icons/SearchIcon.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

interface SidebarSearchBarProps {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  resolvedSidebarTheme: string;
}

export function SidebarSearchBar({
  searchText,
  setSearchText,
  resolvedSidebarTheme,
}: SidebarSearchBarProps) {
  const isAlwaysDark = resolvedSidebarTheme === "always-dark";
  return (
    <Row position="relative" fullHeight transition="width" w="calc(100%-80px)" ease="in-out">
      <SidebarSearchField
        data-element-id="search-chats-bar"
        placeholder={i18n._({
          id: "a4xYoA" /* Search chats */,
        })}
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        onKeyDown={(event) => {
          if (event.keyCode === 27) {
            setSearchText("");
          }
        }}
        alwaysDark={isAlwaysDark}
      />
      <SidebarSearchIconSlot alwaysDark={isAlwaysDark}>
        <SearchIcon size="5" />
      </SidebarSearchIconSlot>
      <SidebarSearchClearButton
        data-element-id="sidebar-search-clear-button"
        aria-label={i18n._({
          id: "V8yTm6" /* Clear search */,
        })}
        onClick={() => setSearchText("")}
        layout={searchText ? "block" : undefined}
        hidden={!searchText}
        alwaysDark={isAlwaysDark}
      >
        <CloseIcon size="4" />
      </SidebarSearchClearButton>
    </Row>
  );
}
