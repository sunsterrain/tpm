import { Menu } from "@headlessui/react";
import type { Model } from "../../shared/types";

import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { MoreActionsTrigger } from "../../shared/ui/buttons/MoreActionsTrigger.tsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { Trans, useLingui } from "@lingui/react";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.tsx";
import { MoreActionsPanel } from "../../shared/ui/menus/MoreActionsPanel.tsx";
import { ListMenuItem } from "../../shared/ui/ListMenuItem.tsx";
import { SortDescendingIcon } from "../../shared/icons/SortDescendingIcon.tsx";

import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ModelListToolbarProps {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  updateModelSettingLoading: boolean | undefined;
  showMoreActionButtons: boolean;
  setShowHandle: Dispatch<SetStateAction<boolean>>;
  setIsSelectingMultiple: Dispatch<SetStateAction<boolean>>;
  setSelectedModelIDs: Dispatch<SetStateAction<Set<string>>>;
  matchingModels: Model[];
}

export function ModelListToolbar({
  searchText,
  setSearchText,
  updateModelSettingLoading,
  showMoreActionButtons,
  setShowHandle,
  setIsSelectingMultiple,
  setSelectedModelIDs,
  matchingModels,
}: ModelListToolbarProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex items-center justify-center gap-1">
      <SearchInput
        data-element-id="models-list-search-input"
        type="search"
        placeholder={translate("Search...")}
        containerClassName="w-full"
        value={searchText}
        autoComplete="off"
        onChange={(event) => setSearchText(event.target.value)}
        disabled={updateModelSettingLoading}
      />
      {searchText || !showMoreActionButtons ? null : (
        <Menu
          as="div"
          data-element-id="models-list-more-actions-menu"
          className="relative block -ms-px"
        >
          {({ open }) => (
            <>
              <MoreActionsTrigger
                data-element-id="models-list-more-actions-menu-button"
                className={`${open ? "bg-slate-900/20 dark:bg-white/20" : ""}`}
                disabled={updateModelSettingLoading}
              >
                <ScreenReaderText>
                  <Trans id="Open options" />
                </ScreenReaderText>
                <MenuDotsIcon />
              </MoreActionsTrigger>
              <MoreActionsPanel data-element-id="models-list-more-actions-menu-items" modal={false}>
                <ListMenuItem
                  icon={<SortDescendingIcon className="w-5 h-5" />}
                  data-element-id="models-list-reorder-menu-item"
                  onClick={() => {
                    setShowHandle(true);
                    setSearchText("");
                  }}
                >
                  <span className="whitespace-nowrap">
                    <Trans id="Reorder" />
                  </span>
                </ListMenuItem>
                <ListMenuItem
                  icon={<ListLayoutIcon className="w-5 h-5" />}
                  data-element-id="models-list-bulk-select-menu-item"
                  onClick={() => {
                    setIsSelectingMultiple(true);
                    setSelectedModelIDs(new Set());
                  }}
                  disabled={!matchingModels.length}
                >
                  <span className="whitespace-nowrap">
                    <Trans id="Bulk action" />
                  </span>
                </ListMenuItem>
              </MoreActionsPanel>
            </>
          )}
        </Menu>
      )}
    </div>
  );
}
