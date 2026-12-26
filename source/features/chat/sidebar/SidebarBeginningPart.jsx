import { SidebarTopArea } from "./SidebarBeginningPartElements.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { SelectedChatsActionBar } from "./SelectedChatsActionBar.jsx";
import { SidebarNewChatRow } from "./SidebarNewChatRow.jsx";
import { SidebarSearchBar } from "./SidebarSearchBar.jsx";

import { ListLayoutIcon } from "../../../shared/icons/ListLayoutIcon.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";

import { CloseThinIcon } from "../../../shared/icons/libraryIcons.ts";
import { trackVercelEvent } from "../../account/accountHelpers.ts";

import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { nameToHexColor } from "../../../shared/utils/colors.ts";

import { i18n } from "@lingui/core";

import { ChatFilterSort } from "./ChatFilterSort.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

import { Row } from "../../../shared/ui/Row.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";

import { CheckboxField } from "../../../shared/ui/fields/CheckboxField.jsx";
import {
  SearchChatsSection,
  SidebarModelFilterButton,
  SidebarTagFilterButton,
} from "./SidebarBeginningPartElements.jsx";

export function SidebarBeginningPart({
  resolvedSidebarTheme,
  startNewChat,
  hue,
  hostConfig,
  onProfileClick,
  isWorkspaceBarHidden,
  setSidebarOpen,
  searchText,
  setSearchText,
  isSelecting,
  stopSelecting,
  setIsSelecting,
  tags,
  setTags,
  models,
  selectedModelIDs,
  setSelectedModelIDs,
  selectedChatSortOption,
  setSelectedChatSortOption,
  selectedChatIDs,
  filteredChats,
  setSelectedChatIDs,
  moveToFolder,
  moveChatsToFolder,
  viewArchivedChats,
  onUnarchiveMultipleChats,
  onArchiveMultipleChats,
  onExportChats,
  isConfirmingBulkDelete,
  onDeleteChats,
  setIsConfirmingBulkDelete,
}) {
  return (
    <Box shrinkNone>
      <SidebarTopArea
        data-element-id="sidebar-beginning-part"
        alwaysDark={resolvedSidebarTheme === "always-dark"}
      >
        <SidebarNewChatRow
          startNewChat={startNewChat}
          hue={hue}
          hostConfig={hostConfig}
          onProfileClick={onProfileClick}
          resolvedSidebarTheme={resolvedSidebarTheme}
          isWorkspaceBarHidden={isWorkspaceBarHidden}
          setSidebarOpen={setSidebarOpen}
        />
        <SearchChatsSection>
          <SidebarSearchBar
            searchText={searchText}
            setSearchText={setSearchText}
            resolvedSidebarTheme={resolvedSidebarTheme}
          />
          <Row noShrink transition="all" opacity="full" w="auto">
            {isSelecting ? (
              <SidebarThemedIconButton
                onClick={stopSelecting}
                data-element-id="select-chats-symbol"
                icon={CloseIcon}
                size="medium"
                aria-label={i18n._({
                  id: "dEgA5A" /* Cancel */,
                })}
              />
            ) : (
              <SidebarThemedIconButton
                onClick={() => {
                  trackVercelEvent("sidebar-buttons", {
                    type: "select-multiple",
                  });
                  setIsSelecting(true);
                }}
                data-element-id="select-chats-symbol"
                {...tooltip(
                  i18n._({
                    id: "hJGyn0" /* Select multiple chats */,
                  }),
                )}
                icon={ListLayoutIcon}
                size="medium"
                aria-label={i18n._({
                  id: "hJGyn0" /* Select multiple chats */,
                })}
              />
            )}
            <ChatFilterSort
              tags={tags}
              setTags={setTags}
              models={models}
              selectedModelIDs={selectedModelIDs}
              setSelectedModelIDs={setSelectedModelIDs}
              selectedOption={selectedChatSortOption}
              setSelectedOption={setSelectedChatSortOption}
            />
          </Row>
        </SearchChatsSection>
        {tags.length > 0 || selectedModelIDs.length > 0 ? (
          <WrappingRow gap="2" align="center">
            {tags.map((tag, index) => (
              <SidebarTagFilterButton
                data-element-id="sidebar-tag-filter-button"
                data-element-key={tag.id}
                onClick={(event) => {
                  setTags((previousTags) =>
                    previousTags.filter((previousTag) => previousTag.name !== tag.name),
                  );
                }}
                style={{
                  backgroundColor: nameToHexColor(tag.name),
                }}
                key={tag.id}
              >
                <span>{tag.name}</span>
                <CloseThinIcon />
              </SidebarTagFilterButton>
            ))}
            {selectedModelIDs.map((selectedModelID) => {
              const matchingModel = models.find((model) => model.id === selectedModelID);
              return (
                <SidebarModelFilterButton
                  data-element-id="sidebar-model-filter-button"
                  data-element-key={selectedModelID}
                  onClick={() => {
                    setSelectedModelIDs((previousSelectedModelIDs) =>
                      previousSelectedModelIDs.filter(
                        (previousSelectedModelID) => previousSelectedModelID !== selectedModelID,
                      ),
                    );
                  }}
                  key={selectedModelID}
                >
                  <Text truncate>{matchingModel?.title || selectedModelID}</Text>
                  <CloseIcon size="3" noShrink />
                </SidebarModelFilterButton>
              );
            })}
          </WrappingRow>
        ) : null}
        {isSelecting && (
          <Row fullWidth gapX="2">
            <CheckboxField
              data-element-id="sidebar-select-all-checkbox"
              type="checkbox"
              checked={
                selectedChatIDs.length > 0 && selectedChatIDs.length === filteredChats.length
              }
              onChange={() => {
                if (selectedChatIDs.length !== filteredChats.length) {
                  setSelectedChatIDs(filteredChats.map((chat) => chat.id));
                } else {
                  setSelectedChatIDs([]);
                }
              }}
            />
            <SelectedChatsActionBar
              selectedChatIDs={selectedChatIDs}
              resolvedSidebarTheme={resolvedSidebarTheme}
              moveToFolder={moveToFolder}
              moveChatsToFolder={moveChatsToFolder}
              stopSelecting={stopSelecting}
              viewArchivedChats={viewArchivedChats}
              onUnarchiveMultipleChats={onUnarchiveMultipleChats}
              onArchiveMultipleChats={onArchiveMultipleChats}
              onExportChats={onExportChats}
              isConfirmingBulkDelete={isConfirmingBulkDelete}
              onDeleteChats={onDeleteChats}
              setIsConfirmingBulkDelete={setIsConfirmingBulkDelete}
            />
          </Row>
        )}
      </SidebarTopArea>
    </Box>
  );
}
