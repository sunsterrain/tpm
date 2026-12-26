import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { SearchInput } from "../../shared/ui/SearchInput.jsx";
import { Dropdown } from "../../shared/ui/Dropdown.jsx";
import { MoreActionsTrigger } from "../../shared/ui/buttons/MoreActionsTrigger.jsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { Trans, useLingui } from "@lingui/react";
import { MenuDotsIcon } from "../../shared/ui/icons/MenuDotsIcon.jsx";
import { MoreActionsPanel } from "../../shared/ui/menus/MoreActionsPanel.jsx";
import { ListMenuItem } from "../../shared/ui/ListMenuItem.jsx";
import { SortDescendingIcon } from "../../shared/icons/SortDescendingIcon.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.jsx";

export function ModelListToolbar({
  searchText,
  setSearchText,
  updateModelSettingLoading,
  showMoreActionButtons,
  setShowHandle,
  setIsSelectingMultiple,
  setSelectedModelIDs,
  matchingModels,
}) {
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
                  icon={<SortDescendingIcon className="w-5 h-5" />}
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
                  icon={<ListLayoutIcon className="w-5 h-5" />}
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
