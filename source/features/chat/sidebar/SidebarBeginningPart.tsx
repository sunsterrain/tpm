import type { ComponentProps, Dispatch, MouseEventHandler, SetStateAction } from "react";
import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import type { Model, Chat, HostConfig } from "../../../shared/types";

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

import { CheckboxField } from "../../../shared/ui/fields/CheckboxField.tsx";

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
    <div className="flex-shrink-0">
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
        <div className="h-11 justify-start items-center gap-2 inline-flex w-full">
          <SidebarSearchBar
            searchText={searchText}
            setSearchText={setSearchText}
            resolvedSidebarTheme={resolvedSidebarTheme}
          />
          <div className="flex items-center shrink-0 transition-all opacity-100 w-auto">
            {isSelecting ? (
              <SidebarThemedIconButton
                onClick={stopSelecting}
                data-element-id="select-chats-symbol"
                icon={CloseIcon}
                size="medium"
                aria-label={i18n._("Cancel")}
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
                {...tooltip(i18n._("Select multiple chats"))}
                icon={ListLayoutIcon}
                size="medium"
                aria-label={i18n._("Select multiple chats")}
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
        </div>
        {tags.length > 0 || selectedModelIDs.length > 0 ? (
          <div className="flex flex-wrap gap-2 items-center">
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
                  <span className="truncate">{matchingModel?.title || selectedModelID}</span>
                  <CloseIcon className="w-3 h-3 shrink-0" />
                </SidebarModelFilterButton>
              );
            })}
          </div>
        ) : null}
        {isSelecting && (
          <div className="flex items-center w-full gap-x-2">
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
          </div>
        )}
      </SidebarTopArea>
    </div>
  );
}

function SidebarTagFilterButton(props: ButtonProps) {
  return (
    <Button
      className="flex items-center space-x-1 text-xs cursor-default whitespace-nowrap text-white px-1 py-[2px] rounded-sm hover:opacity-70"
      {...props}
    />
  );
}

function SidebarModelFilterButton(props: ButtonProps) {
  return (
    <Button
      className="flex items-center space-x-1 text-xs cursor-default whitespace-nowrap text-white max-w-full px-1 bg-slate-500 py-[2px] rounded-sm hover:opacity-70"
      {...props}
    />
  );
}

function SidebarTopArea({
  alwaysDark,
  ...props
}: Omit<ComponentProps<"div">, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <div
      className={`space-y-3 p-2 ${alwaysDark ? "bg-[--workspace-color]" : "bg-slate-100 dark:bg-[--workspace-color]"}`}
      {...props}
    />
  );
}
