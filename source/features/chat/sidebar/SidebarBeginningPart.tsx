import type { Model } from "../../../shared/types";
import { SidebarTopArea } from "./SidebarBeginningPartElements.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { SelectedChatsActionBar } from "./SelectedChatsActionBar.tsx";
import { SidebarNewChatRow } from "./SidebarNewChatRow.tsx";
import { SidebarSearchBar } from "./SidebarSearchBar.tsx";

import { ListLayoutIcon } from "../../../shared/icons/ListLayoutIcon.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";

import { CloseThinIcon } from "../../../shared/icons/libraryIcons.ts";
import { trackVercelEvent } from "../../account/accountHelpers.ts";

import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { nameToHexColor } from "../../../shared/utils/colors.ts";

import { i18n } from "@lingui/core";

import { ChatFilterSort } from "./ChatFilterSort.tsx";
import { Text } from "../../../shared/ui/Text.tsx";

import { Row } from "../../../shared/ui/Row.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";

import { CheckboxField } from "../../../shared/ui/fields/CheckboxField.tsx";
import {
  SearchChatsSection,
  SidebarModelFilterButton,
  SidebarTagFilterButton,
} from "./SidebarBeginningPartElements.tsx";
import type { Chat, HostConfig } from "../../../shared/types";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface SidebarBeginningPartProps {
  resolvedSidebarTheme: string;
  startNewChat: MouseEventHandler<HTMLButtonElement>;
  hue: number;
  hostConfig: HostConfig;
  onProfileClick: MouseEventHandler<HTMLButtonElement>;
  isWorkspaceBarHidden: boolean;
  setSidebarOpen: (value: boolean) => void;
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  isSelecting: boolean;
  stopSelecting: MouseEventHandler<HTMLButtonElement>;
  setIsSelecting: Dispatch<SetStateAction<boolean>>;
  tags: any[];
  setTags: (draftTags: ((previousTags: any) => any) | ((previousTags: string[]) => any[])) => void;
  models: Model[];
  selectedModelIDs: string[];
  setSelectedModelIDs: (
    value:
      | ((previousSelectedModelIDs: any) => any)
      | ((previousSelectedModelIDs: string[]) => string[]),
  ) => void;
  selectedChatSortOption: string;
  setSelectedChatSortOption: (
    nextStateOrUpdater: string | ((previousState: string) => string),
  ) => void;
  selectedChatIDs: string[];
  filteredChats: Chat[];
  setSelectedChatIDs: (value: string[]) => void;
  moveToFolder: (value: { onFolderSelected: (targetFolderID: string) => Promise<void> }) => void;
  moveChatsToFolder: (selectedChatIDs: string[], value: string | null) => void;
  viewArchivedChats: boolean;
  onUnarchiveMultipleChats: (selectedChatIDs: string[]) => void;
  onArchiveMultipleChats: (selectedChatIDs: string[]) => void;
  onExportChats: (selectedChatIDs: string[]) => void;
  isConfirmingBulkDelete: boolean;
  onDeleteChats: (selectedChatIDs: string[]) => void;
  setIsConfirmingBulkDelete: Dispatch<SetStateAction<boolean>>;
}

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
}: SidebarBeginningPartProps) {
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
                  setTags((previousTags: any) =>
                    previousTags.filter((previousTag: any) => previousTag.name !== tag.name),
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
                    setSelectedModelIDs((previousSelectedModelIDs: any) =>
                      previousSelectedModelIDs.filter(
                        (previousSelectedModelID: string) =>
                          previousSelectedModelID !== selectedModelID,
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
