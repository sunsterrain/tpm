import { SelectedChatsActionBar } from "./SelectedChatsActionBar.jsx";
import { SidebarNewChatRow } from "./SidebarNewChatRow.jsx";
import { SidebarSearchBar } from "./SidebarSearchBar.jsx";

import { ListLayoutIcon } from "../../../shared/icons/ListLayoutIcon.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";

import { CloseThinIcon } from "../../../shared/icons/CloseThinIcon.jsx";
import { trackVercelEvent } from "../../account/accountHelpers.js";

import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { nameToHexColor } from "../../../shared/utils/colors.js";

import { i18n } from "@lingui/core";

import { ChatFilterSort } from "./ChatFilterSort.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

import { Row } from "../../../shared/ui/Row.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

import { CheckboxField } from "../../../shared/ui/fields/CheckboxField.jsx";
import {
  SearchChatsSection,
  SidebarModelFilterButton,
  SidebarTagFilterButton,
} from "./SidebarBeginningPartElements.jsx";

export function SidebarBeginningPart({
  resolvedSidebarTheme,
  handleIconTextButtonClick,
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
  setItems,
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
    <div className="jsx-7078ffb922cb3c38 flex-shrink-0">
      <div
        data-element-id="sidebar-beginning-part"
        className={
          "jsx-7078ffb922cb3c38 " +
          (joinClassNames(
            resolvedSidebarTheme === "always-dark"
              ? "bg-[--workspace-color]"
              : "bg-slate-100 dark:bg-[--workspace-color]",
            "p-2 space-y-3",
          ) || "")
        }
      >
        <SidebarNewChatRow
          handleIconTextButtonClick={handleIconTextButtonClick}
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
          <div
            className={
              "jsx-7078ffb922cb3c38 " +
              (joinClassNames("opacity-100 w-auto", "flex items-center shrink-0 transition-all") ||
                "")
            }
          >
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
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "hJGyn0" /* Select multiple chats */,
                })}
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
          </div>
        </SearchChatsSection>
        {tags.length > 0 || selectedModelIDs.length > 0 ? (
          <WrappingRow className="jsx-7078ffb922cb3c38" gap="2" align="center">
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
                <span className="jsx-7078ffb922cb3c38">{tag.name}</span>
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
                  <Text className="jsx-7078ffb922cb3c38" truncate>
                    {matchingModel?.title || selectedModelID}
                  </Text>
                  <CloseIcon className="w-3 h-3 shrink-0" />
                </SidebarModelFilterButton>
              );
            })}
          </WrappingRow>
        ) : null}
        {isSelecting && (
          <Row className="jsx-7078ffb922cb3c38" fullWidth gapX="2">
            <CheckboxField
              data-element-id="sidebar-select-all-checkbox"
              type="checkbox"
              checked={
                selectedChatIDs.length > 0 && selectedChatIDs.length === filteredChats.length
              }
              onChange={() => {
                if (selectedChatIDs.length !== filteredChats.length) {
                  setItems(filteredChats.map((chat) => chat.id));
                } else {
                  setItems([]);
                }
              }}
              className="jsx-7078ffb922cb3c38"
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
      </div>
    </div>
  );
}
