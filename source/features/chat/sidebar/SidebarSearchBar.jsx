import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { i18n } from "@lingui/core";
import { SearchIcon } from "../../../shared/icons/SearchIcon.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";

export function SidebarSearchBar({ searchText, setSearchText, resolvedSidebarTheme }) {
  return (
    <div
      className={
        "jsx-7078ffb922cb3c38 " +
        (joinClassNames(
          "w-[calc(100%-80px)]",
          "flex h-full items-center relative transition-[width] ease-in-out",
        ) || "")
      }
    >
      <input
        data-element-id="search-chats-bar"
        type="text"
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
        className={
          "jsx-7078ffb922cb3c38 " +
          (joinClassNames(
            "w-full grow h-full ps-8 pe-6 text-base leading-normal rounded-xl col-start-1 row-start-1 border-0 focus:ring-2 focus:ring-blue-600 focus:ring-inset",
            resolvedSidebarTheme === "always-dark"
              ? "placeholder:text-white/70 text-white bg-[color:--sidebar-color] "
              : "dark:placeholder:text-white/70 placeholder:text-slate-500 text-slate-900 bg-slate-900/10 dark:text-white dark:bg-[color:--sidebar-color] ",
          ) || "")
        }
      />
      <span
        className={
          "jsx-7078ffb922cb3c38 " +
          (joinClassNames(
            "pointer-events-none absolute inset-x-0 ps-2 self-center justify-self-start",
            resolvedSidebarTheme === "always-dark"
              ? "text-white/70"
              : "dark:text-white/70 text-slate-500",
          ) || "")
        }
      >
        <SearchIcon className="h-5 w-5" />
      </span>
      <button
        data-element-id="sidebar-search-clear-button"
        aria-label={i18n._({
          id: "V8yTm6" /* Clear search */,
        })}
        onClick={() => setSearchText("")}
        className={
          "jsx-7078ffb922cb3c38 " +
          (joinClassNames(
            resolvedSidebarTheme === "always-dark"
              ? "text-white"
              : "dark:text-white text-slate-500",
            searchText ? "block" : "hidden",
            "ms-auto transition-all me-2 w-4 h-4 absolute inset-x-0 self-center justify-self-end focus-visible:outline-blue-600",
          ) || "")
        }
      >
        <CloseIcon className="w-4 h-4" />
      </button>
    </div>
  );
}
