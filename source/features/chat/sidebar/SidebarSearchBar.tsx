import type { ComponentProps, Dispatch, SetStateAction } from "react";
import { type FieldProps, Field } from "../../../shared/ui/Field.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { i18n } from "@lingui/core";
import { SearchIcon } from "../../../shared/icons/SearchIcon.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";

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
    <div className="flex items-center relative h-full transition-[width] w-[calc(100%-80px)] ease-in-out">
      <SidebarSearchField
        data-element-id="search-chats-bar"
        placeholder={i18n._("Search chats")}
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
        <SearchIcon className="w-5 h-5" />
      </SidebarSearchIconSlot>
      <SidebarSearchClearButton
        data-element-id="sidebar-search-clear-button"
        aria-label={i18n._("Clear search")}
        onClick={() => setSearchText("")}
        className={`${searchText ? "block" : ""} ${!searchText ? "hidden" : ""}`}
        alwaysDark={isAlwaysDark}
      >
        <CloseIcon className="w-4 h-4" />
      </SidebarSearchClearButton>
    </div>
  );
}

function SidebarSearchField({
  alwaysDark,
  ...props
}: Omit<FieldProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Field
      type="text"
      className={joinClassNames(
        "rounded-xl w-full text-base ps-8 pe-6 leading-normal h-full border-0 focus:ring-2 grow col-start-1 row-start-1 focus:ring-blue-600 focus:ring-inset",
        alwaysDark
          ? "placeholder:text-white/70 text-white bg-[color:--sidebar-color]"
          : "dark:placeholder:text-white/70 placeholder:text-slate-500 text-slate-900 bg-slate-900/10 dark:text-white dark:bg-[color:--sidebar-color]",
      )}
      {...props}
    />
  );
}

function SidebarSearchIconSlot({
  alwaysDark,
  ...props
}: Omit<ComponentProps<"span">, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <span
      className={`absolute pointer-events-none ps-2 inset-x-0 self-center justify-self-start ${alwaysDark ? "text-white/70" : "dark:text-white/70 text-slate-500"}`}
      {...props}
    />
  );
}

function SidebarSearchClearButton({
  alwaysDark,
  ...props
}: Omit<ButtonProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        `w-4 h-4 transition-all absolute ms-auto me-2 focus-visible:outline-blue-600 self-center inset-x-0 justify-self-end ${alwaysDark ? "text-white" : "dark:text-white text-slate-500"}`,
        props.className,
      )}
    />
  );
}
