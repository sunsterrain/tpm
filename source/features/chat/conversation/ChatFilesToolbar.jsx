import { tooltip } from "../../../shared/ui/tooltip.js";
import { Row } from "../../../shared/ui/Row.jsx";
import { i18n } from "@lingui/core";
import { SearchIcon } from "../../../shared/icons/SearchIcon.jsx";
import { VIEW_GRID, VIEW_LIST } from "./chatFilesPanelHelpers.js";
import { WidgetsIcon } from "../../../shared/icons/WidgetsIcon.jsx";
import { EqualsIcon } from "../../../shared/icons/EqualsIcon.jsx";

export function ChatFilesToolbar({
  showSearchInput,
  closeSearch,
  setShowSearchInput,
  getToggleClassName,
  viewMode,
  setViewMode,
}) {
  return (
    <Row gap="0.5" noShrink>
      <button
        data-element-id="chat-files-search-button"
        type="button"
        aria-label={i18n._({
          id: "ENYSmi" /* Search files */,
        })}
        {...tooltip(
          i18n._({
            id: "A1taO8" /* Search */,
          }),
        )}
        onClick={() => (showSearchInput ? closeSearch() : setShowSearchInput(true))}
        className={getToggleClassName(showSearchInput)}
      >
        <SearchIcon className="w-4 h-4" />
      </button>
      <button
        data-element-id="chat-files-grid-view-button"
        type="button"
        aria-label={i18n._({
          id: "5gqNQl" /* Grid view */,
        })}
        aria-pressed={viewMode === VIEW_GRID}
        {...tooltip(
          i18n._({
            id: "5gqNQl" /* Grid view */,
          }),
        )}
        onClick={() => setViewMode(VIEW_GRID)}
        className={getToggleClassName(viewMode === VIEW_GRID)}
      >
        <WidgetsIcon className="w-4 h-4" />
      </button>
      <button
        data-element-id="chat-files-list-view-button"
        type="button"
        aria-label={i18n._({
          id: "5NZpX8" /* List view */,
        })}
        aria-pressed={viewMode === VIEW_LIST}
        {...tooltip(
          i18n._({
            id: "5NZpX8" /* List view */,
          }),
        )}
        onClick={() => setViewMode(VIEW_LIST)}
        className={getToggleClassName(viewMode === VIEW_LIST)}
      >
        <EqualsIcon className="w-4 h-4" />
      </button>
    </Row>
  );
}
