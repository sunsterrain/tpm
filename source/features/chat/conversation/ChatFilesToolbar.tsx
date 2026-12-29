import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Button } from "../../../shared/ui/Button.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { i18n } from "@lingui/core";
import { SearchIcon } from "../../../shared/icons/SearchIcon.tsx";
import { VIEW_GRID, VIEW_LIST } from "./chatFilesPanelHelpers.ts";
import { WidgetsIcon } from "../../../shared/icons/WidgetsIcon.tsx";
import { EqualsIcon } from "../../../shared/icons/EqualsIcon.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { Dispatch, ElementType, SetStateAction } from "react";

type ToolbarToggleButtonProps = Omit<ButtonProps, "pressed" | "icon"> & {
  pressed: boolean;
  icon: ElementType<any>;
};

/** Round-cornered icon button that stays filled while `pressed`. */
function ToolbarToggleButton({ pressed, icon: Icon, ...props }: ToolbarToggleButtonProps) {
  return (
    <Button
      type="button"
      layout="rowCenter"
      rounded="lg"
      padding="iconMd"
      transition="colors"
      tone={pressed ? "strong" : "soft"}
      fill={pressed ? "slateGlassRow" : undefined}
      hoverFill={pressed ? undefined : "glassSoft"}
      className="focus-visible:outline-blue-500 focus-visible:outline-offset-2"
      {...props}
    >
      <Icon size="4" />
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
    <Row gap="0.5" noShrink>
      <ToolbarToggleButton
        data-element-id="chat-files-search-button"
        aria-label={i18n._({
          id: "ENYSmi" /* Search files */,
        })}
        {...tooltip(
          i18n._({
            id: "A1taO8" /* Search */,
          }),
        )}
        onClick={() => (showSearchInput ? closeSearch() : setShowSearchInput(true))}
        pressed={showSearchInput}
        icon={SearchIcon}
      />
      <ToolbarToggleButton
        data-element-id="chat-files-grid-view-button"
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
        pressed={viewMode === VIEW_GRID}
        icon={WidgetsIcon}
      />
      <ToolbarToggleButton
        data-element-id="chat-files-list-view-button"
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
        pressed={viewMode === VIEW_LIST}
        icon={EqualsIcon}
      />
    </Row>
  );
}
