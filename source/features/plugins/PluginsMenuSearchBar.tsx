import { tooltip } from "../../shared/ui/tooltip.ts";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { i18n } from "@lingui/core";
import { DisableAllPluginsButton, NewPluginPresetButton } from "./PluginsMenuElements.tsx";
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
    <Row fixedSize mb="2" gap="1">
      <Stack grow minZero>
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
          placeholder={i18n._({
            id: "A1taO8" /* Search */,
          })}
          autoComplete="off"
          type="search"
        />
      </Stack>
      <DisableAllPluginsButton
        type="button"
        data-element-id="disable-all-plugins-button"
        aria-label={i18n._({
          id: "B4j_x4" /* Disable all plugins */,
        })}
        {...tooltip(
          i18n._({
            id: "B4j_x4" /* Disable all plugins */,
          }),
        )}
        disabled={enabledPluginUUIDs.length === 0}
        onClick={disableAllPlugins}
      >
        <CircleLineIcon size="5" />
      </DisableAllPluginsButton>
      <NewPluginPresetButton
        type="button"
        data-element-id="new-plugin-preset-button"
        aria-label={i18n._({
          id: "dMVx8s" /* New preset */,
        })}
        {...tooltip(
          i18n._({
            id: "dMVx8s" /* New preset */,
          }),
        )}
        onClick={startNewPreset}
      >
        <PanelLayoutIcon size="5" />
      </NewPluginPresetButton>
    </Row>
  );
}
