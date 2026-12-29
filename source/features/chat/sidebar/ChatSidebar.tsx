import {
  type ComponentProps,
  type Dispatch,
  type SetStateAction,
  memo,
  useEffect,
  useMemo,
  useState,
} from "react";

import { SidebarBeginningPart } from "./SidebarBeginningPart.tsx";
import { SidebarMiddlePart } from "./SidebarMiddlePart.tsx";
import { useCompactSidebarLine, useSidebarColorHue } from "../../settings/appearancePreferences.ts";
import { useFolderCategoryExpanded } from "../history/chatListPreferences.ts";
import { RightToLeftLayoutUtilities } from "../../../i18n/RightToLeftLayoutUtilities.ts";
import { DEFAULT_SIDEBAR_COLOR_HUE } from "../../../shared/utils/colors.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.ts";

import { useFolderActions } from "./useFolderActions.ts";
import { useChatSearch } from "./useChatSearch.ts";
import { useVisibleChats } from "./useVisibleChats.ts";
import { useChatSelection } from "./useChatSelection.ts";
import { SidebarFooter } from "./SidebarFooter.tsx";
import { SidebarDialogs } from "./SidebarDialogs.tsx";
import { useSidebarChatActions } from "./useSidebarChatActions.ts";
import { createFolderRenderers } from "./createFolderRenderers.tsx";
import type { SidebarAccount, WorkspaceChatActions } from "./sidebarTypes.ts";
import type { Chat } from "../../../shared/types";

interface ChatSidebarProps {
  chats: Chat[];
  syncFailureReasonByChatID: Map<any, any>;
  chatsLoaded: boolean;
  chatID: string;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
  hostConfig: any;
  globalLoading?: Record<string, any>;
  viewArchivedChats: boolean;
  setViewArchivedChats: (value: boolean) => void;
  chatActions: WorkspaceChatActions;
  account: SidebarAccount;
}

export const ChatSidebar = memo(function ChatSidebar({
  chats,
  syncFailureReasonByChatID,
  chatsLoaded,
  chatID,
  setSidebarOpen,
  hostConfig,
  globalLoading = {},
  viewArchivedChats,
  setViewArchivedChats,
  chatActions,
  account,
}: ChatSidebarProps) {
  const {
    searchChats,
    moveChatsToFolder,
    onDeleteChats,
    onNewChatRequested,
    onExportChats,
    onChatSelected,
    onUpdateChatTags,
  } = chatActions;
  const [folderCategoryExpanded, setFolderCategoryExpanded] = useFolderCategoryExpanded(true);
  const [isMounted, setIsMounted] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [compactSidebarLine] = useCompactSidebarLine(false);
  const [chat, setChat] = useState<any>(null);
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const [sidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  const hostSidebarColorHue = Number.isInteger(hostConfig?.sidebarColorHue)
    ? hostConfig.sidebarColorHue
    : sidebarColorHue;
  useEffect(() => {
    setIsMounted(true);
  }, []);
  const listedChats = useMemo(
    () => chats.filter((chat: Chat) => (viewArchivedChats ? chat.archivedAt : !chat.archivedAt)),
    [chats, viewArchivedChats],
  );
  const archivedChats = useMemo(() => chats.filter((chat: Chat) => chat.archivedAt), [chats]);
  const folderActions = useFolderActions({ moveChatsToFolder, listedChats, onDeleteChats });
  const {
    folderList,
    updateFolderList,
    savedFolderOpenState,
    setSavedFolderOpenState,
    folderPicker,
    setFolderPicker,
    folderDeletion,
    setFolderDeletion,
    setNewFolderIDs,
    moveToFolder,
    handleFolderSelected,
    getDeletionCounts,
  } = folderActions;
  const search = useChatSearch({ listedChats, searchChats, viewArchivedChats });
  const { searchText, tags, setTags, selectedModelIDs, filteredChats, highlighted } = search;
  const visibleChats = useVisibleChats({
    filteredChats,
    folderList,
    savedFolderOpenState,
    searchText,
    tags,
    selectedModelIDs,
    viewArchivedChats,
    chats,
    chatID,
  });
  const { visibleChatIDs, folders, visibleFolders } = visibleChats;
  const selection = useChatSelection(visibleChatIDs);
  const sidebarActions = useSidebarChatActions({
    onNewChatRequested,
    chatID,
    setSidebarOpen,
    onDeleteChats,
    setTags,
    setChat,
    onExportChats,
    onChatSelected,
    searchText,
  });
  if (!isMounted) return null;
  const { renderFolderChildren, renderFolder } = createFolderRenderers({
    searchText,
    resolvedSidebarTheme,
    compactSidebarLine,
    highlighted,
    chatID,
    syncFailureReasonByChatID,
    globalLoading,
    hostConfig,
    folderActions,
    visibleChats,
    chatActions,
    sidebarActions,
    selection,
  });
  const isWorkspaceBarHidden = !isChatFeatureEnabled("showWorkspaceBar", hostConfig.chatFeatures);
  return (
    <div
      className="flex flex-col flex-1 min-h-0 hide-when-print bg-gray-800 max-w-[100vw]"
      onTouchMove={(event) => {
        if (
          touchStartX &&
          RightToLeftLayoutUtilities(event.touches[0].clientX - touchStartX) < -100 &&
          window.getSelection()?.toString?.() === ""
        ) {
          setSidebarOpen(false);
        }
      }}
      onTouchStart={(event) => {
        setTouchStartX(event.touches[0].clientX);
      }}
      onTouchEnd={() => {
        setTouchStartX(null);
      }}
    >
      <div id="navbar" className="flex flex-col flex-1">
        <ChatSidebarPanel
          data-element-id="side-bar-background"
          alwaysDark={resolvedSidebarTheme === "always-dark"}
        >
          <SidebarBeginningPart
            resolvedSidebarTheme={resolvedSidebarTheme}
            hue={hostSidebarColorHue}
            hostConfig={hostConfig}
            isWorkspaceBarHidden={isWorkspaceBarHidden}
            setSidebarOpen={setSidebarOpen}
            viewArchivedChats={viewArchivedChats}
            startNewChat={sidebarActions.startNewChat}
            moveToFolder={moveToFolder}
            search={search}
            selection={selection}
            chatActions={chatActions}
          />
          <SidebarMiddlePart
            chatsLoaded={chatsLoaded}
            searchKeyword={searchText}
            viewArchivedChats={viewArchivedChats}
            setViewArchivedChats={setViewArchivedChats}
            resolvedSidebarTheme={resolvedSidebarTheme}
            getChats={archivedChats}
            visibleFolders={visibleFolders}
            setFolderCategoryExpanded={setFolderCategoryExpanded}
            folderCategoryExpanded={folderCategoryExpanded}
            setFolderList={updateFolderList}
            setNewFolderIDs={setNewFolderIDs}
            folderList={folderList}
            setSavedFolderOpenState={setSavedFolderOpenState}
            filteredChats={filteredChats}
            moveChatsToFolder={moveChatsToFolder}
            renderFolder={renderFolder}
            compactSidebarLine={compactSidebarLine}
            renderFolderChildren={renderFolderChildren}
          />
          <div className="flex-shrink-0">
            <SidebarFooter
              {...account}
              hostConfig={hostConfig}
              setSidebarOpen={setSidebarOpen}
              isWorkspaceBarHidden={isWorkspaceBarHidden}
              resolvedSidebarTheme={resolvedSidebarTheme}
            />
          </div>
        </ChatSidebarPanel>
      </div>
      <SidebarDialogs
        folderPicker={folderPicker}
        setFolderPicker={setFolderPicker}
        folders={folders}
        handleFolderSelected={handleFolderSelected}
        folderDeletion={folderDeletion}
        setFolderDeletion={setFolderDeletion}
        getDeletionCounts={getDeletionCounts}
        chat={chat}
        setChat={setChat}
        onUpdateChatTags={onUpdateChatTags}
      />
    </div>
  );
});

function ChatSidebarPanel({
  alwaysDark,
  ...props
}: Omit<ComponentProps<"nav">, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <nav
      className={`flex flex-col pb-[--workspace-height] h-[calc(100dvh)] md:h-svh md:ps-[--workspace-width] md:pb-0 ${
        alwaysDark
          ? "bg-[color:--sidebar-color]"
          : "text-slate-900 dark:text-white bg-slate-100 dark:bg-[color:--sidebar-color]"
      }`}
      {...props}
    />
  );
}
