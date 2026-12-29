import type { IconComponent } from "../../../shared/types";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

import { i18n } from "@lingui/core";
import { SearchIcon } from "../../../shared/icons/SearchIcon.tsx";
import { VIEW_GRID, VIEW_LIST } from "./chatFilesPanelHelpers.ts";
import { WidgetsIcon } from "../../../shared/icons/WidgetsIcon.tsx";
import { EqualsIcon } from "../../../shared/icons/EqualsIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

type ToolbarToggleButtonProps = Omit<ButtonProps, "pressed" | "icon"> & {
  pressed: boolean;
  icon: IconComponent;
};

/** Round-cornered icon button that stays filled while `pressed`. */
function ToolbarToggleButton({ pressed, icon: Icon, ...props }: ToolbarToggleButtonProps) {
  return (
    <Button
      type="button"
      className={`flex items-center justify-center rounded-lg p-2 transition-colors focus-visible:outline-blue-500 focus-visible:outline-offset-2 ${pressed ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"} ${pressed ? "bg-slate-900/10 dark:bg-white/20" : ""} ${pressed ? "" : "hover:bg-slate-900/10 dark:hover:bg-white/10"}`}
      {...props}
    >
      <Icon className="h-4 w-4" />
    </Button>
  );
}

interface ChatFilesToolbarProps {
  showSearchInput: boolean;
  closeSearch: () => void;
  setShowSearchInput: Dispatch<SetStateAction<boolean>>;
  viewMode: string;
  setViewMode: Dispatch<SetStateAction<string>>;
}

export function ChatFilesToolbar({
  showSearchInput,
  closeSearch,
  setShowSearchInput,
  viewMode,
  setViewMode,
}: ChatFilesToolbarProps) {
  return (
    <div className="flex items-center gap-0.5 shrink-0">
      <ToolbarToggleButton
        data-element-id="chat-files-search-button"
        aria-label={i18n._("Search files")}
        {...tooltip(i18n._("Search"))}
        onClick={() => (showSearchInput ? closeSearch() : setShowSearchInput(true))}
        pressed={showSearchInput}
        icon={SearchIcon}
      />
      <ToolbarToggleButton
        data-element-id="chat-files-grid-view-button"
        aria-label={i18n._("Grid view")}
        aria-pressed={viewMode === VIEW_GRID}
        {...tooltip(i18n._("Grid view"))}
        onClick={() => setViewMode(VIEW_GRID)}
        pressed={viewMode === VIEW_GRID}
        icon={WidgetsIcon}
      />
      <ToolbarToggleButton
        data-element-id="chat-files-list-view-button"
        aria-label={i18n._("List view")}
        aria-pressed={viewMode === VIEW_LIST}
        {...tooltip(i18n._("List view"))}
        onClick={() => setViewMode(VIEW_LIST)}
        pressed={viewMode === VIEW_LIST}
        icon={EqualsIcon}
      />
    </div>
  );
}
