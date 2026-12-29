import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";

import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { i18n } from "@lingui/core";

import { CircleLineIcon } from "../../shared/icons/CircleLineIcon.tsx";
import { PanelLayoutIcon } from "../../shared/icons/PanelLayoutIcon.tsx";
import type { Dispatch, MouseEventHandler, RefObject, SetStateAction } from "react";

interface PluginsMenuSearchBarProps {
  searchInputRef: RefObject<any>;
  searchKeyword: string;
  setSearchKeyword: Dispatch<SetStateAction<string>>;
  enabledPluginUUIDs: string[];
  disableAllPlugins: MouseEventHandler<HTMLButtonElement>;
  startNewPreset: MouseEventHandler<HTMLButtonElement>;
}

export function PluginsMenuSearchBar({
  searchInputRef,
  searchKeyword,
  setSearchKeyword,
  enabledPluginUUIDs,
  disableAllPlugins,
  startNewPreset,
}: PluginsMenuSearchBarProps) {
  return (
    <div className="flex items-center flex-none mb-2 gap-1">
      <div className="flex-1 min-w-0">
        <SearchInput
          data-element-id="plugins-nav-search-input"
          ref={searchInputRef}
          value={searchKeyword}
          onKeyDown={(event) => {
            if (event.key === " ") {
              event.stopPropagation();
            }
          }}
          onChange={(event) => {
            setSearchKeyword(event.target.value);
          }}
          placeholder={i18n._("Search")}
          autoComplete="off"
          type="search"
        />
      </div>
      <DisableAllPluginsButton
        type="button"
        data-element-id="disable-all-plugins-button"
        aria-label={i18n._("Disable all plugins")}
        {...tooltip(i18n._("Disable all plugins"))}
        disabled={enabledPluginUUIDs.length === 0}
        onClick={disableAllPlugins}
      >
        <CircleLineIcon className="w-5 h-5" />
      </DisableAllPluginsButton>
      <Button
        variant="faint"
        className="flex items-center justify-center h-9 w-9 rounded-lg flex-none"
        type="button"
        data-element-id="new-plugin-preset-button"
        aria-label={i18n._("New preset")}
        {...tooltip(i18n._("New preset"))}
        onClick={startNewPreset}
      >
        <PanelLayoutIcon className="w-5 h-5" />
      </Button>
    </div>
  );
}

function DisableAllPluginsButton(props: ButtonProps) {
  return (
    <Button
      variant="faint"
      className="flex items-center justify-center h-9 w-9 rounded-lg disabled:cursor-default flex-none disabled:hover:bg-transparent disabled:opacity-40 disabled:hover:text-slate-500 dark:disabled:hover:text-slate-400"
      {...props}
    />
  );
}
