import type { Model } from "../../shared/types";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { SearchInput } from "../../shared/ui/SearchInput.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { MoreActionsTrigger } from "../../shared/ui/buttons/MoreActionsTrigger.tsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { Trans, useLingui } from "@lingui/react";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.tsx";
import { MoreActionsPanel } from "../../shared/ui/menus/MoreActionsPanel.tsx";
import { ListMenuItem } from "../../shared/ui/ListMenuItem.tsx";
import { SortDescendingIcon } from "../../shared/icons/SortDescendingIcon.tsx";
import { Text } from "../../shared/ui/Text.tsx";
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
    <CenteredRow gap="1">
      <SearchInput
        data-element-id="models-list-search-input"
        type="search"
        placeholder={translate({
          id: "YIix5Y" /* Search... */,
        })}
        containerClassName="w-full"
        value={searchText}
        autoComplete="off"
        onChange={(event) => setSearchText(event.target.value)}
        disabled={updateModelSettingLoading}
      />
      {searchText || !showMoreActionButtons ? null : (
        <Dropdown
          data-element-id="models-list-more-actions-menu"
          position="relative"
          layout="block"
          joined
        >
          {({ open }) => (
            <>
              <MoreActionsTrigger
                data-element-id="models-list-more-actions-menu-button"
                fill={open ? "slateGlassStrong" : undefined}
                disabled={updateModelSettingLoading}
              >
                <ScreenReaderText>
                  <Trans id="aR3Jrq" /* Open options */ />
                </ScreenReaderText>
                <MenuDotsIcon />
              </MoreActionsTrigger>
              <MoreActionsPanel data-element-id="models-list-more-actions-menu-items" modal={false}>
                <ListMenuItem
                  icon={<SortDescendingIcon size="5" />}
                  data-element-id="models-list-reorder-menu-item"
                  onClick={() => {
                    setShowHandle(true);
                    setSearchText("");
                  }}
                >
                  <Text nowrap>
                    <Trans id="toJdZA" /* Reorder */ />
                  </Text>
                </ListMenuItem>
                <ListMenuItem
                  icon={<ListLayoutIcon size="5" />}
                  data-element-id="models-list-bulk-select-menu-item"
                  onClick={() => {
                    setIsSelectingMultiple(true);
                    setSelectedModelIDs(new Set());
                  }}
                  disabled={!matchingModels.length}
                >
                  <Text nowrap>
                    <Trans id="knMzjB" /* Bulk action */ />
                  </Text>
                </ListMenuItem>
              </MoreActionsPanel>
            </>
          )}
        </Dropdown>
      )}
    </CenteredRow>
  );
}
